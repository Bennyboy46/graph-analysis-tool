import { ArrowDownRight } from 'lucide-react';

export default function TreeView({ tree }) {
  const keys = Object.keys(tree);
  if (keys.length === 0) return null;

  return (
    <ul className="pl-6 border-l-2 border-gray-100 mt-1 space-y-2 relative">
      {keys.map((key) => {
        const hasChildren = Object.keys(tree[key]).length > 0;
        return (
          <li key={key} className="relative text-sm text-gray-700">
            <div className="flex items-center gap-2 group relative">
              {/* Connector line */}
              <span className="absolute -left-[26px] w-5 h-[2px] bg-gray-100 top-1/2"></span>
              <span className="font-mono bg-gray-50 px-2 py-1 rounded border border-gray-200 group-hover:border-[#004DA8] group-hover:text-[#004DA8] transition-colors shadow-sm">
                {key}
              </span>
            </div>
            {hasChildren && <TreeView tree={tree[key]} />}
          </li>
        );
      })}
    </ul>
  );
}
