import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export default function Skeleton({ className = '', ...props }) {
  return (
    <div
      className={cn('animate-pulse bg-gray-200 dark:bg-gray-800 rounded-lg', className)}
      {...props}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="card-base p-6 space-y-4">
      <Skeleton className="h-48 w-full rounded-xl" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="min-h-screen pt-20 p-4 max-w-7xl mx-auto space-y-8">
      <Skeleton className="h-12 w-2/3 mx-auto" />
      <Skeleton className="h-6 w-1/2 mx-auto" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

Skeleton.propTypes = {
  className: PropTypes.string,
};
