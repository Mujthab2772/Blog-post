import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../config/firebase";

function Home() {
  let [blogs, setBlogs] = useState(null)

  useEffect(() => {
    const fetchBlogs = async () => {
        const snapshot = await getDocs(collection(db, 'blogs'))

        const blogData = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
        }))
        setBlogs(blogData)
    }

    fetchBlogs()
  }, [])

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Latest Posts
          </h1>
          <p className="text-gray-600 mt-2">
            Explore insights, tutorials, and articles from our community.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="max-w-7xl mx-auto px-6 pb-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs?.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-gray-100"
              >
                <div className="p-6">
                  {/* Title */}
                  <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Content */}
                  <p className="text-gray-600 mb-5 line-clamp-4">
                    {post.content}
                  </p>

                  {/* Footer */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                        <span>By {post.author}</span>
                        <span>Date : {post.createdAt?.toDate?.().toLocaleDateString()}</span>
                    </div>

                    {/* <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                        Read More
                    </button> */}
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;