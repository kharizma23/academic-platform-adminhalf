"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Sparkles, PlusCircle, CheckCircle, Brain, BookOpen } from "lucide-react";

interface Message {
  role: "user" | "ai";
  content: string;
  intent?: "question_generation" | "data_retrieval" | "general_chat";
  data?: any;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Hello Admin! I'm your Academic Assistant. How can I help you today? I can generate tests, analyze student performance, or answer questions." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTestConfig, setShowTestConfig] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      
      const aiMsg: Message = { 
        role: "ai", 
        content: data.message, 
        intent: data.intent 
      };
      
      setMessages((prev) => [...prev, aiMsg]);

      // If intent is question generation, trigger a mock generation for better UI flow
      if (data.intent === "question_generation") {
        setLoading(true);
        const genRes = await fetch("http://localhost:5000/api/ai/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject: "Data Structures", topic: "Recursion" }),
        });
        const genData = await genRes.json();
        setGeneratedQuestions(genData.questions);
        setShowTestConfig(true);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { role: "ai", content: "Sorry, I'm having trouble connecting to the neural brain." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTest = async () => {
    // Mock save
    alert("Test assigned to 3rd Year CSE students successfully!");
    setShowTestConfig(false);
    setMessages(prev => [...prev, { role: "ai", content: "✅ Test successfully created and assigned to the students." }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] bg-slate-950 text-slate-100 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden font-sans">
      {/* Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/20 rounded-xl">
            <Sparkles className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Academic Intelligence</h2>
            <p className="text-xs text-slate-400 font-medium">Powered by Gemini Logic</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
          Live Connection
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`flex gap-4 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === "user" ? "bg-slate-700" : "bg-emerald-600 shadow-lg shadow-emerald-900/40"}`}>
                {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl ${msg.role === "user" ? "bg-slate-800 text-slate-100 rounded-tr-none" : "bg-slate-900/80 border border-slate-800 rounded-tl-none"}`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
                
                {msg.role === "ai" && showTestConfig && i === messages.length - 1 && (
                  <div className="mt-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-3">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Suggested Test Configuration</h4>
                    <div className="text-xs text-slate-300">
                      <p>Subject: <span className="text-white font-semibold">Data Structures</span></p>
                      <p>Topic: <span className="text-white font-semibold">Binary Search Trees</span></p>
                      <p>Count: <span className="text-white font-semibold">5 Questions</span></p>
                    </div>
                    <button 
                      onClick={handleSaveTest}
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-all text-xs font-bold shadow-lg"
                    >
                      <PlusCircle size={14} /> Assign to Students
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-4 items-center animate-pulse">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="h-4 w-12 bg-slate-800 rounded-full" />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Suggestions */}
      <div className="px-6 flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        {[
          "Generate MCQ for Python",
          "Identify topper of IT 2nd Year",
          "Analyze CSE department marks",
          "Create a 2-mark quiz on UI/UX"
        ].map((s, i) => (
          <button 
            key={i} 
            onClick={() => setInput(s)}
            className="whitespace-nowrap px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-xs text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-slate-900/50 border-t border-slate-800">
        <div className="flex items-center gap-3 bg-slate-900 rounded-2xl border border-slate-800 focus-within:border-emerald-500/50 p-2 pl-4 transition-all shadow-inner">
          <input
            type="text"
            className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-100 placeholder:text-slate-500"
            placeholder="Ask anything... (e.g., 'Generate 5 MCQs on React')"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button 
            onClick={handleSend}
            className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all shadow-lg active:scale-95"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
