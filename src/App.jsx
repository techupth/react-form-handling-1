import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMsg, setGreetingMsg] = useState("");

  const handleGreeting = (e) => {
      setGreetingMsg(e.target.value);
  }

  return (
    <div className="App">
      <div className="greeting-container">Greeting Message</div>
      <div className="input-container">
        <label htmlFor="greeting-message">{greetingMsg}</label>
        <input 
          id="greeting-message" 
          type="text" 
          value={greetingMsg}
          onChange={handleGreeting}/>
      </div>

      <div className="buttons">
        <button onClick={() => alert(`Current message: ${greetingMsg}`)}>Update text</button>
      </div>
    </div>
  );
}

export default App;
