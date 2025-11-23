import { useState } from "react";
import axios from "axios";

function App() {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    setChat(prev => [...prev, userMsg]);

    try {
      const response = await axios.post("http://localhost:5050/chat", {
        message: input,
      });

      const botMsg = { from: "bot", text: response.data.reply };
      setChat(prev => [...prev, botMsg]);

    } catch (error) {
      const botMsg = { from: "bot", text: "Error talking to AI." };
      setChat(prev => [...prev, botMsg]);
    }

    setInput("");
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <h2>Open-Source Chatbot</h2>

      <div style={{
        border: "1px solid #ccc",
        height: 350,
        padding: 10,
        overflowY: "scroll",
        marginBottom: 20
      }}>
        {chat.map((msg, i) => (
          <p key={i}><b>{msg.from}:</b> {msg.text}</p>
        ))}
      </div>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && sendMessage()}
        style={{ padding: 10, width: "75%" }}
        placeholder="Type a message..."
      />

      <button
        onClick={sendMessage}
        style={{ padding: 10, marginLeft: 10 }}
      >
        Send
      </button>
    </div>
  );
}

export default App;
