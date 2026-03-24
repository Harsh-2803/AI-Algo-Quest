import React from 'react';
import { Network, Activity, Target, Crown, Boxes, ArrowDownWideNarrow, Compass } from 'lucide-react';

interface Props {
  type: string;
  size?: number;
  className?: string;
}

export default function GameIcon({ type, size = 24, className = "" }: Props) {
  const defaultClass = "text-green-300";
  const finalClass = className || defaultClass;

  switch (type) {
    case 'bfs':
      return <Compass size={size} className={finalClass} />;
    case 'dfs':
      return <Network size={size} className={finalClass} />;
    case 'astar':
      return <Target size={size} className={finalClass} />;
    case 'nqueens':
      return <Crown size={size} className={finalClass} />;
    case 'constraint':
      return <Boxes size={size} className={finalClass} />;
    case 'sorting':
      return <ArrowDownWideNarrow size={size} className={finalClass} />;
    default:
      return <Activity size={size} className={finalClass} />;
  }
}
