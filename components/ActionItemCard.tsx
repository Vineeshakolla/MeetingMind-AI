import React from 'react';
import { CheckCircle2, User, Mic } from 'lucide-react';
import { ActionItem, Priority } from '../types';

interface ActionItemCardProps {
  item: ActionItem;
}

const ActionItemCard: React.FC<ActionItemCardProps> = ({ item }) => {
  const priorityColors = {
    [Priority.High]: 'bg-red-50 text-red-700 border-red-200',
    [Priority.Medium]: 'bg-amber-50 text-amber-700 border-amber-200',
    [Priority.Low]: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
      <div className="flex justify-between items-start gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${priorityColors[item.priority]}`}>
              {item.priority} Priority
            </span>
          </div>
          <h3 className="text-slate-900 font-medium leading-snug">{item.task}</h3>
        </div>
        <CheckCircle2 className="w-5 h-5 text-slate-300 flex-shrink-0" />
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-500 mt-auto pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5" title="Owner">
          <User className="w-3.5 h-3.5" />
          <span className="font-medium truncate max-w-[100px]">
            {item.owner}
          </span>
        </div>
        <div className="flex items-center gap-1.5" title="Requested By">
          <Mic className="w-3.5 h-3.5" />
          <span className="truncate max-w-[100px]">
            {item.speaker}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActionItemCard;