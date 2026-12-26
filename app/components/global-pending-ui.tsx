import { useNavigation } from 'react-router';
import clsx from 'clsx';

export function GlobalPendingUI() {
  const { state } = useNavigation();
  const isLoading = state === 'loading' || state === 'submitting';

  return (
    <div
      role="progressbar"
      aria-hidden={!isLoading}
      className={clsx(
        'pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-purple-500 transition-all duration-300',
        isLoading ? 'w-4/5 opacity-100' : 'w-0 opacity-0',
      )}
    />
  );
}