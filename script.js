function startApp() {
  document.getElementById("landing").classList.add("hidden");
  document.getElementById("chatApp").classList.remove("hidden");
}

function goBack() {
  document.getElementById("chatApp").classList.add("hidden");
  document.getElementById("landing").classList.remove("hidden");
}

function sendMessage() {
  const input = document.getElementById("messageInput");
  const messages = document.getElementById("messages");

  if (input.value.trim() === "") return;

  const userMsg = document.createElement("div");
  userMsg.className = "bg-cyan-600 p-3 rounded-xl text-white w-fit max-w-xs";
  userMsg.innerText = input.value;

  messages.appendChild(userMsg);

  // رد وهمي
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "bg-slate-800 p-3 rounded-xl w-fit max-w-xs";
    botMsg.innerText = "تم استلام رسالتك: " + input.value;
    messages.appendChild(botMsg);
    messages.scrollTop = messages.scrollHeight;
  }, 500);

  input.value = "";
}
