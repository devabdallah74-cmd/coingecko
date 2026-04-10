import Categories from "@/components/CustomComponents/Categories";
import CategoriesSkeleton from "@/components/CustomComponents/CategoriesSkeleton";
import CoinOverview from "@/components/CustomComponents/CoinOverview";
import CoinOverviewSkeleton from "@/components/CustomComponents/CoinOverviewSkeleton";
import DataTable from "@/components/CustomComponents/DataTable";
import TrendingOverview from "@/components/CustomComponents/TrendingOverview";
import TrendingOverviewSkeleton from "@/components/CustomComponents/TrendingOverviewSkeleton";
import { fetcher } from "@/lib/coinsgecko.actions";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import React, { Suspense } from "react";

export default async function page() {
  return (
    <main className="main-container">
      <section className="home-grid">
        <Suspense fallback={<CoinOverviewSkeleton />}>
          <CoinOverview />
        </Suspense>
        <Suspense fallback={<TrendingOverviewSkeleton />}>
          <TrendingOverview />
        </Suspense>
      </section>
      <section className="w-full mt-7 space-y-4">
        <Suspense fallback={<CategoriesSkeleton />}>
          <Categories />
        </Suspense>
      </section>
    </main>
  );
}
