import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../config/firebase";
import { collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";

function Dashboard() {

  let [blogs, setBlobs] = useState([])
  let userId = auth.currentUser?.uid
  let navigate = useNavigate()

  useEffect(() => {
      const fetchBlogs = async () => {
          const snapshot = await getDocs(collection(db, 'blogs'))
  
          const blogData = snapshot.docs.map((doc) => ({
                id: doc.id,
              ...doc.data()
          }))
          setBlobs(blogData?.filter((blog) => blog.userId === userId))
      }
  
      fetchBlogs()
    }, [userId])

    async function handleDelete(id) {
        const blogRef = doc(db, 'blogs', id)

        await deleteDoc(blogRef)

        setBlobs(blogs.filter((deletedBlog) => deletedBlog.id !== id))


        toast.success('Blog deleted successfully')
        navigate('/dashboard')
    }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Manage your blog posts
            </p>
          </div>

          <Link
            to="/add-blog"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            + Create Post
          </Link>
        </div>
        <div className="space-y-6">
          {blogs?.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {post.title}
              </h2>

              <p className="text-sm text-gray-500 mb-4">
                Posted on {post.createdAt?.toDate?.().toLocaleDateString()}
              </p>

              <p className="text-gray-600 mb-5 line-clamp-3">
                {post.content}
              </p>

              <div className="flex gap-3">
                <button
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                    onClick={() =>
                        navigate(`/edit-blog/${post.id}`)
                    }
                    >
                    Edit
                </button>

                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                onClick={() => handleDelete(post.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {blogs?.length === 0 && (
          <div className="bg-white rounded-xl p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-700">
              No Posts Yet
            </h2>
            <p className="text-gray-500 mt-2">
              Create your first blog post.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;