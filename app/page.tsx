"use client";

import { useState } from "react";
import { useTasks } from "@/context/task-context";
import { FilterType } from "@/lib/types";
import { TaskForm } from "@/components/task/task-form";
import { TaskCard } from "@/components/task/task-card";
import { 
  LayoutDashboard, 
  Star, 
  CheckCircle, 
  ListTodo, 
  Search, 
  Sparkles, 
  Zap,
  Menu, // Mobile Menu icon
  X     // Close icon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function Dashboard() {
  const { tasks } = useTasks();
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile Drawer State

  const aiSuggestions = tasks
    .filter(t => !t.isCompleted && t.priority === "High")
    .slice(0, 3);

  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;
      if (filter === "flagged") return task.isFlagged && !task.isCompleted;
      if (filter === "completed") return task.isCompleted;
      return !task.isCompleted;
    })
    .sort((a, b) => {
      const priorities = { High: 3, Medium: 2, Low: 1 };
      if (a.isFlagged !== b.isFlagged) return a.isFlagged ? -1 : 1;
      return priorities[b.priority] - priorities[a.priority];
    });

  const stats = {
    all: tasks.filter(t => !t.isCompleted).length,
    flagged: tasks.filter(t => t.isFlagged && !t.isCompleted).length,
    completed: tasks.filter(t => t.isCompleted).length,
  };

  const NavItem = ({ id, label, icon: Icon, count }: any) => (
    <button
      onClick={() => {
        setFilter(id);
        setIsSidebarOpen(false); // Mobile par click hote hi drawer band ho jaye
      }}
      className={cn(
        "flex w-full items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300",
        filter === id 
          ? "bg-indigo-600 text-white shadow-md" 
          : "text-foreground/60 hover:bg-foreground/5"
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5" />
        {label}
      </div>
      <span className={cn(
        "px-2 py-0.5 rounded-lg text-[10px]",
        filter === id ? "bg-white/20" : "bg-foreground/10"
      )}>
        {count}
      </span>
    </button>
  );

  return (
    <main className="min-h-screen flex bg-background text-foreground transition-colors duration-500 overflow-hidden">
      
      {/* 1. Sidebar (Mobile Drawer + Desktop Sidebar) */}
      <>
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <aside className={cn(
          "fixed inset-y-0 left-0 z-[70] w-72 bg-card border-r border-border flex flex-col p-6 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="mb-10 flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg shadow-indigo-500/20 shadow-lg">
                <ListTodo className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">SmartTodo</h1>
            </div>
            {/* Mobile Close Button */}
            <button className="lg:hidden p-2" onClick={() => setIsSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="space-y-2 flex-1">
            <NavItem id="all" label="Tasks" icon={LayoutDashboard} count={stats.all} />
            <NavItem id="flagged" label="Important" icon={Star} count={stats.flagged} />
            <NavItem id="completed" label="Completed" icon={CheckCircle} count={stats.completed} />
          </nav>

          <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Appearance</span>
            <ThemeToggle />
          </div>
        </aside>
      </>

      {/* 2. Main Content */}
      <section className="flex-1 overflow-y-auto flex flex-col">
        
        {/* Mobile Navbar: Sirf LG screen se neeche dikhega */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b bg-card">
          <div className="flex items-center gap-2">
            <ListTodo className="w-6 h-6 text-indigo-600" />
            <span className="font-bold">SmartTodo</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <div className="p-4 md:p-10 max-w-3xl mx-auto w-full flex-1">
          {/* Main Header */}
          <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">
                {filter === 'all' ? 'My Tasks' : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </h2>
              <p className="text-foreground/50 mt-1 text-sm">
                You have <span className="text-indigo-600 font-bold">{stats.all}</span> pending items
              </p>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
              <input 
                type="text" 
                placeholder="Search tasks..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
            </div>
          </header>

          {/* AI Focus Card */}
          {aiSuggestions.length > 0 && (
            <div className="mb-8 p-6 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl text-white shadow-xl shadow-indigo-500/10 relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Zap className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                  <h3 className="text-xs font-black uppercase tracking-[0.2em]">AI Priority Focus</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {aiSuggestions.map((task) => (
                    <div key={task.id} className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between hover:bg-white/20 transition-colors">
                      <p className="text-sm font-semibold truncate pr-2">{task.title}</p>
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.8)]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="bg-card border border-border rounded-2xl p-2 shadow-sm">
             <TaskForm />
          </div>

          <div className="space-y-3 mt-8 pb-10">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-20 bg-card border border-dashed border-border rounded-2xl">
                <CheckCircle className="w-10 h-10 text-foreground/10 mx-auto mb-3" />
                <h3 className="font-bold opacity-80">All caught up!</h3>
                <p className="text-foreground/40 text-xs">No tasks found here.</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}