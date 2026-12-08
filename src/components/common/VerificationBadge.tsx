import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { VerificationStatus } from '../../types';

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Verified Source
      </span>
    );
  }
  if (status === 'demonstration') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 border border-amber-200">
        <Info className="h-3.5 w-3.5" />
        Demonstration Data
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 border border-slate-200">
      <AlertCircle className="h-3.5 w-3.5" />
      Unverified
    </span>
  );
}
