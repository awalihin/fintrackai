document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('chat-form');
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMessage = input.value.trim();
        if (!userMessage) return;

        // 1. Add user's message to the chat box
        appendMessage('user', userMessage);
        input.value = '';

        // 2. Show temporary "Thinking..." bot message
        const botMessageDiv = appendMessage('bot', 'Thinking...');

        try {
            // 3. Send the user's message as a POST request
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversation: [{ role: 'user', text: userMessage }]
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

    function appendMessage(role, text) {
        const div = document.createElement('div');
        div.className = `message ${role}`;
        div.textContent = text;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
        return div;
    }
});