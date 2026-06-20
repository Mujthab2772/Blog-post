import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../config/firebase";
import toast from "react-hot-toast";

function EditBlog() {
    let navigate = useNavigate()

    let {blogId} = useParams()
    let [editTitle, setEdtiTitle] = useState('')
    let [editContent, setEdtiContent] = useState('')

    useEffect(() => {
        const fetchBlog = async () => {
            try {
            const docRef = doc(db, "blogs", blogId);
            const blogSnap = await getDoc(docRef);

            if (blogSnap.exists()) {
                const blog = blogSnap.data();

                setEdtiTitle(blog.title);
                setEdtiContent(blog.content);
            }
            } catch (error) {
            console.log(error);
            toast.error("Failed to load blog");
            }
        };

        if (blogId) {
            fetchBlog();
        }
    }, [blogId]);

    async function handleForm(e) {
        e.preventDefault()

        if (!editTitle.trim() || !editContent.trim()) {
            toast.error("All fields are required");
            return;
        }

        try {
            const blogRef = doc(db, 'blogs', blogId)

            await updateDoc(blogRef, {
                title: editTitle,
                content: editContent
            })

            toast.success('Blog edited successfully')
            navigate('/dashboard', {replace: true})
        } catch (error) {
            console.log(error)
            toast.error("Failed to update blog")
        }
    }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Edit Post
        </h1>

        <form className="space-y-6" onSubmit={handleForm}>
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Post Title
            </label>

            <input
              type="text"
              value={editTitle}
              placeholder="Enter post title"
              onChange={(e) => setEdtiTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Post Content
            </label>

            <textarea
              rows="10"
              value={editContent}
              placeholder="Write your post here..."
              onChange={(e) => setEdtiContent(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Publish Post
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBlog;