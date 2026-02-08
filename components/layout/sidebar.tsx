"use client";
import React from "react";
import { X, CheckCircle2, Star, ListTodo } from "lucide-react"; // Icons ke liye

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const menuItems = [
    { icon: <ListTodo size={20} />, label: "Tasks" },
    { icon: <Star size={20} />, label: "Important" },
    { icon: <CheckCircle2 size={20} />, label: "Completed" },
  ];

  return (
    <>
      {/* 1. Mobile Overlay (Jab drawer khule toh peeche ka area dark ho jaye) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 2. Main Sidebar Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-zinc-950 border-r 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:relative md:translate-x-0
      `}>
        {/* Mobile Close Button */}
        <div className="flex items-center justify-between p-6">
          <h1 className="text-2xl font-bold text-purple-600">SmartTodo</h1>
          <button className="md:hidden" onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="mt-4 px-4 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 text-gray-600 dark:text-gray-300 hover:text-purple-600 transition-all"
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;