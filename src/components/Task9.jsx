import { useState } from "react";

function Task9() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  return (
    <>
      <h2>Login</h2>
      <input type="text" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br />
      <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />
      <br />
      <button
        onClick={() => {
          if (email.trim() === "" || pass.trim() === "") {
            setError("All fields required");
          } else {
            setError("");
            alert("Login Successful");
          }
        }}
      >
        Login
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
}

export default Task9;
