"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { usePosts } from "@/hooks/usePosts";
import type { Post, PostCategory, FormErrors } from "@/types";

interface PostFormPageProps {
  onNavigate: (page: string) => void;
  editPost: Post | null;
}

export const PostFormPage = ({ onNavigate, editPost }: PostFormPageProps) => {
  const { addPost, updatePost } = usePosts();
  const [title, setTitle] = useState<string>(editPost?.title || "");
  const [body, setBody] = useState<string>(editPost?.body || "");
  const [category, setCategory] = useState<PostCategory>(
    editPost?.category || "Technology"
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = async () => {
    const validationErrors: FormErrors = {};
    if (!title.trim()) validationErrors.title = "Title is required";
    if (!body.trim()) validationErrors.body = "Content is required";

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    const postData = { title, body, category, userId: 1 };
    const result = editPost
      ? await updatePost(editPost.id, postData)
      : await addPost(postData);
    setLoading(false);

    if (result.success) onNavigate("dashboard");
  };

  return (
    <div className="bg-white rounded-lg">
      <div className="flex justify-between items-center p-6 border-b border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h2 className="text-2xl font-bold text-blue-900">
          {editPost ? "Edit Post" : "Create New Post"}
        </h2>
        <button
          onClick={() => onNavigate("dashboard")}
          className="text-gray-400 hover:text-gray-600 transition"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title..."
            className="w-full px-4 py-2 border border-blue-300 rounded-md bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as PostCategory)}
            className="w-full px-4 py-2 border border-blue-300 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="Technology">Technology</option>
            <option value="Design">Design</option>
            <option value="Development">Development</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={12}
            placeholder="Write your post content..."
            className="w-full px-4 py-2 border border-blue-300 rounded-md bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none outline-none"
          />
          {errors.body && (
            <p className="text-red-500 text-sm mt-1">{errors.body}</p>
          )}
          <p className="text-sm text-gray-500 mt-1">{body.length} characters</p>
        </div>
      </div>

      <div className="flex justify-end gap-3 p-6 border-t border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-b-lg">
        <button
          onClick={() => onNavigate("dashboard")}
          className="px-6 py-2 border border-blue-300 rounded-md text-gray-700 hover:bg-blue-50 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Saving..." : editPost ? "Update Post" : "Create Post"}
        </button>
      </div>
    </div>
  );
};
