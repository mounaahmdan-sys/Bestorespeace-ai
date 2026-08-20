"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Megaphone, Zap, Bookmark, RefreshCw, Check, AlertCircle, ArrowLeft } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

export default function FacebookAdGeneratorPage() {
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [tone, setTone] = useState("Persuasive");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<any>(null);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!productName || !productDescription) {
      setError("Please fill in both Product Name and Description.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate/ad", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName,
          productDescription,
          productFeatures: "High quality performance",
          targetAudience,
          platform: "Facebook",
          tone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Generation failed");
        setLoading(false);
        return;
      }
      setOutput(data.data);
    } catch {
      setError("Failed to generate ad copy.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-400">
          <Link href="/tools" className="hover:text-cyan-400 flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All AI Tools</span>
          </Link>
          <span>/</span>
          <span className="text-white font-semibold">Facebook Ad Generator</span>
        </div>

        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-extrabold text-white">Facebook Ad Copy Generator</h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Generate high CTR Facebook ad copy using proven PAS and AIDA frameworks.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Product Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Ergonomic Standing Desk"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Product Offer & Description</label>
              <textarea
                required
                rows={3}
                placeholder="Describe your offer, discount, or main value proposition..."
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white resize-none"
              />
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm text-white transition-colors"
            >
              {loading ? "Generating Facebook Ad..." : "Generate Facebook Ad Copy (1 Credit)"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-blue-400 uppercase">Facebook Ad Output</span>
              <CopyButton text={`${output.headline}\n\n${output.primaryText}`} />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase">Headline</label>
              <p className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-sm font-bold text-white mt-1">
                {output.headline}
              </p>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase">Primary Text</label>
              <pre className="p-4 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 whitespace-pre-wrap font-sans mt-1">
                {output.primaryText}
              </pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
