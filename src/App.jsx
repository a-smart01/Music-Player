import "./App.css";
import Display from "./components/Display";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <div className="homepage">
        <NavBar />
        <Display />
      </div>
    </>
  );
}

export default App;
