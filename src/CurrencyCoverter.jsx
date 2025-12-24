import React, { useEffect, useState } from "react";

export default function CurrencyConverter() {
  const [currencies, setCurrencies] = useState([]);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  // Fetch currency list
  useEffect(() => {
    fetch("https://api.frankfurter.app/currencies")
      .then((res) => res.json())
      .then((data) => setCurrencies(Object.keys(data)))
      .catch((err) => console.error(err));
  }, []);

  // Convert currency
  const convertCurrency = () => {
    if (!amount || !from || !to) {
      setResult(null);
      return;
    }

    fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (from === to) {
          setResult(amount);
        } else if (data.rates && data.rates[to] !== undefined) {
          setResult(data.rates[to]);
        } else {
          setResult(null);
        }
      })
      .catch((err) => {
        console.error("Conversion error:", err);
        setResult(null);
      });
  };

  // Swap currencies
  const swapCurrencies = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
    setTimeout(convertCurrency, 0);
  };

  return (
    <div className="app">
      <div className="card">
        <header className="header">
          <div className="logo">
            <span className="logo-circle">C</span>
            <span>Currency Converter</span>
          </div>
          <div className="avatar">🙂</div>
        </header>

        <div className="currency-block">
          <div className="currency-row">
            <div className="currency-info">
              <img
                src={`https://flagcdn.com/w40/${from
                  .slice(0, 2)
                  .toLowerCase()}.png`}
                alt={from}
              />
              <span>{from}</span>
            </div>

            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          <div className="swap" onClick={swapCurrencies}>
            ⇅
          </div>

          <div className="currency-row">
            <div className="currency-info">
              <img
                src={`https://flagcdn.com/w40/${to
                  .slice(0, 2)
                  .toLowerCase()}.png`}
                alt={to}
              />
              <span>{to}</span>
            </div>

            <div className="result">
              {result !== null ? result.toFixed(2) : "—"}
            </div>
          </div>
        </div>

        <button className="convert-btn" onClick={convertCurrency}>
          Convert
        </button>

        <div className="selectors">
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
