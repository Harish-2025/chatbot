
import { ChatInput } from './components/ChatInput'
import  ChatMessages  from './components/ChatMessages';
import {useState} from 'react'
import './App.css'


      
      
 function App(){
                   const array=useState([{message:"Welcome",sender:"robot",key:"welcome"},
                         ]);
                        const chatMessages=array[0];
                        const setChatMessages=array[1];
              return <div className="app-container">
                   
                    <ChatMessages chatMessages={chatMessages}/>
                     <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages}/> 
                    </div>
                    }

export default App
