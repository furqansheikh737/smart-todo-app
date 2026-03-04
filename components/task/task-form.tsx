"use client";

import { useState } from "react";
import { useTasks } from "@/context/task-context";
import { Plus, Sparkles, Mic, Loader2, MicOff } from "lucide-react"; 
import { cn } from "@/lib/utils";

export function TaskForm() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const { addTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const handleEnhance = async () => {
    if (!title.trim()) return;
    setIsEnhancing(true);

    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: title }),
      });

      if (!res.ok) throw new Error("API Error");

      const data = await res.json();
      if (data.title) {
        setTitle(data.title);
        setPriority(data.priority);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Browser doesn't support voice.");

    const recognition = new SpeechRecognition();
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      setTitle(event.results[0][0].transcript);
    };
    recognition.start();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isSubmitting) return;

    setIsSubmitting(true);
    addTask({ title: title.trim(), priority });
    setTitle("");
    setPriority("Medium");
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={cn(
        "bg-card border border-border rounded-2xl p-4 shadow-sm transition-all duration-300 relative",
        isEnhancing && "ring-2 ring-indigo-500/20 animate-pulse"
      )}>
        {/* Input Container */}
        <div className="flex items-center relative">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isListening ? "Listening..." : "Type your task here..."}
            // pr-24 mobile par buttons ke liye jagah banaye rakhega
            className="flex-1 bg-transparent py-2 pr-24 text-foreground placeholder:text-foreground/30 outline-none text-lg min-w-0"
          />
          
          {/* Action Buttons: Absolute right par fix kar diye hain */}
          <div className="absolute right-0 flex items-center gap-1">
            {/* Voice Input Button */}
            <button
              type="button"
              onClick={handleVoiceInput}
              className={cn(
                "p-2 rounded-full transition-all shrink-0",
                isListening ? "bg-red-500/10 text-red-500 scale-110" : "hover:bg-foreground/5 text-foreground/40 hover:text-indigo-500"
              )}
            >
              {isListening ? <MicOff className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* AI Enhance Button */}
            <button
              type="button"
              onClick={handleEnhance}
              disabled={!title.trim() || isEnhancing}
              className={cn(
                "p-2 rounded-lg transition-all shrink-0",
                isEnhancing ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20"
              )}
            >
              {isEnhancing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Bottom Section: Priority & Add Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-4 pt-4 border-t border-border gap-4">
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {(["Low", "Medium", "High"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={cn(
                  "flex-1 sm:flex-none px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap",
                  priority === p
                    ? "bg-indigo-600 text-white shadow-md"
                    : "bg-foreground/5 text-foreground/60 hover:bg-foreground/10"
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!title.trim() || isSubmitting || isEnhancing}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{isSubmitting ? "Adding..." : "Add Task"}</span>
          </button>
        </div>
      </div>
    </form>
  );
}