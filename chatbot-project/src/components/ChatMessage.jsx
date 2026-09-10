import './ChatMessage.css'

export function ChatMessage(props){
    const message = props.message;
    const sender = props.sender
    return (
      <div className={sender === 'user' 
      ? 'chat-message-user' 
      : 'chat-message-robot'}>
        {sender === 'robot' &&  (
          <img src="src/assets/robot.png" className="chat-message-profile"/>
        )}
        <div className="chat-message-text">
          {message}
        </div>
        {sender === 'user' && (
          <img src="src/assets/user.png" className="chat-message-profile"/>
        )}
      </div>
    )
    
}