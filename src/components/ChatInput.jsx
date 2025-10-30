import { useState } from "react";
import { Chatbot } from "supersimpledev";
import '../App.css'

export function ChatInput({chatMessages, setChatMessages}) {

    const [isLoading, setIsLoading] = useState(false);
    const [inputText, setInputText] = useState("");    //These are variables used in state, inputText has the value and
        // the set is used to update it
    function saveInputText(event){
        setInputText(event.target.value);
    }

    async function sendMessage(){

        if(isLoading || inputText === ""){
            return;
        }

        setIsLoading(true);

        const newChatMessages = [
            ...chatMessages,
        {
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID(),
        },
        {
            message: 'Loadingg....',
            sender: 'robo',
            id: 'loading',
        }
    ]
        setChatMessages(newChatMessages);

        const response = await Chatbot.getResponseAsync(inputText);

        setChatMessages([
            ...newChatMessages.filter((msg)=> msg.id !== "loading"),
            {
                message: response,
                sender: 'robo',
                id: crypto.randomUUID(),
            }
        ]);

        setInputText("");
        setIsLoading(false);
    }

    function keyPress(event){
        const key = event.key;
        if (key === 'Escape') {
            setInputText("");
        }else if(key === 'Enter') {
            sendMessage();
        }
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 p-2 bg-white border-t border-blue-400 flex justify-center z-10 ">
            <div className="flex flex-row w-full max-w-[600px] gap-2">
                <input
                    type="text"
                    size="60"
                    onChange={saveInputText}
                    value={inputText}
                    onKeyDown={keyPress}
                    className="border-2 p-2 rounded-md w-full border-blue-600"
                    placeholder="Send message to chat with ChatBot"
                />
                <button
                    onClick={sendMessage}
                    className="p-3 bg-blue-400 rounded-xl border-blue-800 ho"
                >Send</button>
            </div>
        </div>
    )
}    
