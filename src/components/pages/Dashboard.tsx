"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { Post } from "@/types";
import { Header } from "@/components/Header";
import { PostFormModal } from "../PostFormModal";

export const Dashboard = (): React.ReactNode => {
  const { user, logout } = useAuth();
  const { posts, loading, error, deletePost } = usePosts();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isPostFormOpen, setIsPostFormOpen] = useState(false);
  const [postToEdit, setPostToEdit] = useState<Post | null>(null);
  const postsPerPage = 6;

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.body.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    "All",
    ...Array.from(new Set(posts.map((p) => p.category))),
  ];
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      await deletePost(id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 font-sans">
      <Header
        userName={user?.name || "User"}
        onLogout={logout}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-blue-300 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setPostToEdit(null);
              setIsPostFormOpen(true);
            }}
            className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4" />
            New Post
          </button>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-900">Loading...</div>
        ) : error ? (
          <div className="text-center py-10 text-red-600">{error}</div>
        ) : currentPosts.length === 0 ? (
          <div className="text-center py-10 text-gray-600">No posts found</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {currentPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-6 border border-blue-100 rounded-lg bg-white shadow-md hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                      {post.category}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setPostToEdit(post);
                          setIsPostFormOpen(true);
                        }}
                        className="p-1 text-gray-500 hover:text-blue-600"
                        aria-label="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-1 text-gray-500 hover:text-red-600"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">{post.title}</h3>
                  <p className="text-gray-700 mb-3">{post.body}</p>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>By {post.author}</span>
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-md transition ${
                        currentPage === page
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-900 border border-blue-300 hover:bg-blue-50"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>
            )}
          </>
        )}
      </main>

      {isPostFormOpen && (
        <PostFormModal
          isOpen={isPostFormOpen}
          onClose={() => {
            setIsPostFormOpen(false);
            setPostToEdit(null);
          }}
          editPost={postToEdit}
        />
      )}
    </div>
  );
};
