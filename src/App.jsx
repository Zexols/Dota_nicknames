import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { generateNickname } from "./data/generator";
import "./App.css";

function App() {
  const [nickname, setNickname] = useState("");
  const handleGenerate = () => {
    setNickname(generateNickname("First") + " " + generateNickname("Second"));
  };
  return (
    <div className="App">
      <button onClick={handleGenerate}>Сгенерировать ник</button>
      <div style={{ marginTop: "1em", fontSize: "1.5em" }}>{nickname}</div>
    </div>
  );
}

export default App;
