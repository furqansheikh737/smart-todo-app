"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Task, Priority } from "@/lib/types";
import { generateId } from "@/lib/utils";

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt" | "isCompleted" | "isFlagged">) => void;
  toggleComplete: (id: string) => void;
  toggleFlag: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("smart-todo-tasks");
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse tasks", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("smart-todo-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (data: { title: string; priority: Priority }) => {
  // Console check for debugging
  console.log("Adding task with data:", data);

  if (!data || !data.title) {
    console.error("Task title is missing!");
    return;
  }

  const newTask: Task = {
    id: generateId(),
    title: data.title,
    priority: data.priority,
    isCompleted: false,
    isFlagged: false,
    createdAt: Date.now(),
  };

  setTasks((prev) => [newTask, ...prev]);
};

  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  const toggleFlag = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isFlagged: !t.isFlagged } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  if (!isLoaded) return null; // Or a loading spinner

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleComplete, toggleFlag, deleteTask, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within a TaskProvider");
  return context;
};