import {useRef, useEffect} from 'react';
import { ChatMessage } from './ChatMessage.jsx';
import '../App.css';

export function ChatMessages({chatMessages}) {

    const chatMessagesRef = useRef(null);


    useEffect(() => {
        if (chatMessagesRef.current) {
            chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
        }
    }, [chatMessages]);

    return(
        <div className="overflow-y-auto w-full max-w-[650px] max-h-[85vh] hide-scrollbar"
            ref={chatMessagesRef}>
            {chatMessages.map((chatMessage) => {
                return (
                    <ChatMessage
                        message = {chatMessage.message}
                        sender ={chatMessage.sender}
                        key ={chatMessage.id}
                    />
                )
            })}
        </div>
    )
}