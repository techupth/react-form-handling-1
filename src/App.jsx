import { useState } from "react"
import "./App.css";

function App() {
  // 1. State สำหรับแสดงผลที่กล่องสีฟ้า
const [ greeting, setGreeting ] = useState("Greeting Message");
// 2. State สำหรับ "จำ" สิ่งที่ผู้ใช้กำลังพิมพ์อยู่ใน Input
const [ userInput, setUserInput ] = useState("");
// 3. ฟังก์ชันอัปเดตค่าที่กล่องสีฟ้า เมื่อกดปุ่ม
const handleUpdate = () => {
  setGreeting(userInput)
}

  return (
    <div className="App">
      {/* แสดงค่าจาก State greeting */}
      <div className="greeting-container">{greeting}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        {/* 4. ผูก Input เข้ากับ State userInput */}
        <input id="greeting-message" type="text"
        value ={userInput}
        onChange ={(event) => 
          setUserInput(event.target.value)
        } 
      />
      </div>

      <div className="buttons">
        {/* 5. เมื่อคลิก ให้เรียกฟังก์ชัน handleUpdate */}
        <button onClick= {handleUpdate}>Update text</button>
      </div>
    </div>
  );
}

export default App;
