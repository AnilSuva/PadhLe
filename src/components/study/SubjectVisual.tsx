import React from 'react';
import { useSubject } from '../../subjects/context';

export const SubjectVisual: React.FC<{ visualId: string }> = ({ visualId }) => {
  const { bundle } = useSubject();
  const Renderer = bundle.VisualRenderer;
  if (!Renderer) return null;
  return <Renderer visualId={visualId} />;
};
