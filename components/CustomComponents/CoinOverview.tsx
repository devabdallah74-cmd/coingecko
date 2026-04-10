import { fetcher } from "@/lib/coinsgecko.actions";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import CandleStickChart from "./CandleStickChart";

export default async function CoinOverview() {
  try { 
    const [coins, coinOHLCData] = await Promise.all([
      fetcher<CoinDetailsData>("coins/bitcoin", {
        dex_pair_format: "symbol",
      }),
      fetcher<OHLCData>("coins/bitcoin/ohlc", {
        vs_currency: "usd",
        days: 1,
        // interval: "hourly", مش مدعمة فالمجاني
        precision: "full",
      }),
    ]);
    console.log(coinOHLCData, "coinOHLCData");
    return (
      <div id="coin-overview">
        <CandleStickChart data={coinOHLCData} coinId="bitcoin">
          <div className="header pt-2 ">
            <Image
              src={coins.image.large}
              alt={coins.name}
              width={65}
              height={65}
            />
            <div className="info">
              <p>
                {coins.name}/{coins.symbol}
              </p>
              <h1>{formatCurrency(coins.market_data.current_price.usd)}</h1>
            </div>
          </div>
        </CandleStickChart>
      </div>
    );
  } catch (err) {
    console.error("Error Fetching Overview coin : ", err);
    return <h2>Coins overview callback</h2>;
  }
}
