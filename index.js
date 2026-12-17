const input = document.getElementById("UserInput");
const sendBtn = document.getElementById("SendBtn");
const messages = document.getElementById("Chat-messages");

sendBtn.addEventListener("click", async () => {
    const message = input.value.trim();

    if (!message) return;

    // Display user's message
    const userMsg = document.createElement("div");
    userMsg.className = "user-message";
    userMsg.textContent = message;
    messages.appendChild(userMsg);

    input.value = "";

    // Display loading message
    const aiMsg = document.createElement("div");
    aiMsg.className = "ai-message";
    aiMsg.textContent = "Thinking...";
    messages.appendChild(aiMsg);

    // Connect to our AI backend
    try {
        const response = await fetch("YOUR_BACKEND_URL", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) throw new Error("Request failed");

        const data = await response.json();
        aiMsg.textContent = data.reply;

    } catch (error) {
        aiMsg.textContent = "Couldn't connect to AI. Please try again.";
    }
});