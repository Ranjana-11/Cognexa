import "./App.css";
import Sidebar from "./Sidebar";
import ChatWindow from "./ChatWindow";
import { MyContext } from "./MyContext";
import { useState, useEffect } from "react";
import { v1 as uuidv1 } from "uuid";

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setcurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); //jitne bhi chat reply hue ek single thread me
  const [newChat, setNewChat] = useState(true); //true means jab bhi app open ho phlle yhi page open ho
  const [allThreads, setAllThreads] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const ProviderValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setcurrThreadId,
    newChat,
    setNewChat,
    prevChats,
    setPrevChats,
    allThreads,
    setAllThreads,
    theme,
    setTheme,
  };
  return (
    <MyContext.Provider value={ProviderValues}>
      <div className={`app ${theme}`}>
        <Sidebar></Sidebar>
        <ChatWindow></ChatWindow>
      </div>
    </MyContext.Provider>
  );
}

export default App;
