import { useState } from "react";
import "./App.css";
import Card from "./Card";

function App() {
  const [count, setCount] = useState(0);
  let myobj = {
    user: "krishiv",
    age: 4
  }

  let myarr = [1, 2, 3, 4, 5]

  return (
    <>
      <h1 className="text-yellow-600 bg-green-500 mb-10 rounded-full">
        welcome to mahindra airlines
      </h1>
      <div className="grid grid-cols-4 gap-6">
        <Card myname="vipul" surname="sisodiya"/>
        <Card myname="mahesh" />
        <Card myname="suresh" />
        <Card myname="rambha" />
        <Card myname="rajvardhan" />
        <Card myname="yashvardhan" />
        <Card myname="jetho" />
        <Card myname="bhikho" />
      </div>
    </>
  );
}

export default App;
