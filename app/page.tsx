"use client";
import { useState } from "react";

export default function TastingNotesPage() {
  const [product, setProduct] = useState("");
  const [type, setType] = useState("Wine");
  const [varietal, setVarietal] = useState("");
  const [vintage, setVintage] = useState("");
  const [region, setRegion] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, type, varietal, vintage, region, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-rose-400 text-sm font-medium">🍷 AI-Powered</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-300 via-red-400 to-rose-300 bg-clip-text text-transparent">
            Wine & Spirits Tasting Notes Writer
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate professional wine and spirits tasting notes, ratings, and review summaries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Product Name *</label>
              <input type="text" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. Château Margaux 2015" required className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition">
                {["Wine","Whiskey","Bourbon","Scotch","Gin","Tequila","Rum","Cognac","Armagnac","Beer","Champagne","Port","Sherry","Other Spirits"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Varietal / Grain</label>
              <input type="text" value={varietal} onChange={(e) => setVarietal(e.target.value)} placeholder="e.g. Cabernet Sauvignon, Single Malt" className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Vintage / Age Statement</label>
              <input type="text" value={vintage} onChange={(e) => setVintage(e.target.value)} placeholder="e.g. 2018, 12 Year, NAS" className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Region / Appellation</label>
            <input type="text" value={region} onChange={(e) => setRegion(e.target.value)} placeholder="e.g. Bordeaux, France; Islay, Scotland; Oaxaca, Mexico" className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Additional Tasting Observations</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Describe any specific aromas, flavors, or characteristics you noticed..." className="w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition resize-none" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 shadow-lg shadow-rose-900/30 disabled:shadow-none text-lg">
            {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Writing Tasting Notes...</span> : "🍷 Generate Tasting Notes & Review"}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 mb-8 text-red-300"><strong>Error:</strong> {error}</div>}

        {result && (
          <div className="bg-gray-800/60 border border-rose-500/20 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-rose-400">Tasting Notes & Review</h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-gray-400 hover:text-white bg-gray-700/50 hover:bg-gray-700 px-3 py-1.5 rounded-lg transition">📋 Copy</button>
            </div>
            <div>{result.split("\n").map((line, i) => <p key={i} className="text-gray-300 leading-relaxed whitespace-pre-wrap mb-3">{line}</p>)}</div>
          </div>
        )}

        <div className="text-center mt-12 text-gray-600 text-sm">Powered by DeepSeek AI · For sommeliers, retailers & enthusiasts</div>
      </div>
    </div>
  );
}
