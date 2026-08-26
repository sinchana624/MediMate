import React from 'react';
import { InteractionChecker } from '../components/interactions/InteractionChecker';

export const InteractionsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <InteractionChecker />
    </div>
  );
};
