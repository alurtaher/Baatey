// Mock data
const currentUser = { name: "You" };
const chats = {
  "Friend 1": [
    {
      id: 1,
      sender: "Friend 1",
      content: "Hey! How are you?",
      timestamp: "2025-10-08 13:45",
    },
    {
      id: 2,
      sender: currentUser.name,
      content: "Doing great, thanks!",
      timestamp: "2025-10-08 13:46",
    },
    {
      id: 3,
      sender: "Friend 1",
      content: "Wanna catch up later?",
      timestamp: "2025-10-08 13:47",
    },
  ],
  "Friend 2": [
    {
      id: 1,
      sender: "Friend 2",
      content: "Yo, you free this weekend?",
      timestamp: "2025-10-08 12:30",
    },
  ],
  "Study Group": [
    {
      id: 1,
      sender: "Member 1",
      content: "Project meeting at 5 PM",
      timestamp: "2025-10-08 11:00",
    },
    {
      id: 2,
      sender: currentUser.name,
      content: "Sounds good!",
      timestamp: "2025-10-08 11:05",
    },
  ],
  "Friend 3": [
    {
      id: 1,
      sender: "Friend 3",
      content: "Check this out: [link]",
      timestamp: "2025-10-08 10:15",
    },
  ],
};

let currentChat = "Friend 1";

function displayMessages(messages) {
  const chatBody = document.getElementById("chat-body");
  if (!chatBody) {
    console.error("Chat body element not found");
    return;
  }
  chatBody.innerHTML = "";
  messages.forEach((message) => {
    const messageElement = document.createElement("div");
    messageElement.classList.add(
      "message",
      message.sender === currentUser.name ? "sent" : "received"
    );
    if (message.type === "image") {
      messageElement.innerHTML = `
                        <img src="${message.content}" alt="Image" onclick="openModal('image', '${message.content}')">
                        <div class="timestamp">${message.timestamp}</div>
                    `;
    } else if (message.type === "video") {
      messageElement.innerHTML = `
                        <video src="${message.content}" controls onclick="openModal('video', '${message.content}')"></video>
                        <div class="timestamp">${message.timestamp}</div>
                    `;
    } else if (message.type === "document") {
      messageElement.innerHTML = `
                        <div class="file">${message.content}</div>
                        <div class="timestamp">${message.timestamp}</div>
                    `;
    } else {
      messageElement.innerHTML = `
                        <div>${message.content}</div>
                        <div class="timestamp">${message.timestamp}</div>
                    `;
    }
    chatBody.appendChild(messageElement);
  });
  chatBody.scrollTop = chatBody.scrollHeight;
}

function openModal(type, src) {
  const modal = document.getElementById("media-modal");
  const modalMedia = document.getElementById("modal-media");
  if (!modal || !modalMedia) {
    console.error("Modal or modal media element not found");
    return;
  }
  modalMedia.innerHTML =
    type === "image"
      ? `<img src="${src}" alt="Media">`
      : `<video src="${src}" controls autoplay></video>`;
  modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("media-modal");
  const modalMedia = document.getElementById("modal-media");
  if (!modal || !modalMedia) {
    console.error("Modal or modal media element not found");
    return;
  }
  modal.style.display = "none";
  modalMedia.innerHTML = "";
}

function selectChat(chatName) {
  if (!chatName) {
    console.error("Invalid chat name");
    return;
  }
  currentChat = chatName;
  document.getElementById("chat-title").textContent = chatName;
  const contacts = document.querySelectorAll(".contact");
  contacts.forEach((contact) => contact.classList.remove("active"));
  const selectedContact = document.querySelector(`[data-chat="${chatName}"]`);
  if (selectedContact) {
    selectedContact.classList.add("active");
    selectedContact.style.display = "flex";
  } else {
    console.warn(`Contact with data-chat="${chatName}" not found`);
  }
  displayMessages(chats[chatName] || []);
}

function filterContacts(term) {
  const contacts = document.querySelectorAll(".contact");
  const noResults = document.getElementById("no-results");
  let visibleCount = 0;

  contacts.forEach((contact) => {
    const nameElement = contact.querySelector("h3");
    const previewElement = contact.querySelector("p");
    if (!nameElement || !previewElement) {
      console.warn("Contact missing h3 or p element:", contact);
      return;
    }
    const name = nameElement.textContent.toLowerCase();
    const preview = previewElement.textContent.toLowerCase();
    if (name.includes(term) || preview.includes(term)) {
      contact.style.display = "flex";
      visibleCount++;
    } else {
      contact.style.display = "none";
    }
  });

  noResults.style.display = visibleCount === 0 && term ? "block" : "none";
}

function handleFileUpload(event) {
  const files = event.target.files;
  if (!files || files.length === 0) return;

  Array.from(files).forEach((file) => {
    const timestamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    const newMessage = {
      id: (chats[currentChat]?.length || 0) + 1,
      sender: currentUser.name,
      timestamp,
    };

    if (file.type.startsWith("image/")) {
      newMessage.type = "image";
      newMessage.content = URL.createObjectURL(file);
    } else if (file.type.startsWith("video/")) {
      newMessage.type = "video";
      newMessage.content = URL.createObjectURL(file);
    } else {
      newMessage.type = "document";
      newMessage.content = file.name;
    }

    if (!chats[currentChat]) chats[currentChat] = [];
    chats[currentChat].push(newMessage);
  });

  displayMessages(chats[currentChat]);
  event.target.value = ""; // Reset file input
}

function sendMessage() {
  const input = document.getElementById("message-input");
  if (!input) {
    console.error("Message input element not found");
    return;
  }
  const content = input.value.trim();
  if (content) {
    const newMessage = {
      id: (chats[currentChat]?.length || 0) + 1,
      sender: currentUser.name,
      content,
      timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
    };
    if (!chats[currentChat]) chats[currentChat] = [];
    chats[currentChat].push(newMessage);
    displayMessages(chats[currentChat]);
    input.value = "";
  }
}

// Event Listeners
document.getElementById("search-input").addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase().trim();
  filterContacts(term);
});

document.getElementById("message-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

document
  .getElementById("file-input")
  .addEventListener("change", handleFileUpload);

// Initialize chat
window.onload = () => {
  if (chats[currentChat]) {
    displayMessages(chats[currentChat]);
  } else {
    console.warn("Initial chat not found:", currentChat);
  }
};