'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { LoginPage } from '@/components/pages/LoginPage';
import { RegisterPage } from '@/components/pages/RegisterPage';
import { PostFormPage } from '@/components/pages/PostForumPage';
import { Dashboard } from '@/components/pages/Dashboard';
import { Post } from '@/types';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<string>('login');
  const [editPost, setEditPost] = useState<Post | null>(null);
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      setCurrentPage(isAuthenticated ? 'dashboard' : 'login');
    }
  }, [isAuthenticated, loading]);

  const navigate = (page: string, post: Post | null = null) => {
    setEditPost(post);
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated && !['login', 'register'].includes(currentPage)) {
    return <LoginPage onNavigate={navigate} />;
  }

  return (
    <>
      {currentPage === 'login' && <LoginPage onNavigate={navigate} />}
      {currentPage === 'register' && <RegisterPage onNavigate={navigate} />}
      {currentPage === 'dashboard' && <Dashboard />}
      {currentPage === 'create' && <PostFormPage onNavigate={navigate} editPost={null} />}
      {currentPage === 'edit' && <PostFormPage onNavigate={navigate} editPost={editPost} />}
    </>
  );
}