import React, { useState } from "react";

const InterviewPage = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! :) I am your AI interviewer. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);

    const userMessage = input;
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: `You said: "${userMessage}". Let's continue!` }
      ]);
    }, 700);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-gray-700">Interview Started 🎤</h1>
      <p className="text-gray-600 mt-2">Your interview session is now live.</p>
      <div className="w-full max-w-lg bg-white shadow-md rounded-xl mt-6 flex flex-col h-[70vh]">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg max-w-[80%] ${msg.sender === "user"
                ? "ml-auto bg-blue-500 text-white"
                : "mr-auto bg-gray-200 text-gray-700"
                }`}
            >
              {msg.text}
            </div>
          ))}
        </div>
        <div className="p-3 border-t bg-gray-50 flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-300"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewPage;

