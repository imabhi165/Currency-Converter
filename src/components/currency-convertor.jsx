import { useEffect, useState } from "react";
import CurrencyDropdown from "./dropdown";
import { HiArrowsRightLeft } from "react-icons/hi2";

const CurrencyConverter = () => {
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [converting, setConverting] = useState(false);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || ["USD", "EUR", "INR"]
  );
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchCurrencies = async () => {
    try {
      const res = await fetch("https://api.frankfurter.dev/v1/currencies");
      if (!res.ok) throw new Error("Unable to load currency list.");
      const data = await res.json();
      setCurrencies(Object.keys(data).sort());
    } catch (err) {
      console.error("Error Fetching currencies", err);
      setError("Unable to load currency list. Please try again later.");
    }
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);

  const convertCurrency = async () => {
    if (!amount || amount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    setError("");
    setConvertedAmount(null);
    setConverting(true);

    try {
      const res = await fetch(
        `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );

      if (!res.ok) {
        const message = await res.text();
        throw new Error(message || "Conversion request failed.");
      }

      const data = await res.json();
      const converted = data.rates?.[toCurrency];

      if (typeof converted !== "number") {
        throw new Error("Unexpected API response.");
      }

      setConvertedAmount(`${converted.toFixed(2)} ${toCurrency}`);
      setLastUpdated(data.date || new Date().toISOString().slice(0, 10));
    } catch (err) {
      console.error("Error Fetching conversion", err);
      setError("Conversion failed. Please try again.");
    } finally {
      setConverting(false);
    }
  };

  const handleFavorite = (currency) => {
    let updatedFavorites = [...favorites];

    if (updatedFavorites.includes(currency)) {
      updatedFavorites = updatedFavorites.filter((fav) => fav !== currency);
    } else {
      updatedFavorites = [currency, ...updatedFavorites].slice(0, 6);
    }

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    if (convertedAmount) {
      setConvertedAmount(null);
    }
  };

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-100/90 p-6 text-slate-900 shadow-2xl shadow-slate-950/10 backdrop-blur-xl transition duration-500 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-sky-500">Live Currency Converter</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white sm:text-4xl">
            Convert currencies with a single click.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Enter an amount, choose any currencies, and fetch the latest rate from the Frankfurter API.
          </p>
        </div>
        <div className="rounded-3xl bg-slate-950/90 px-4 py-3 text-right text-sm text-slate-200 shadow-inner shadow-slate-900/20 sm:px-5">
          <p className="font-medium">Best for travelers & traders</p>
          <p className="mt-2 text-slate-400">Fast, modern, and beautifully responsive.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-[1fr_auto_1fr] items-end">
        <CurrencyDropdown
          favorites={favorites}
          currencies={currencies}
          title="From"
          currency={fromCurrency}
          setCurrency={setFromCurrency}
          handleFavorite={handleFavorite}
        />

        <button
          type="button"
          onClick={swapCurrencies}
          className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky-600 text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-500"
          aria-label="Swap currencies"
        >
          <HiArrowsRightLeft className="text-xl" />
        </button>

        <CurrencyDropdown
          favorites={favorites}
          currencies={currencies}
          title="To"
          currency={toCurrency}
          setCurrency={setToCurrency}
          handleFavorite={handleFavorite}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Amount</label>
        <div className="flex gap-3">
          <input
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            type="number"
            min="0"
            step="0.01"
            className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-sky-500/40"
            onKeyDown={(e) => {
              if (e.key === "Enter") convertCurrency();
            }}
          />
          <button
            onClick={convertCurrency}
            className={`rounded-3xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition ${converting ? "bg-slate-400" : "bg-sky-600 hover:bg-sky-500"}`}
            disabled={converting}
          >
            {converting ? "Converting..." : "Convert"}
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/70 dark:text-red-200">
          {error}
        </div>
      )}

      <div className="mt-6 rounded-[28px] border border-slate-200 bg-slate-950/95 p-5 text-white shadow-2xl shadow-slate-900/20 dark:border-slate-700 dark:bg-slate-900/95">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-400">Converted value</p>
            <p className="mt-2 text-3xl font-semibold text-white">{convertedAmount ?? "Enter values and convert"}</p>
          </div>
          <div className="text-sm text-slate-400">
            {lastUpdated ? `Rate date: ${lastUpdated}` : "Live exchange rate powered by Frankfurter"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
