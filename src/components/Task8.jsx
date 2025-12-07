import { useState } from "react";

function Task8() {
  const [fruits, setFruits] = useState(["Apple", "Mango"]);
  const [input, setInput] = useState("");

  return (
    <>
      <h2>Add Fruit</h2>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add fruit" />
      <button
        onClick={() => {
          if (input.trim() !== "") {
            setFruits([...fruits, input]);
            setInput("");
          }
        }}
      >
        Add
      </button>

      <ul>
        {fruits.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </>
  );
}

export default Task8;
