import { useState } from "react";

function Task6() {
  const [text, setText] = useState("");

  return (
    <>
      <input type="text" placeholder="Type here..." onChange={(e) => setText(e.target.value)} />
      <h3>You typed: {text}</h3>
    </>
  );
}

export default Task6;
