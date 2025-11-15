import { useState, useEffect, useCallback, useRef } from "react";
import Background from "./assets/Background.webp";
function App() {
  const [currencytype, setcurrencytype] = useState({});
  const [currencyInputValue, setCurrencyInputValue] = useState(1);
  const [from, setfrom] = useState("INR");
  const [to, setto] = useState("USD");
  let result = useRef(0);
  let fromref = useRef(0);
  let toref = useRef(0);

  useEffect(() => {
    let api = fetch(`https://open.er-api.com/v6/latest/${from}`)
      .then((response) => response.json())
      .then((data) => {
        setcurrencytype(data.rates);
      })
      .catch((error) => {});
  }, [to]);

  const forResult = () => {
    result.current.value =
      fromref.current.value * toref.current.value + " " + to;
  };

  const swap = () => {
    const temp = from;
    setfrom(to);
    setto(temp);
    result.current.value = "";
  };

  return (
    <>
      <div>
        <div
          style={{ backgroundImage: `url(${Background})` }}
          className="h-screen w-full bg-cover bg-center flex justify-center items-center"
        >
          <div className="px-5 py-5 rounded-lg backdrop-blur-xs bg-white/35 relative border border-white">
            <div className="flex bg-white px-3 py-3.5 rounded-md gap-20">
              <div className="">
                <h1 className="text-gray-500">From</h1>
                <input
                  type="number"
                  name=""
                  id=""
                  className="mt-2 border-2 outline-none border-gray-700 rounded-md"
                  ref={fromref}
                  value={currencyInputValue}
                  onChange={(e) => setCurrencyInputValue(e.target.value)}
                />
              </div>
              <div className="text-right">
                <h1 className="text-gray-500">currency type</h1>
                <select
                  id="country"
                  name="country"
                  className=" bg-gray-200 rounded-sm w-15 mt-2 backdrop-blur-xs "
                  value={from}
                  onChange={(e) => setfrom(e.target.value)}
                >
                  {Object.keys(currencytype).map((e, i) => {
                    return (
                      <option className="bg-white/30" key={i}>
                        {e}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            <div className="text-center">
              <button
                className="bg-blue-800 text-white px-2 py-0.5 rounded-sm border-white border-2 absolute top-24.5 left-46"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="bg-white px-3 py-3.5 rounded-md mt-3 flex gap-20">
              <div className="text-left">
                <h1 className="text-gray-500">To</h1>
                <input
                  type="text"
                  name=""
                  id=""
                  className="mt-2 border-2 outline-none rounded-md border-gray-700"
                  value={currencytype[to]}
                  ref={toref}
                  readOnly
                />
              </div>
              <div className="text-right">
                <h1 className="text-gray-500">currency type</h1>
                <select
                  id="country"
                  name="country"
                  className="bg-gray-200 rounded-sm w-15 mt-2"
                  value={to}
                  onChange={(e) => setto(e.target.value)}
                >
                  {Object.keys(currencytype).map((e, i) => {
                    return (
                      <option className="bg-white/30" key={i}>
                        {e}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            <div className="w-full">
              <input
                placeholder="converted value"
                className="w-full mt-5 rounded-md h-10 text-xl outline-none bg-white"
                readOnly
                value={result.current.value}
                ref={result}
              />
            </div>
            <div className="text-center mt-4">
              <button
                className="bg-blue-800 text-white w-full py-2 rounded-md"
                onClick={forResult}
              >
                convert {from} to {to}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
