import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./authContext";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../config/firebase";

function AddPost() {

    let [title, setTitle] = useState('')
    let [content, setContent] = useState('')
    let navigate = useNavigate()
    let {userDetails, user} = useContext(AuthContext)

    async function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            toast.error("All fields are required");
            return;
        }

        try {
            await addDoc(collection(db, "blogs"), {
            title,
            content,
            userId: user.uid,
            author: userDetails.userName,
            createdAt: new Date()
            });

            toast.success("Blog added successfully");

            setTitle("");
            setContent("");

            navigate("/home");
        } catch (error) {
            console.log(error);
            toast.error("Failed to create blog");
        }
    }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Create New Post
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Post Title
            </label>

            <input
              type="text"
              value={title}
              placeholder="Enter post title"
              onChange={(e) => setTitle(e.target.value)}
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
              value={content}
              placeholder="Write your post here..."
              onChange={(e) => setContent(e.target.value)}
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

export default AddPost;