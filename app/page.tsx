"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Check, Loader2, Copy } from "lucide-react";

export default function Home() {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleEnhance = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setEnhanced("");

    try {
      const res = await fetch("/api/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: input }),
      });

      const data = await res.json();
      if (data.enhanced) {
        setEnhanced(data.enhanced);
      }
    } catch (error) {
      console.error("Failed to enhance:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(enhanced);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-3xl w-full space-y-8 text-center">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-400">
            <Sparkles size={14} className="text-purple-400" />
            <span>AI Prompt Refiner</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
            Turn rough ideas into <br />
            <span className="text-white">crystal clear specs.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Stop guessing. Describe your website idea loosely, and we'll
            architect the perfect prompt for you to build it.
          </p>
        </div>

        {/* Input Section */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
          <div className="relative bg-slate-900 rounded-xl p-1 border border-slate-800">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. I want a website for my vegan bakery that looks like Apple's site..."
              className="w-full bg-transparent text-white p-4 placeholder:text-slate-600 focus:outline-none resize-none min-h-[120px] text-lg rounded-lg"
            />
            <div className="flex justify-between items-center px-4 pb-2">
              <span className="text-xs text-slate-600">
                {input.length} characters
              </span>
              <button
                onClick={handleEnhance}
                disabled={loading || !input.trim()}
                className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Refining...
                  </>
                ) : (
                  <>
                    Refine Logic <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results Section (Appears after generation) */}
        {enhanced && (
          <div className="text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                  Optimized Prompt
                </h3>
                <button
                  onClick={handleCopy}
                  className="p-2 hover:bg-slate-800 rounded-md transition-colors text-slate-400 hover:text-white"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check size={18} className="text-green-400" />
                  ) : (
                    <Copy size={18} />
                  )}
                </button>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {enhanced}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/50 flex gap-4">
                <button className="flex-1 bg-purple-600/10 hover:bg-purple-600/20 text-purple-400 border border-purple-600/20 py-2 rounded-lg text-sm font-medium transition-colors">
                  Build with Stunning
                </button>
                <button
                  onClick={() => setEnhanced("")}
                  className="px-4 py-2 text-slate-500 hover:text-slate-300 text-sm font-medium transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
