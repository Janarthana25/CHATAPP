const chatBox = document.getElementById("chatBox");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

function sendMessage(){
    let message = input.value.trim();
    if(message === "") return;

    addMessage(message, "user");
    input.value = "";

    setTimeout(()=>{
        botReply(message);
    },1000);
}

function addMessage(text, type){
    let msg = document.createElement("div");
    msg.classList.add("message", type);
    msg.innerText = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(userMsg){
    let reply = "You said: " + userMsg;
    addMessage(reply, "bot");
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        sendMessage();
    }
});