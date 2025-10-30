import  RoboProfile from '../assets/robo.png'
import  UserProfile from '../assets/user.png'
import '../App.css'

export function ChatMessage({sender, message}) {
    return (
        <div className={"flex flex-col w-full p-2"}>
            <div className={sender === 'user' ? 'chat-msg-user' : 'chat-msg-robo'}>
                {sender === 'robo' && (
                    <img src={RoboProfile} width='50px' alt="senderprofilepic"/>
                )}

                {message}

                {sender === 'user' && (
                    <img src={UserProfile} width='50px' alt="senderprofilepic"/>
                )}
            </div>
        </div>
    )
}