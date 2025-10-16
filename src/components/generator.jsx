import { react, useState } from "react";
import { generateNickname } from "../Data/generator";
const ButtonStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  cursor: "pointer",
  backgroundColor: "#4CAF50",
  justifyContent: "center",
  color: "white",
  border: "none",
  borderRadius: "5px",
  marginTop: "20em",
};
const NickStyle = {
  marginTop: "1em",
  fontSize: "1.5em",
  fontWeight: "bold",
};
export default function Generator() {
  const [nickname, setNickname] = useState("");
  const handleGenerate = () => {
    setNickname(generateNickname("First") + " " + generateNickname("Second"));
  };
  return (
    <div className="App">
      <button onClick={handleGenerate} style={ButtonStyle}>
        Сгенерировать ник
      </button>
      <div className="Nick" style={ NickStyle }>{nickname}</div>
    </div>
  );
}
