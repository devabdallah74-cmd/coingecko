export default function TrendingOverviewSkeleton() {
  return (
    <div id="trending-coins" className="animate-pulse">
      <p className="text-center py-3">
        <div className="h-4 w-40 bg-gray-700 mx-auto rounded" />
      </p>

      {/* Table Skeleton */}
      <div className="space-y-3">
        
        {/* Header */}
        <div className="grid grid-cols-3 gap-4 px-4 py-3">
          <div className="h-4 bg-gray-700 rounded" />
          <div className="h-4 bg-gray-700 rounded" />
          <div className="h-4 bg-gray-700 rounded" />
        </div>

        {/* Rows */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-3 gap-4 px-4 py-3 items-center">
            
            {/* Name cell */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-700 rounded-full" />
              <div className="h-4 w-24 bg-gray-700 rounded" />
            </div>

            {/* Change cell */}
            <div className="flex items-center gap-2">
              <div className="h-4 w-10 bg-gray-700 rounded" />
              <div className="w-4 h-4 bg-gray-700 rounded" />
            </div>

            {/* Price cell */}
            <div className="h-4 w-20 bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}