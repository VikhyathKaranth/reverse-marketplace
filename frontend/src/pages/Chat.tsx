
import { useState } from "react";

function Chat() {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (!message.trim()) return;

    console.log("Message:", message);

    setMessage("");

    // Later integrate Socket.IO
  };

  return (
    <div>
      <h1>Chat</h1>

      <div className="chat-messages">
        <p>User: Hi, I am interested in your listing.</p>
        <p>You: Sure! What would you like to exchange?</p>
      </div>

      <input
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleSend}>Send</button>

    </div>
  );
}

export default Chat;
