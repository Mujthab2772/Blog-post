import {Routes, Route} from 'react-router-dom'
import Signup from './component/signup'
import toast, { Toaster } from "react-hot-toast";
import Login from './component/login';
import Home from './component/Home';
import ProtectRoute from './component/protectRoute';
import Layout from './component/Layout';
import Dashboard from './component/Dashboard';
import AddPost from './component/AddPost';
import EditBlog from './component/editPost';


function App() {
  return (
    <>
    <Toaster />
    <Routes> 
      <Route path='/' element={<Login />} />
      <Route path='/signUp' element={<Signup />} />
      <Route path='/' element={
        <ProtectRoute>
          <Layout />
        </ProtectRoute>
      } > 
      <Route path='home' element={<Home />} />
      <Route path='dashboard' element={<Dashboard />} />
      <Route path='add-blog' element={<AddPost />} />
      <Route path='edit-blog/:blogId' element={<EditBlog />} />

      
      </Route>
    </Routes>
    
    </>
  )
}

export default App
