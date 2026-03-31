"use client";

import React, { useState, useEffect } from "react";
import { Brain, FileText, CheckCircle, ArrowRight } from "lucide-react";

export default function StudentAITests() {
  const [tests, setTests] = useState<any[]>([]);
  const [activeTest, setActiveTest] = useState<any | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [evaluation, setEvaluation] = useState<any | null>(null);

  useEffect(() => {
    // Mock fetching assigned tests
    setTests([
      {
        id: "test1",
        subject: "Data Structures",
        topic: "Recursion",
        questions: [
          { id: 1, question: "What is the base case in recursion?", options: ["The case where the function calls itself", "The condition where recursion stops", "The starting value", "Unlimited loops"], answer: "The condition where recursion stops", type: "MCQ" },
          { id: 2, question: "Describe how memory is managed in recursive calls.", type: "TEXT", marks: 2 }
        ]
      }
    ]);
  }, []);

  const handleSubmit = async () => {
    const testRes = await fetch("http://localhost:5000/api/ai/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        student_answer: answers[2], 
        correct_answer: "Stack frames are used to store variables and return addresses."
      }),
    });
    const evalData = await testRes.json();
    setEvaluation(evalData);
  };

  if (activeTest) {
    return (
      <div className="min-h-screen bg-slate-950 p-8 flex justify-center items-center font-sans tracking-tight">
        <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 p-10 rounded-3xl space-y-10 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-600/20 rounded-2xl">
                <Brain className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-white">{activeTest.subject}</h2>
                <p className="text-slate-400 font-bold tracking-widest text-xs uppercase">{activeTest.topic} Quiz</p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            {activeTest.questions.map((q, idx) => (
              <div key={q.id} className="space-y-6">
                <div className="flex gap-4">
                  <span className="text-emerald-500 font-black text-xl">0{idx + 1}.</span>
                  <p className="text-xl font-bold text-slate-100">{q.question}</p>
                </div>
                
                {q.type === "MCQ" ? (
                  <div className="grid grid-cols-1 gap-3 pl-8">
                    {q.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                        className={`p-5 text-left border rounded-2xl font-bold transition-all ${answers[q.id] === opt ? "bg-emerald-600 border-emerald-500 text-white" : "bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800"}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={4}
                    className="w-full bg-slate-800 border-2 border-slate-700/50 rounded-2xl p-6 text-slate-100 focus:outline-none focus:border-emerald-500 transition-all font-medium text-lg placeholder:text-slate-600"
                    placeholder="Enter your detailed answer here..."
                    onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  />
                )}
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black text-xl tracking-tighter transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95"
          >
            Submit to AI Evaluator <ArrowRight size={24} />
          </button>

          {evaluation && (
            <div className="mt-10 p-8 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-3xl space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-emerald-400 w-8 h-8" />
                <h3 className="text-2xl font-black text-emerald-400">AI Evaluation Result</h3>
              </div>
              <div className="text-5xl font-black text-white">{evaluation.score}%</div>
              <p className="text-slate-300 font-bold leading-relaxed">{evaluation.feedback}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-12 space-y-12 flex flex-col items-center">
      <div className="text-center space-y-4 max-w-xl">
        <h1 className="text-5xl font-black text-white tracking-tighter">AI Assessment Portal</h1>
        <p className="text-slate-400 text-lg font-medium">Complete your assigned academic assessments powered by neural evaluation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {tests.map(test => (
          <div key={test.id} className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] space-y-8 flex flex-col justify-between hover:border-emerald-500/40 transition-all group scale-down-animation cursor-pointer" onClick={() => setActiveTest(test)}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-4 bg-emerald-600/10 rounded-2xl">
                  <FileText className="text-emerald-400" />
                </div>
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.2em] bg-emerald-400/5 px-3 py-1 rounded-full border border-emerald-400/20">Pending</span>
              </div>
              <h3 className="text-2xl font-black text-white leading-tight">{test.subject}</h3>
              <p className="text-slate-400 font-bold text-sm">Focus Topic: {test.topic}</p>
            </div>
            
            <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
               <span className="text-slate-500 text-xs font-black uppercase tracking-widest">{test.questions.length} Questions</span>
               <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-emerald-600 transition-all">
                  <ArrowRight size={18} className="text-slate-400 group-hover:text-white" />
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
