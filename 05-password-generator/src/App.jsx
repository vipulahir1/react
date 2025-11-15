import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  let [length, setLength] = useState(8);
  let [numberAllow, setnumber] = useState(false);
  let [charAllow, setchar] = useState(false);
  let [password, setpassword] = useState("");
  let[bgchange, setbgchange] = useState("blue")

  let btn = document.getElementById("btn")

  const passref = useRef(null);

  const passwordGenrator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopkrstuvwxyz";

    if (numberAllow) str += "1234567890";
    if (charAllow) str += "!@#$%^&*?";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, numberAllow, charAllow, setpassword]);

  const copypassword = useCallback(() => {
    passref.current?.select();
    window.navigator.clipboard.writeText(password);
    bgChanger()
  }, [password]);

  useEffect(() => {
    passwordGenrator();
  }, [length, numberAllow, charAllow, passwordGenrator]);

  let bgChanger = () => {
    setbgchange("darkblue")

    setTimeout(() => {
      setbgchange("blue")
    }, 100);
  }

  return (
    <>
      <div className="flex justify-center items-center h-150">
        <div className="w-full max-w-md mx-auto shadow-2xl rounded-lg px-2 py-2 m-8 text-orange-500 bg-gray-800 font-mono">
          <h1 className="text-center my-3">PASSWORD GENERATOR</h1>
          <div className="flex shadow rounded-2xl overflow-hidden mb-4">
            <input
              type="text"
              name=""
              id=""
              value={password}
              className="outline-none w-full  py-1 px-3 text-black bg-white"
              placeholder="password"
              readOnly
              ref={passref}
            />

            <button
              className="outline-none text-white px-3 py-0.5 shrink-0 duration-200"
              onClick={copypassword}
              id="btn"
              style={{backgroundColor: bgchange}}
            >
              copy
            </button>
          </div>
          <div className="flex text-sm gap-x-2">
            <div className="flex items-center gap-x-1">
              <input
                type="range"
                min={6}
                max={20}
                value={length}
                className="cursor-pointer "
                onChange={(e) => {
                  setLength(e.target.value);
                }}
              />
              <label>length: {length}</label>
            </div>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={numberAllow}
                id="numberinput"
                onChange={() => {
                  setnumber((prev) => !prev);
                }}
              />
              <label htmlFor="numberinput">Numbers</label>
            </div>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={charAllow}
                id="charinput"
                onChange={() => {
                  setchar((prev) => !prev);
                }}
              />
              <label htmlFor="charinput">Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
