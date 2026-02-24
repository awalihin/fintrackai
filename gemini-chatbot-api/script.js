document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('chat-form');
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMessage = input.value.trim();
        if (!userMessage) return;

        // 1. Tampilkan pesan user di chat box
        appendMessage('user', userMessage);
        input.value = '';

        // 2. Tampilkan "Thinking..." sementara
        const botMessageDiv = appendMessage('bot', 'Thinking...');

        try {
            // 3. Kirim pesan ke backend
            const response = await fetch('/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage })
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();

            // 4. Ganti "Thinking..." dengan balasan AI
            botMessageDiv.textContent = data.reply || 'Sorry, no response received.';

        } catch (error) {
            console.error('Error:', error);
            // 5. Tampilkan error jika gagal
            botMessageDiv.textContent = 'Failed to get response from server.';
        }
    });

    function appendMessage(role, text) {
        const div = document.createElement('div');
        div.className = `message ${role}`;
        div.textContent = text;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
        return div;
    }
});