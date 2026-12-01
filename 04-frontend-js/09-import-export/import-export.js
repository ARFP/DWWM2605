import { Message } from './Message.js';

const message = document.getElementById('message');
const newMessage = new Message();
newMessage.message = "Titi";
message.textContent = newMessage.message;
console.log(newMessage);