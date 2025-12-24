const sendCheatBtn = document.getElementById('sendCheatBtn');
const cheatCodeInput = document.getElementById('cheatCodeInput');
const chatBox = document.getElementById('chatBox');
const API_KEY = "8bcb1af670634753a52caabfce0e50c2";

let userMessage;

const createChatMessage = (message, type) => {
    const chatLi = document.createElement('li');
    chatLi.classList.add("chat", type);
    const chatContent = type === 'outgoing'
        ? `<p>${message}</p>`
        : `<span class="material-symbols-outlined">check</span><p>${message}</p>`;
    chatLi.innerHTML = chatContent;
    return chatLi;
};

const generateApiResponse = async (userMessage, incomingElement) => {
    const requestOptions = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
            model: "mistralai/Mistral-7B-Instruct-v0.2",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessage }
            ],
            temperature: 0.7,
            max_tokens: 256
        })
    };

    try {
        const response = await fetch(`${baseUrl}/chat/completions`, requestOptions);
        const data = await response.json();
        console.log(data); // Check full API response
        incomingElement.querySelector("p").textContent = data.choices[0].message.content;
    } catch (error) {
        incomingElement.querySelector("p").textContent = "Error: " + error.message;
    } finally {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};


const handleCheatCode = () => {
    userMessage = cheatCodeInput.value.trim();
    if (!userMessage) {
        alert('Please enter a cheat code');
        return;
    }

    cheatCodeInput.value = '';
    const outgoing = createChatMessage(userMessage, 'outgoing');
    chatBox.appendChild(outgoing);
    chatBox.scrollTop = chatBox.scrollHeight;

    const incoming = createChatMessage("Processing your cheat code...", 'incoming');
    chatBox.appendChild(incoming);
    chatBox.scrollTop = chatBox.scrollHeight;

    generateApiResponse(userMessage, incoming);
};

cheatCodeInput.addEventListener("input", () => {
    cheatCodeInput.style.height = 'auto';
    cheatCodeInput.style.height = `${cheatCodeInput.scrollHeight}px`;
});

sendCheatBtn.addEventListener('click', handleCheatCode);
