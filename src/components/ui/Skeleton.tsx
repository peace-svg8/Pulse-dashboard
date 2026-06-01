interface SkeletonProps {
  className?: string;
  count?: number;
}

export function Skeleton({ className = 'h-4 w-full', count = 1 }: SkeletonProps) {
  if (count > 1) {
    return (
      <div className="flex flex-col gap-2.5 w-full">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`bg-gray-150 dark:bg-[#1c2a41] animate-pulse rounded-md ${className}`} />
        ))}
      </div>
    );
  }

  return (
    <div className={`bg-gray-150 dark:bg-[#1c2a41] animate-pulse rounded-md ${className}`} />
  );
}
