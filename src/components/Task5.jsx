import { useState } from "react";

function Task5() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Text
      </button>
      {show && <p>This is toggle text</p>}
    </>
  );
}

export default Task5;
