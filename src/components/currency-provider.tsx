"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CurrencyCode = "BWP" | "ZAR" | "NAD" | "ZMW" | "ZWG" | "USD" | "GBP" | "EUR" | "JPY" | "CNY";

const currencies = [
  { code: "BWP", label: "Botswana pula", symbol: "P", locale: "en-BW" },
  { code: "ZAR", label: "South African rand", symbol: "R", locale: "en-ZA" },
  { code: "NAD", label: "Namibian dollar", symbol: "N$", locale: "en-NA" },
  { code: "ZMW", label: "Zambian kwacha", symbol: "K", locale: "en-ZM" },
  { code: "ZWG", label: "Zimbabwe Gold", symbol: "ZiG", locale: "en-ZW" },
  { code: "USD", label: "US dollar", symbol: "$", locale: "en-US" },
  { code: "GBP", label: "British pound", symbol: "£", locale: "en-GB" },
  { code: "EUR", label: "Euro", symbol: "€", locale: "en-IE" },
  { code: "JPY", label: "Japanese yen", symbol: "¥", locale: "ja-JP" },
  { code: "CNY", label: "Chinese yuan", symbol: "CN¥", locale: "zh-CN" },
] as const;

const STORAGE_KEY = "onkemetse-portfolio.currency.v1";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  formatPrice: (amountInBwp: number) => string;
  formatRange: (minimumInBwp: number, maximumInBwp: number) => string;
  rateState: "loading" | "ready" | "unavailable";
  rateDate: string | null;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function roundIndicativeAmount(amount: number) {
  const increment =
    amount >= 10000 ? 500 :
    amount >= 1000 ? 50 :
    amount >= 100 ? 10 :
    amount >= 20 ? 5 :
    amount >= 5 ? 1 : 0.5;
  return Math.round(amount / increment) * increment;
}

function formatNumber(amount: number, currency: CurrencyCode) {
  const option = currencies.find((item) => item.code === currency) ?? currencies[0];
  return new Intl.NumberFormat(option.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("BWP");
  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [rateDate, setRateDate] = useState<string | null>(null);
  const [rateState, setRateState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [preferenceLoaded, setPreferenceLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && currencies.some((item) => item.code === saved)) setCurrency(saved as CurrencyCode);
    } catch {
      // The current visit still works when storage is unavailable.
    }
    setPreferenceLoaded(true);

    const syncPreference = (event: StorageEvent) => {
      if (event.key && event.key !== STORAGE_KEY) return;
      if (event.newValue && currencies.some((item) => item.code === event.newValue)) {
        setCurrency(event.newValue as CurrencyCode);
      } else if (event.key === STORAGE_KEY) {
        setCurrency("BWP");
      }
    };
    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  useEffect(() => {
    if (!preferenceLoaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // Keep the in-memory preference if browser storage is blocked.
    }
  }, [currency, preferenceLoaded]);

  useEffect(() => {
    const controller = new AbortController();
    const loadRates = async () => {
      try {
        const response = await fetch("/api/rates", { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Rate service unavailable");
        const data = await response.json() as {
          result?: string;
          rates?: Record<string, number>;
          time_last_update_utc?: string;
        };
        if (data.result !== "success" || !data.rates) throw new Error("Invalid rate response");
        setRates(data.rates);
        setRateDate(data.time_last_update_utc ?? null);
        setRateState("ready");
      } catch {
        if (!controller.signal.aborted) setRateState("unavailable");
      }
    };
    void loadRates();
    return () => controller.abort();
  }, []);

  const formatPrice = (amountInBwp: number) => {
    if (currency === "BWP") return "P" + Math.round(amountInBwp).toLocaleString("en-BW");
    const rate = rates?.[currency];
    if (!rate) {
      if (rateState === "loading") return "Converting…";
      return currency === "ZWG" ? "ZiG · quote on request" : "Rate unavailable";
    }
    const converted = roundIndicativeAmount(amountInBwp * rate);
    const option = currencies.find((item) => item.code === currency) ?? currencies[0];
    return option.symbol + formatNumber(converted, currency);
  };

  const formatRange = (minimumInBwp: number, maximumInBwp: number) => {
    const minimum = formatPrice(minimumInBwp);
    const maximum = formatPrice(maximumInBwp);
    if (minimum === "Converting…" || maximum === "Converting…") return "Converting…";
    if (minimum === "Rate unavailable" || minimum.includes("quote on request")) return "Quote on request";
    return minimum + "–" + maximum;
  };

  const value = useMemo<CurrencyContextValue>(() => ({
    currency, setCurrency, formatPrice, formatRange, rateState, rateDate,
  }), [currency, rates, rateDate, rateState]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used inside CurrencyProvider");
  return context;
}

export function CurrencySelector({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className={"header-currency-control" + (className ? " " + className : "")}>
      <span>CURRENCY</span>
      <select value={currency} onChange={(event) => setCurrency(event.target.value as CurrencyCode)} aria-label="Choose display currency" title="Display prices in another currency">
        {currencies.map((item) => <option key={item.code} value={item.code}>{item.code}</option>)}
      </select>
    </label>
  );
}
