// CoinOverviewSkeleton.tsx
export default function CoinOverviewSkeleton() {
  return (
    <div id="coin-overview" className="animate-pulse">
      <div className="header pt-2 flex items-center gap-4">
        
        {/* صورة */}
        <div className="w-[65px] h-[65px] bg-gray-700 rounded-full" />

        {/* النصوص */}
        <div className="flex flex-col gap-2">
          <div className="w-32 h-4 bg-gray-700 rounded" />
          <div className="w-24 h-6 bg-gray-700 rounded" />
        </div>

      </div>
    </div>
  );
}