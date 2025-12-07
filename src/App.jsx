import Task1 from "./components/Task1";
import Task2_Header from "./components/Task2_Header";
import Task2_Footer from "./components/Task2_Footer";
import Task3 from "./components/Task3";
import Task4 from "./components/Task4";
import Task5 from "./components/Task5";
import Task6 from "./components/Task6";
import Task7 from "./components/Task7";
import Task8 from "./components/Task8";
import Task9 from "./components/Task9";

function App() {

  const wrapperStyle = {
    background: "#f5eee6",
    minHeight: "100vh",
    padding: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  };

  const containerStyle = {
    width: "800px",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "22px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    fontFamily: "'Inter', sans-serif",
    lineHeight: "1.7",
  };

  const headingStyle = {
    textAlign: "center",
    fontSize: "30px",
    marginBottom: "25px",
    color: "#5a4d41",
    fontWeight: "600",
  };

  const hrStyle = {
    height: "1px",
    backgroundColor: "#e2d8cc",
    border: "none",
    margin: "30px 0",
  };

  return (
    <div style={wrapperStyle}>
      <div style={containerStyle}>
        <h1 style={headingStyle}>React Beginner Tasks</h1>

        <Task1 />
        <div style={hrStyle}></div>

        <Task2_Header />
        <Task2_Footer />
        <div style={hrStyle}></div>

        <Task3 name="Maam Afsah." />
        <div style={hrStyle}></div>

        <Task4 />
        <div style={hrStyle}></div>

        <Task5 />
        <div style={hrStyle}></div>

        <Task6 />
        <div style={hrStyle}></div>

        <Task7 />
        <div style={hrStyle}></div>

        <Task8 />
        <div style={hrStyle}></div>

        <Task9 />
      </div>
    </div>
  );
}

export default App;
