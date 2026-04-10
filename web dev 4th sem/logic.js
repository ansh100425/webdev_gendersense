// ELEMENT SELECTORS
const chatArea = document.querySelector('#chat-box');
const inputField = document.querySelector('#user-input');

// KNOWLEDGE BASE (more flexible)
const knowledgeBase = [
    {
        keywords: ["gender sensitization", "meaning of gender"],
        answer: "Gender sensitization is about understanding and respecting different genders, and promoting equality in society."
    },
    {
        keywords: ["importance", "why gender sensitization"],
        answer: "It helps reduce discrimination, encourages fairness, and creates a respectful and inclusive environment."
    },
    {
        keywords: ["stereotypes", "gender stereotypes"],
        answer: "Stereotypes are fixed and often incorrect beliefs about people based on gender or other traits."
    },
    {
        keywords: ["support equality", "help gender equality"],
        answer: "You can support equality by being respectful, speaking against bias, and treating everyone fairly."
    },
    {
        keywords: ["feminist", "who is feminist"],
        answer: "A feminist is anyone who believes in equal rights and opportunities for all genders."
    }
];

// CREATE MESSAGE
function createMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `msg ${type}`;
    msg.innerHTML = `<span>${text}</span>`;
    chatArea.appendChild(msg);

    // AUTO SCROLL
    chatArea.scrollTop = chatArea.scrollHeight;
}

// FIND RESPONSE (SMART MATCH)
function getReply(userText) {
    userText = userText.toLowerCase();

    for (let item of knowledgeBase) {
        for (let word of item.keywords) {
            if (userText.includes(word)) {
                return item.answer;
            }
        }
    }

    return "Hmm... I didn't fully get that 🤔. Try asking something about gender equality or awareness.";
}

// SEND MESSAGE
function handleSend() {
    const text = inputField.value.trim();

    if (!text) return;

    // SHOW USER MESSAGE
    createMessage(text, 'user');

    // BOT REPLY (with delay for realism)
    setTimeout(() => {
        const reply = getReply(text);
        createMessage(reply, 'bot');
    }, 500);

    inputField.value = "";
}

// ENTER KEY SUPPORT
inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleSend();
    }
});