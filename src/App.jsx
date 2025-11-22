import { useState } from 'react'
import './index.css';
import InputBox from "./components/InputBox";
import useCurrencyInfo from './hooks/useCurrencyInfo';

function App() {

  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options =
    Object.keys(currencyInfo ?? {}).length > 0
      ? Object.keys(currencyInfo)
      : ["usd", "inr", "eur"];


  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }
  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="w-screen h-screen flex justify-center items-center bg-cover bg-no-repeat bg-center"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/34712789/pexels-photo-34712789.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <div className="w-full" >
        <div className="w-full max-w-md mx-auto border border-gray-200 shadow-lg rounded-lg p-5 backdrop-blur-sm bg-white/80">
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              convert()
            }}
          >
            {/* FROM BOX */}
            <div className="w-full mb-1 flex flex-col space-y-2">
              <label className="text-gray-600 text-sm font-medium">From</label>
              <InputBox
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={setAmount}
              />

            </div>

            {/* SWAP BUTTON */}
            <div className="relative w-full
       h-0.5 my-3 flex justify-center">
              <button
                type="button"
                className="bg-blue-500 text-white flex justify-center items-center font-bold px-6 py-4 rounded-md shadow transition-all hover:bg-blue-600"
                onClick={swap}
              >
                swap
              </button>

            </div>


            {/* TO BOX */}
            <div className="flex flex-col space-y-2">
              <label className="text-gray-600 text-sm font-medium">To</label>
              <InputBox
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={setTo}
                selectCurrency={to}
                amountDisable

              />
            </div>

            {/* CONVERT BUTTON */}
            <button
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
              type="submit">
              {` Convert ${from.toUpperCase()} to ${to.toUpperCase()}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default App;
