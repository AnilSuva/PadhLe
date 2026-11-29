import React from 'react';
import { Archive, BookOpen, Cpu, Database, Layers, Network } from 'lucide-react';
import type { SubjectIconName } from '../../types';

export const SubjectIcon: React.FC<{ name: SubjectIconName; className?: string }> = ({
  name,
  className = 'h-5 w-5',
}) => {
  switch (name) {
    case 'archive':
      return <Archive className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'book':
    default:
      return <BookOpen className={className} />;
  }
};
