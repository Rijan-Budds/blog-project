"use client";
import { useState, useEffect } from "react";
import { PostFormPage } from "@/components/pages/PostForumPage";
import type { Post } from "../types/index";

interface PostFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editPost: Post | null;
}

export const PostFormModal = ({
  isOpen,
  onClose,
  editPost,
}: PostFormModalProps) => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setKey((prev) => prev + 1);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen, editPost]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 backdrop-blur-md bg-white/10 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <PostFormPage
          key={key}
          onNavigate={(page: string) => {
            if (page === "dashboard") {
              onClose();
            }
          }}
          editPost={editPost}
        />
      </div>
    </div>
  );
};
