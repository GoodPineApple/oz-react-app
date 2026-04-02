import "./App.css";
import Greeting from "./Greeting";

function App() {
  return (
    <div name="input-area">
      <Greeting username="Sara" age={20} />
      <Greeting username="Cahal" age={21} />
      <Greeting username="Edite" age={22} />
    </div>
  );
}

export default App;
