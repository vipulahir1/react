import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [color, changer] = useState("gray");

  return (
      <div className="duration-1000 w-full h-screen " style={{ backgroundColor: color }}>
        <div className="flex flex-wrap fixed justify-center bottom-14 inset-x-0 px-2 rounded-full">
          <div className="flex flex-wrap justify-center gap-3 px-3 py-2 shadow-2xl bg-white rounded-full font-mono">
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "red"}} onClick={() => changer("red")}>red</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "green"}}
            onClick={() => changer("green")}>green</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "yellow"}}
            onClick={() => changer("yellow")}>yellow</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "orange"}}
            onClick={() => changer("orange")}>orange</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "purple"}}
            onClick={() => changer("purple")}>purple</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "blue"}} onClick={() => changer("blue")}>blue</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "pink"}} onClick={() => changer("pink")}>pink</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "violet"}} onClick={() => changer("violet")}>violet</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "cyan"}} onClick={() => changer("cyan")}>cyan</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "wheat"}} onClick={() => changer("wheat")}>wheat</button>
            <button className="outline-none px-5 py-2 rounded-full shadow-2xl text-white" style={{backgroundColor: "brown"}} onClick={() => changer("brown")}>brown</button>
          </div>
        </div>
      </div>
  );
}

export default App;
