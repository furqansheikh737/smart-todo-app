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
  const [isEnhancing, setIsEnhancing] = useState(false); // AI loading state
  const [isListening, setIsListening] = useState(false); // Voice loading state

  // AI Task Enhancement Logic
  const handleEnhance = async () => {
  if (!title.trim()) return;
  setIsEnhancing(true);

  try {
    const res = await fetch("/api/enhance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: title }), // Ensure ye 'text' hi bhej raha hai
    });

    if (!res.ok) {
      const errorData = await res.json();
      alert(`API Error: ${errorData.error || 'Unknown error'}`);
      return;
    }

    const data = await res.json();
    console.log("AI Response:", data);

    if (data.title) {
      setTitle(data.title);
      setPriority(data.priority);
    } else {
      alert("AI ne response toh diya par format sahi nahi tha.");
    }
  } catch (error) {
    console.error("Fetch error:", error);
    alert("Network error: Server tak request nahi ja rahi.");
  } finally {
    setIsEnhancing(false);
  }
};

  // Voice Input Logic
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
        "bg-card border border-border rounded-2xl p-4 shadow-sm transition-all duration-300",
        isEnhancing && "ring-2 ring-indigo-500/20 animate-pulse"
      )}>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isListening ? "Listening..." : "Type your task here..."}
            className="flex-1 bg-transparent py-2 text-foreground placeholder:text-foreground/30 outline-none text-lg"
          />
          
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={handleVoiceInput}
            className={cn(
              "p-2 rounded-full transition-all",
              isListening ? "bg-red-500/10 text-red-500 scale-110" : "hover:bg-foreground/5 text-foreground/40 hover:text-indigo-500"
            )}
          >
            {isListening ? <MicOff className="w-5 h-5 animate-bounce" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* AI Enhance Button */}
          <button
            type="button"
            onClick={handleEnhance}
            disabled={!title.trim() || isEnhancing}
            className={cn(
              "p-2 rounded-lg transition-all",
              isEnhancing ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20"
            )}
          >
            {isEnhancing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex gap-2">
            {(["Low", "Medium", "High"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-semibold transition-all",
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
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{isSubmitting ? "Adding..." : "Add Task"}</span>
          </button>
        </div>
      </div>
    </form>
  );
}