import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { FadeLoader } from "react-spinners";

function ChatWindow() {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    prevChats,
    setPrevChats,
    setNewChat,
    theme,
    setTheme,
  } = useContext(MyContext);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false); //by default false
  const [listening, setListening] = useState(false);

  const getReply = async () => {
    if (!prompt.trim()) {
      alert("Please enter a message");
      return;
    }
    setLoading(true);
    setNewChat(false);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: prompt,
        threadId: currThreadId,
      }),
    };
    try {
      const response = await fetch("http://localhost:8080/api/chat", options);
      console.log(response.status);
      const res = await response.json();
      console.log(res);
      setReply(res.reply);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  // append new chat to prev chats
  useEffect(() => {
    if (prompt && reply) {
      setPrevChats((prevChats) => [
        ...prevChats,
        { role: "user", content: prompt },
        { role: "assistant", content: reply },
      ]);
    }
    setPrompt("");
  }, [reply]);

  const startListening = () => {
    const speechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!speechRecognition) {
      window.alert("Speech Recognition is not supported in your browser");
      return;
    }

    const recognition = new speechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    setListening(true);

    recognition.start();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      setPrompt(transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = (event) => {
      console.log(event.error);

      if (event.error === "no-speech") {
        alert("Say something");
      }

      setListening(false);
    };
  };
  const handleProfileClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="chatwindow">
      <div className="navbar">
        <span>
          Cognexa <i className="fa-solid fa-angle-down"></i>
        </span>
        <i
          class="fa-solid fa-circle-half-stroke theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        ></i>
        <div className="userIconDiv" onClick={handleProfileClick}>
          <span className="userIcon">
            <i class="fa-regular fa-user"></i>
          </span>
        </div>
      </div>

      {isOpen && (
        <div className="dropDown">
          <div className="dropDownItem">
            <i class="fa-solid fa-gear"></i>Settings
          </div>
          <div className="dropDownItem">
            <i class="fa-solid fa-cloud-arrow-up"></i> Upgrade Plan
          </div>
          <div className="dropDownItem">
            {" "}
            <i class="fa-solid fa-right-from-bracket"></i>Log Out
          </div>
        </div>
      )}

      <Chat></Chat>

      <FadeLoader color="#fff" loading={loading}></FadeLoader>

      <div className="chatInput">
        <div className="inputBox">
          <input
            placeholder="Ask anything"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? getReply() : "")}
          ></input>
          <div id="submit" onClick={getReply}>
            <i
              className={`fa-solid fa-microphone microphone ${
                listening ? "activeMic" : ""
              }`}
              onClick={startListening}
            ></i>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>
        <p className="info">
          Cognexa can make mistakes. Check important info. See cookie
          Preferences
        </p>
      </div>
    </div>
  );
}
export default ChatWindow;
