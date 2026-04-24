import { Network, Activity, TrendingUp } from 'lucide-react';

export default function SummaryCard({ summary }) {
  const { total_trees, total_cycles, largest_tree_root } = summary;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-5 flex flex-col gap-3 transition-shadow hover:shadow-md border-t-4 border-t-emerald-500">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Trees</p>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <Network className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-black text-gray-800">{total_trees}</p>
      </div>
      
      <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-5 flex flex-col gap-3 transition-shadow hover:shadow-md border-t-4 border-t-rose-500">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Cycles</p>
          <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-black text-gray-800">{total_cycles}</p>
      </div>

      <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-5 flex flex-col gap-3 transition-shadow hover:shadow-md border-t-4 border-t-[#004DA8]">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Largest Root</p>
          <div className="p-2 bg-[#004DA8]/10 text-[#004DA8] rounded-lg">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-black text-gray-800">{largest_tree_root || '-'}</p>
      </div>
    </div>
  );
}
