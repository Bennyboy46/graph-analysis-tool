import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function InputSection({ onSubmit, isLoading }) {
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const entries = inputVal.split(/[,\n]+/).map(s => s.trim()).filter(s => s.length > 0);
    onSubmit(entries);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        placeholder="A->B, A->C, B->D&#10;X->Y"
        className="w-full h-40 bg-gray-50 text-gray-900 placeholder-gray-400 border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#004DA8] resize-none transition-all"
      />
      <button
        type="submit"
        disabled={isLoading || !inputVal.trim()}
        className="w-full flex justify-center items-center gap-2 bg-[#004DA8] text-white px-6 py-3 rounded-xl font-semibold transition-all hover:bg-[#003882] disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
      >
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        {isLoading ? 'Processing...' : 'Submit Data'}
      </button>
    </form>
  );
}
