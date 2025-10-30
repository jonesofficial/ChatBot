import { useState} from "react";
import {ChatMessages} from "./components/ChatMessages";
import { ChatInput } from "./components/ChatInput";
import "./App.css";


function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "Hello",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hi, How may I help you?",
      sender: "robo",
      id: "id2",
    },
    {
      message: "Today's date?",
      sender: "user",
      id: "id3",
    },
    {
      message: "It's 24th October",
      sender: "robo",
      id: "id4",
    },
    {
      message: "Weather in Coimbatore?",
      sender: "user",
      id: "id5",
    },
    {
      message: "26 deg Celsius",
      sender: "robo",
      id: "id6",
    },
  ]);


  return (
    <div className="flex flex-col justify-start p-10 items-center w-full h-screen">
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
       
      />
      <ChatMessages
        chatMessages={chatMessages}
      />
    </div>
  );
}

export default App;
