"use client";

import { useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import InputSection from '@/components/InputSection';
import IdentityCard from '@/components/IdentityCard';
import SummaryCard from '@/components/SummaryCard';
import HierarchyCard from '@/components/HierarchyCard';
import { AlertTriangle, AlertCircle } from 'lucide-react';

const isProd = process.env.NODE_ENV === 'production';
const API_URL = process.env.NEXT_PUBLIC_API_URL || (isProd ? '/_backend/bfhl' : 'http://localhost:3001/bfhl');

export default function Home() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (entries) => {
    setIsLoading(true);
    setError('');
    setData(null);

    try {
      const response = await axios.post(API_URL, { data: entries });
      setData(response.data);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.error || 'Server returned an error.');
      } else if (err.request) {
        setError('Network error: Could not reach the server.');
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-[#004DA8]/20 selection:text-[#004DA8]">
      {/* Navbar / Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10 w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image src="/bajaj-finserv.svg" alt="Bajaj Finserv Logo" width={180} height={40} className="object-contain" priority />
          <div className="h-8 w-px bg-gray-300 hidden md:block"></div>
          <h1 className="text-xl md:text-2xl font-bold text-[#004DA8] hidden md:block">
            Graph Analysis Tool
          </h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column: Input */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-[#004DA8] mb-2">Data Input</h2>
            <p className="text-sm text-gray-500 mb-6">Enter comma or newline separated edges (e.g. A-&gt;B, X-&gt;Y).</p>
            <InputSection onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-8">
          {!data && !error && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] lg:min-h-[500px] text-gray-400 bg-white border border-dashed border-gray-300 rounded-2xl">
              <AlertCircle className="w-12 h-12 mb-4 text-gray-300" />
              <p className="text-lg">Paste edges and submit to see the analysis.</p>
            </div>
          )}

          {data && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <IdentityCard data={data} />

              <SummaryCard summary={data.summary} />

              {(data.invalid_entries.length > 0 || data.duplicate_edges.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.invalid_entries.length > 0 && (
                    <div className="bg-white shadow-sm border border-red-100 rounded-xl p-5">
                      <h3 className="text-sm font-bold text-red-600 mb-3 uppercase tracking-wider flex items-center gap-2">
                        Invalid Entries
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {data.invalid_entries.map((entry, i) => (
                          <span key={i} className="px-3 py-1 bg-red-50 border border-red-200 text-red-700 rounded-full text-sm font-mono">
                            {entry}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {data.duplicate_edges.length > 0 && (
                    <div className="bg-white shadow-sm border border-amber-100 rounded-xl p-5">
                      <h3 className="text-sm font-bold text-amber-600 mb-3 uppercase tracking-wider flex items-center gap-2">
                        Duplicate Edges
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {data.duplicate_edges.map((entry, i) => (
                          <span key={i} className="px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full text-sm font-mono">
                            {entry}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                <h3 className="text-2xl font-bold text-[#004DA8] mb-6 border-b border-gray-100 pb-4">Hierarchies</h3>

                {data.hierarchies.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    <AlertCircle className="w-8 h-8 mx-auto mb-3 opacity-50" />
                    <p>No valid hierarchies to compute.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.hierarchies.map((hierarchy, i) => (
                      <HierarchyCard key={i} hierarchy={hierarchy} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
