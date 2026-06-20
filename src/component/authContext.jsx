import { onAuthStateChanged } from "firebase/auth"
import { createContext, useEffect, useState } from "react"
import { auth, db } from "../config/firebase"
import { doc, getDoc } from "firebase/firestore"

export const AuthContext = createContext()

function AuthProvider({children}) {
  let [user, setUser] = useState(null)
  let [loading, setLoading] = useState(true)
  let [userDetails, setUserDetails] = useState(null)

  useEffect(() => {
    const unsubsribe = onAuthStateChanged(
        auth,
        (currentUser) => {
            setUser(currentUser);
            setLoading(false)
        }
    )
    
    return () => unsubsribe()
}, [])

useEffect(() => {

    async function fetchUser() {

        if(!user) {
            return;
        }

        const docSnap = await getDoc(
            doc(db, "users", user.uid)
        );

        if(docSnap.exists()) {
            setUserDetails(docSnap.data());
        }
    }

    fetchUser();

}, [user]);


  return (
    <>
    <AuthContext.Provider value={{userDetails, user}}>
        {!loading && children}
    </AuthContext.Provider>
    </>
  )
}

export default AuthProvider
