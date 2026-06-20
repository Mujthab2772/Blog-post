import { useContext } from "react"
import { AuthContext } from "../component/authContext"
import { Navigate } from "react-router-dom"


function ProtectRoute({children}) {
  let {user} = useContext(AuthContext)

  if(!user) {
    return <Navigate to='/' replace/>
  }

  return children
}

export default ProtectRoute
