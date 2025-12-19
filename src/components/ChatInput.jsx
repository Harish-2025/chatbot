 import {useState} from 'react'
 import { Chatbot } from 'supersimpledev';
 import './ChatInput.css';
 
export function ChatInput({chatMessages,setChatMessages}){
          const [newText,setNewText]=useState("");
          function setNewMessage(event){
            setNewText(event.target.value);
          }
          function sendMessage(){  
            
            const totalMessage=[...chatMessages,{message:newText,sender:"user",key:crypto.randomUUID}]
        setChatMessages(totalMessage)
              const response=Chatbot.getResponse(newText);
          setChatMessages([...totalMessage,{message:response,sender:"robot",key:crypto.randomUUID}])
        setNewText("");
          }
        return (<div className="input-container">
                <input onChange={setNewMessage}     className="input-box" placeholder="send a message to chatbot"value={newText}/>
                <button onClick={sendMessage}  className="send-button">send</button>
               </div>);
      }
