import myprofilepic from '../assets/pic.png'
import robotpic from '../assets/images.jpg'
import './ChatMessage.css'
export function ChatMessage(props){
         const {sender,message}=props;
        //  if(sender==="robot"){
        //   return (<div>
        //     <img src="kru.png" alt="loading" width="40px"/>
        //     {message}
        //   </div>);
        //  }
        // return (
        //   <div>
        //   {message}
        //   <img src="mypic2.jpg" alt="loading" width="40px" />
        //   </div>
        // );
        //this is the short code fro above snippet
        // here if sennder ==robot the img will execute
        return (<div className={sender==="user"?"chat-message-user":"chat-message-robot"}>
          {sender=="robot" && <img  src={robotpic} width="42px" height="42px" className="profile-img"  alt="loading"/> }
          <div className="chat-message-text">{message}</div>
          {sender=="user" && <img src={myprofilepic}  width="42px" height="42px" className="profile-img" alt="loading"/>} 
      </div>);
      }  