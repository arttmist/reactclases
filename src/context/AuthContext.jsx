import { createContext, useState, useContext, useEffect } from "react";
import { db } from "../firebase/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  const signup = async (email, password, nombre, apellido) => {
    const credencial = await createUserWithEmailAndPassword(auth, email, password);

    // 1. Guardamos también el nombre en el perfil nativo de Firebase Auth
    await updateProfile(credencial.user, {
      displayName: nombre,
    });

    // 2. Guardamos los datos en la colección "usuarios" de Firestore
    try {
      await setDoc(doc(db, "usuarios", credencial.user.uid), {
        nombre: nombre,
        apellido: apellido,
        rol: "usuario",
        email: email,
      });
      console.log("Usuario guardado con éxito en Firestore:", nombre);
    } catch (errorFirestore) {
      console.error("Error al guardar en Firestore:", errorFirestore);
    }

    // 3. Actualizamos el estado local inmediatamente
    setUser({
      ...credencial.user,
      nombre: nombre,
      apellido: apellido,
      rol: "usuario",
    });

    return credencial;
  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const userDocRef = doc(db, "usuarios", currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);

          console.log("¿Existe en Firestore?:", userDocSnap.exists(), userDocSnap.data());

          if (userDocSnap.exists()) {
            const datos = userDocSnap.data();
            setUser({
              ...currentUser,
              nombre: datos.nombre || currentUser.displayName || "",
              apellido: datos.apellido || "",
              rol: datos.rol || "usuario",
            });
          } else {
            setUser((prev) => ({
              ...currentUser,
              nombre:
                prev?.uid === currentUser.uid && prev.nombre
                  ? prev.nombre
                  : currentUser.displayName || "",
              apellido: prev?.uid === currentUser.uid ? prev.apellido : "",
              rol: "usuario",
            }));
          }
        } catch (errorLectura) {
          console.error("Error al leer usuario de Firestore:", errorLectura);
          setUser({
            ...currentUser,
            nombre: currentUser.displayName || "",
            rol: "usuario",
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};