
import { ChatMessage } from './ChatMessage';
import { useEffect,useRef } from 'react'
import './ChatMessages.css'
 function ChatMessages({chatMessages}){
         const messagecontainerRef =useRef(null);
                        useEffect(()=>{
                              const elm=messagecontainerRef.current;
                              if(elm){
                                elm.scrollTop=elm.scrollHeight;
                              }
                        },[chatMessages])
                        return <div className="chat-message-container" ref={messagecontainerRef}>
                        { 

                          chatMessages.map((chatmessage)=>{
                                return (<ChatMessage 
                                      message={chatmessage.message}
                                      sender={chatmessage.sender}
                                      key={chatmessage.key}
                                      />);
                                })}</div> 
                          } 
                          export default ChatMessages;