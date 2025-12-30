import { useState, useEffect } from 'react'
import './App.css'
import ChatBox from './components/ChatBox'
import MessageBox from './components/MessageBox';
import { io } from 'socket.io-client';

export interface Message {
    user: string;
    message: string;
}

const socket = io("https://unproctored-nabobically-tomas.ngrok-free.dev", { transports: ["websocket"] });

function App() {
  // const [count, setCount] = useState(0)
  const [username, setUser] = useState<string>('anonymous');
  const [usernameTextInput, setUsernameTextInput] = useState<string>('');
  const [room, setRoom] = useState<string>('');
  const [roomTextInput, setRoomTextInput] = useState<string>('');

  const [chatHistory, setChatHistory] = useState<Message[]>([]);

  const [isConnected, setIsConnected] = useState(false);

  function onConnect() {
    setIsConnected(true);
  }

  function onDisconnect() {
    setIsConnected(false);
  }

  function onJoin() {
    setUser(usernameTextInput);
    setRoom(roomTextInput);
    socket.emit('join', {room: roomTextInput, username: usernameTextInput})
  }

  useEffect(() => {
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, []);

  return (
    <div className='screenContainer'>
      <div className='settingsContainer'>
        <span>Set username:</span>
        <input type='text' value={usernameTextInput} onChange={(e) => setUsernameTextInput(e.target.value)} />
        <span>Set Room:</span>
        <input type='text' value={roomTextInput} onChange={(e) => setRoomTextInput(e.target.value)} />
        <button onClick={onJoin}>Join</button>
      </div>
      <div className='appContainer'>
        <ChatBox chatHistory={chatHistory}></ChatBox>
        <MessageBox setChatHistory={setChatHistory} username={username} socket={socket} room={room}></MessageBox>
      </div>
      <div className="connected">Connection Status: {isConnected.toString()}</div>
    </div>

  )
}

export default App
