import React, { useEffect, useRef, useState } from 'react'
// Require Plan Upgrade
// "x-cg-demo-api-key": API_KEY,
const WS_BASE =`${process.env.NEXT_PUBLIC_COINGECKO_WEBSOCKET_URL}?x-cg-demo-api-key=${process.env.NEXT_PUBLIC_COINGECKO_API_KEY}`

export default function useCoinGechkoWebSocket({coinId,poolId,liveInterval}:UseCoinGeckoWebSocketProps):UseCoinGeckoWebSocketReturn {
    const weRef = useRef<WebSocket| null>(null);

    const subscribe = useRef(<Set<string>> new Set());
    const [price , setPrice] =  useState<ExtendedPriceData | null>(null)
    const [trades , setTrades] = useState<Trade[]>([]);
    const [ohlcv,setOhlcv] = useState<OHLCData | null>(null)
    const [isWsReady,setIsWsReady] = useState(false)
    useEffect(()=>{

    },[])


}
