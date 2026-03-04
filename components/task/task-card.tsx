"use client";

import { Check, Trash2, Flag } from "lucide-react";
import { Task } from "@/lib/types";
import { useTasks } from "@/context/task-context";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { toggleComplete, deleteTask, toggleFlag } = useTasks();

  return (
    <div className={cn(
      "group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 gap-3",
      "bg-card border-border hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5",
      task.isCompleted && "opacity-60"
    )}>
      {/* Left Side: Checkbox, Title & Priority */}
      <div className="flex items-center gap-4 flex-1 min-w-0"> 
        {/* Checkbox - flex-shrink-0 taake ye chota na ho */}
        <button
          onClick={() => toggleComplete(task.id)}
          className={cn(
            "w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all",
            task.isCompleted 
              ? "bg-green-500 border-green-500 text-white" 
              : "border-border hover:border-indigo-500 bg-transparent"
          )}
        >
          {task.isCompleted && <Check className="w-4 h-4" />}
        </button>

        {/* Task Title & Priority - min-w-0 zaroori hai truncate ke liye */}
        <div className="flex flex-col min-w-0">
          <span className={cn(
            "text-sm font-medium transition-all truncate pr-2",
            task.isCompleted ? "line-through text-foreground/40" : "text-foreground"
          )}>
            {task.title}
          </span>
          
          <div className="flex items-center gap-2 mt-1">
             <span className={cn(
               "text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-tighter w-fit",
               task.priority === "High" ? "bg-red-500/10 text-red-500" :
               task.priority === "Medium" ? "bg-yellow-500/10 text-yellow-500" :
               "bg-green-500/10 text-green-500"
             )}>
               {task.priority}
             </span>
          </div>
        </div>
      </div>

      {/* Actions: Mobile par hamesha dikhenge, Desktop par hover par */}
      <div className="flex items-center gap-1 flex-shrink-0 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => toggleFlag(task.id)}
          className={cn(
            "p-2 rounded-lg transition-colors",
            task.isFlagged ? "text-orange-500 bg-orange-500/10" : "text-foreground/20 hover:text-orange-500 hover:bg-orange-500/10"
          )}
        >
          <Flag className={cn("w-4 h-4", task.isFlagged && "fill-current")} />
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="p-2 rounded-lg text-foreground/20 hover:text-red-500 hover:bg-red-500/10 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}