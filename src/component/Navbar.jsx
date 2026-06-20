import { signOut } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../config/firebase";
import { useContext } from "react";
import { AuthContext } from "../component/authContext";

function Navbar() {
  let {userDetails, user} = useContext(AuthContext)
  // console.log(userDetails, user?.email)
  const userName = userDetails?.userName;
  let navigate = useNavigate()

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          Blog Post App
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Dashboard
          </Link>

          <Link
            to="/add-blog"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Add Post
          </Link>

          {/* User Info */}
          <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
              
            </div>

            <span className="font-medium text-gray-700">
              {userName?.toUpperCase()}
            </span>
          </div>

          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition" onClick={() => {
            signOut(auth)
            navigate('/', {replace: true})
          }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;