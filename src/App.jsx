import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");
  const [newGreeting, setNewGreeting] = useState("");

  const handleInputChange = (e) => {
    setNewGreeting(e.target.value);
  };

  const updateGreeting = () => {
    setGreetingMessage(newGreeting);
    setNewGreeting("");
  };

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input 
          id="greeting-message" 
          type="text" 
          value={newGreeting}
          onChange={handleInputChange}
        />
      </div>

      <div className="buttons">
        <button onClick={updateGreeting}>Update text</button>
      </div>
    </div>
  );
}

export default App;
