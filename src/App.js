import { useEffect, useState } from "react";

export default function App() {
  const [currency, setcurrency] = useState("USD");
  const [convert, setconvert] = useState("USD");
  const [amount, setamount] = useState("");
  return (
    <>
      <div className="form">
        <Search amount={amount} setamount={setamount} />
        <Currency currency={currency} setcurrency={setcurrency} />
        <Convert convert={convert} setconvert={setconvert} />
      </div>

      <Display currency={currency} convert={convert} amount={amount} />
    </>
  );
}
function Search({ amount, setamount }) {
  return (
    <input
      type="text"
      value={amount}
      onChange={(e) => setamount(e.target.value)}
    ></input>
  );
}
function Currency({ currency, setcurrency }) {
  return (
    <select value={currency} onChange={(e) => setcurrency(e.target.value)}>
      <option value="USD">USD</option>
      <option value="EUR">EUR</option>
      <option value="CAD">CAD</option>
      <option value="INR">INR</option>
    </select>
  );
}
function Convert({ convert, setconvert }) {
  return (
    <select value={convert} onChange={(e) => setconvert(e.target.value)}>
      <option value="USD">USD</option>
      <option value="EUR">EUR</option>
      <option value="CAD">CAD</option>
      <option value="INR">INR</option>
    </select>
  );
}
function Display({ currency, convert, amount }) {
  const [answer, setanswer] = useState("");
  useEffect(
    function () {
      async function fetchData() {
        const res = await fetch(
          `https://v6.exchangerate-api.com/v6/2dc5fd21c68226145e9f0463/latest/${currency}`
        );
        const data = await res.json();
        const value = data.conversion_rates[convert];
        setanswer(value);
        console.log(value);
      }
      fetchData();
    },
    [currency, convert]
  );
  return <p className="answer">{amount * answer}</p>;
}
