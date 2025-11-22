'use client';

import { useState, useEffect } from 'react';
import { Post, PostCategory, CreatePostInput, UpdatePostInput, ApiResponse } from '@/types';

type RawPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => fetchPosts());
  }, []);

  const fetchPosts = async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=20');
      const data: RawPost[] = await res.json();

      const enrichedData: Post[] = data.map((post: RawPost) => ({
        ...post,
        author: 'John Doe',
        date: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
        category: (['Technology', 'Design', 'Development', 'Marketing'] as PostCategory[])[
          Math.floor(Math.random() * 4)
        ],
      }));

      setPosts(enrichedData);
    } catch {
      setError('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (post: CreatePostInput): Promise<ApiResponse> => {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(post),
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await res.json();

      const newPost: Post = {
        ...data,
        id: Date.now(),
        author: 'John Doe',
        date: new Date().toISOString(),
        category: post.category,
      };

      setPosts((prev) => [newPost, ...prev]);
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to create post' };
    }
  };

  const updatePost = async (id: number, updates: UpdatePostInput): Promise<ApiResponse> => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
        headers: { 'Content-Type': 'application/json' },
      });

      setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));

      return { success: true };
    } catch {
      return { success: false, error: 'Failed to update post' };
    }
  };

  const deletePost = async (id: number): Promise<ApiResponse> => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE',
      });

      setPosts((prev) => prev.filter((p) => p.id !== id));

      return { success: true };
    } catch {
      return { success: false, error: 'Failed to delete post' };
    }
  };

  return {
    posts,
    loading,
    error,
    addPost,
    updatePost,
    deletePost,
    refetch: fetchPosts,
  };
};
