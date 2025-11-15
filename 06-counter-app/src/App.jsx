import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <div className="w-full h-150 flex justify-center items-center text-3xl">
      <div className=" border-2 border-blue-950 py-10 px-10 rounded-lg">
      <h1 className="mb-10">this is count: {count} </h1>
      <div className="flex gap-5">
        <button onClick={() => setCount(count - 1)} className="py-5 px-5 bg-blue-400 rounded-3xl">decrease {count}</button>
        <button onClick={() => setCount(count + 1)} className="py-5 px-5 bg-blue-400 rounded-3xl">increase {count}</button>
        <button onClick={() => setCount(0)} className="py5 px-5 bg-blue-400 rounded-3xl">reset</button>
      </div>
      </div>
      </div>
    </>
  );
}

export default App;
