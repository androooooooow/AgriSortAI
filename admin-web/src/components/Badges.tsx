import React from 'react';
import { GradeType, ReadyStatus, SyncStatus } from '../types';

export const GradeBadge: React.FC<{ grade: GradeType }> = ({ grade }) => {
  const styles: Record<GradeType, string> = {
    'Grade A': 'bg-agri-primary-soft text-agri-primary border-agri-primary/25',
    'Grade B': 'bg-agri-amber-soft text-agri-amber-text border-agri-amber/35',
    'Grade C': 'bg-agri-red-soft text-agri-red-text border-agri-red/30',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${styles[grade]}`}
    >
      {grade}
    </span>
  );
};

export const ReadyBadge: React.FC<{ status: ReadyStatus }> = ({ status }) => {
  const styles: Record<ReadyStatus, string> = {
    'Ready to Sell': 'bg-agri-primary text-white',
    'Needs Drying': 'bg-agri-amber-soft text-agri-amber-text border border-agri-amber/40',
    'Urgent Action': 'bg-agri-red text-white',
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
};

export const SyncBadge: React.FC<{ status: SyncStatus }> = ({ status }) => {
  const isSynced = status === 'Synced';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isSynced
          ? 'bg-agri-sage-soft text-agri-primary'
          : 'bg-agri-amber-soft text-agri-amber-text'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isSynced ? 'bg-agri-sage' : 'bg-agri-amber'}`}
      />
      {status}
    </span>
  );
};
