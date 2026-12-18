const { useState, useMemo } = React;

const rates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7,
};

const currencies = Object.keys(rates);

export function CurrencyConverter() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');

  // Recalculates only when the amount or the "from" currency changes.
  // Changing "toCurrency" does NOT re-run this.
  const convertedAmounts = useMemo(() => {
    const value = parseFloat(amount) || 0;
    const inUSD = value / rates[fromCurrency];

    const result = {};
    for (const code of currencies) {
      result[code] = inUSD * rates[code];
    }
    return result;
  }, [amount, fromCurrency]);

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
      />

      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
      >
        {currencies.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>

      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        {currencies.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>

      <p>
        {convertedAmounts[toCurrency].toFixed(2)} {toCurrency}
      </p>
    </div>
  );
}
;
