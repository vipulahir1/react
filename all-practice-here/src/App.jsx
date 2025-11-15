import { useState, useEffect, useRef, useMemo,useCallback } from "react";

function App() {
  const [count, setcount] = useState(0);

  let increase = useCallback(() => {
    console.log("welcome to mahindra airlines")
  }, [])

  console.log(count)

  return (
    <>
      <div className="w-full h-150 flex justify-center items-center ">
        <div>
          <h1 className="text-4xl text-blue-950">
            do practice and clear all doubt here!!
          </h1>
          <div className="text-4xl text-center">
            <h1></h1>
            <button onClick={increase}>count+</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
