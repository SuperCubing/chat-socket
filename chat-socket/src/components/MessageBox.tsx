import { useEffect, useState } from "react";
import "./MessageBox.css"
import type { Message } from "../App";
import type { Socket } from "socket.io-client";

interface MessageBoxProps {
    setChatHistory: ((arg: ((prev: Message[]) => Message[]) | Message[]) => void);
    username: string;
    socket: Socket;
    room: string;
}

function MessageBox({ setChatHistory, username, socket, room }: MessageBoxProps) {

    const [textInput, setTextInput] = useState<string>("");

    function sendMessage() {
        setChatHistory(prev => {
            return [
                ...prev,
                { user: username, message: textInput }
            ];
        })
        
        socket.emit('send_message', {room: room, message: textInput, user: username});

        setTextInput("");
    }

    function recieveMessage(data: any) {
        console.log(data);

        if (username != data['user']) {
            setChatHistory(prev => {
                return [
                    ...prev,
                    { user: data['user'], message: data['message'] }
                ];
            })
        } 
    }

    useEffect(() => {
        socket.on('recieve_message', recieveMessage);

        return() => {
            socket.off('recieve_message', recieveMessage);
        }
    })

    return(
        <div>
            <input type="text" value={textInput} onChange={(e) => setTextInput(e.target.value)}></input>
            <button onClick={() => {
                sendMessage()}}>Send</button>
        </div>
    )
}

export default MessageBox;