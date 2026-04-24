import { AlertCircle, Waypoints } from 'lucide-react';
import TreeView from './TreeView';

export default function HierarchyCard({ hierarchy }) {
  const { root, tree, has_cycle, depth } = hierarchy;

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:border-[#004DA8]/30 transition-all overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white text-[#004DA8] rounded-lg shadow-sm border border-gray-100">
            <Waypoints className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-gray-500">Root Node</h4>
            <p className="text-xl font-bold font-mono text-gray-900">{root}</p>
          </div>
        </div>
        
        {has_cycle ? (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 border border-red-200 rounded-full text-xs font-bold shadow-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            Cycle Detected
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#004DA8] border border-blue-200 rounded-full text-xs font-bold shadow-sm">
            Depth: {depth}
          </div>
        )}
      </div>

      <div className="flex-1">
        {has_cycle ? (
          <div className="bg-white border border-red-100 p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /> 
            <p className="text-sm text-gray-600">
              Component contains a cycle and cannot be represented as a tree structure.
            </p>
          </div>
        ) : (
          <div className="relative bg-white border border-gray-100 p-4 rounded-lg shadow-inner overflow-auto max-h-[300px]">
             <div className="flex items-center gap-2 group mb-2">
                <span className="font-mono bg-[#004DA8] text-white px-3 py-1 rounded-md text-sm font-bold shadow-sm">
                  {root}
                </span>
             </div>
             {Object.keys(tree[root] || {}).length > 0 && <TreeView tree={tree[root]} />}
          </div>
        )}
      </div>
    </div>
  );
}
