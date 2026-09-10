import {useState} from 'react'
import {Chatbot} from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({setChatMessages, chatMessages}){
        const [inputText, setInputText] = useState('');
        const [isLoading, setIsLoading] = useState(false);

      function saveInputText(event){
        setInputText(event.target.value);
      }

      async function sendMessage(){
      
        if (isLoading || inputText === '') {
          return;
        }

        const newChatMessages = [
          ...chatMessages,{
              message: inputText,
              sender: 'user',
              id: crypto.randomUUID()
          }
        ]
        
        setChatMessages(newChatMessages);
        setInputText('');
        setIsLoading(true);

        const response = await Chatbot.getResponseAsync(inputText);

        setChatMessages([
          ...newChatMessages,{
              message: response,
              sender: 'robot',
              id: crypto.randomUUID()
          }
        ]);

        setIsLoading(false);
      }

  return(
    <div className="chat-input-container">
      <input 
        placeholder="Send message to Chatbot" 
        size="35"
        className="chat-input" 
        onChange={saveInputText}
        value={inputText}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            sendMessage();
          }
          if (event.key === 'Escape') {
            setInputText('');
          }
        }}
      />
      <button 
      onClick={sendMessage}
      className="send-button">
      Send</button>
      {isLoading && <img src="src/assets/loading-spinner.gif" style={{height: '40px', margin: '0px'}}/>}
    </div>
  )
} 