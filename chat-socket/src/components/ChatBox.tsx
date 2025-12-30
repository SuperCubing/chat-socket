import { useState } from 'react'
import "./ChatBox.css"
import type { Message } from '../App';



interface ChatBoxProp {
    chatHistory: Message[];
}

function ChatBox({ chatHistory }: ChatBoxProp) {

    return(
        <div className='areaGiven'>
            {chatHistory.map((fullMsg, i) => {
                return(
                    <span className='text' key={i}>{fullMsg.user}: {fullMsg.message}</span>
                )
            })}
        </div>
    )

}

export default ChatBox;