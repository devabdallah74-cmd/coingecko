export default function CategoriesSkeleton() {
  return (
    <div id="categories" className="custom-scrollbar animate-pulse">
      <h4 className="mb-3">
        <div className="h-4 w-36 bg-gray-700 rounded" />
      </h4>

      <div className="space-y-2">
        {/* Header */}
        <div className="grid grid-cols-5 gap-4 px-2 py-2">
          <div className="h-4 bg-gray-700 rounded" />
          <div className="h-4 bg-gray-700 rounded" />
          <div className="h-4 bg-gray-700 rounded" />
          <div className="h-4 bg-gray-700 rounded" />
          <div className="h-4 bg-gray-700 rounded" />
        </div>

        {/* Rows */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 px-2 py-3 items-center">
            <div className="h-4 bg-gray-700 rounded" />
            <div className="h-8 bg-gray-700 rounded" />
            <div className="h-4 bg-gray-700 rounded" />
            <div className="h-4 bg-gray-700 rounded" />
            <div className="h-4 bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
