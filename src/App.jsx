import React, { useState } from "react";
import Header from "./components/Header";
import ChatMessage from "./components/ChatMessage";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);


  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <ChatMessage darkMode={darkMode} />
      </div>
    </div>
  );
};

export default App;
