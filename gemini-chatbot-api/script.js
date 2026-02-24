document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const message = userInput.value.trim();
        if (!message) return;

        // 1. Add user's message to the chat box
        appendMessage(message, 'user');
        userInput.value = '';

        // 2. Show temporary "Thinking..." bot message
        const botMessageDiv = appendMessage('Thinking...', 'bot');

        try {
            // 3. Send the user's message as a POST request
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversation: [{ role: 'user', text: message }]
                })
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();

            // 4. Replace "Thinking..." with the AI's reply
            botMessageDiv.textContent = data.result || 'Sorry, no response received.';

        } catch (error) {
            console.error('Error:', error);
            // 5. Handle errors
            botMessageDiv.textContent = 'Failed to get response from server.';
        }
    });

    function appendMessage(text, role) {
        const div = document.createElement('div');
        div.className = `message ${role}`; // e.g., "message user" or "message bot"
        div.textContent = text;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
        return div;
    }
});