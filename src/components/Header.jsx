import { Bot, Moon, Sparkles, Sun } from "lucide-react";
import React from "react";

const Header = ({ toggleDarkMode, darkMode }) => {
  return (
    <header
      className={`backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white border-b border-gray-700/50"
          : "bg-white/70 text-gray-900 border-b border-gray-200/50"
      } shadow-lg`}
    >
      <div className="flex items-center justify-between max-w-6xl mx-auto px-6 py-4">
        {/* Left Side - Logo + Title */}
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 rounded-2xl shadow-md">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Talkie</h1>
        </div>

        {/* Right Side - Badge + Toggle */}
        <div className="flex items-center space-x-5">
          <div
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              darkMode
                ? "bg-indigo-900/60 text-indigo-300"
                : "bg-indigo-100 text-indigo-700"
            }`}
          >
            <Sparkles
              className={`${
                darkMode ? "text-indigo-400" : "text-indigo-600"
              } h-4 w-4`}
            />
            <span>AI Powered</span>
          </div>

          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
              darkMode
                ? "bg-indigo-700 text-yellow-300 hover:bg-indigo-600"
                : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
            }`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
