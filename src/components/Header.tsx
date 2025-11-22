"use client";

import { Search, LogOut } from "lucide-react";

interface HeaderProps {
  onLogout: () => void;
  userName: string;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const Header = ({
  onLogout,
  userName,
  searchTerm,
  onSearchChange,
}: HeaderProps) => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Blog Hub</h1>

        <div className="flex items-center w-full max-w-lg mx-4">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-5 h-5 text-blue-200" />
            </div>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-2 bg-blue-500 border border-blue-400 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute inset-y-0 right-0 pr-3 text-blue-200 hover:text-white"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-blue-100">Welcome,</span>
          <span className="font-semibold">{userName}</span>
          
          <button
            onClick={onLogout}
            className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg hover:bg-blue-700 transition text-white"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};
