document.addEventListener('DOMContentLoaded', () => {
    console.log('Astron Films - Coming Soon loaded');

    // 1. Button Interaction
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            alert('Notification feature coming soon! Please contact us via email for now.');
        });
    }

    // 2. Parallax Effect
    const bg = document.querySelector('.cinematic-bg');
    if (bg) {
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            bg.style.transform = `translate(-${x * 10}px, -${y * 10}px) scale(1.05)`;
        });
    }

    // 3. Chatbot Logic
    const chatbot = document.querySelector('.chatbot-widget');
    const chatHeader = document.querySelector('.chat-header');
    const chatBody = document.querySelector('.chat-body');
    const minimizeBtn = document.querySelector('.minimize-btn');
    const chatOptions = document.querySelectorAll('.chat-option');

    // Auto-show chatbot after 1.5 seconds
    setTimeout(() => {
        if (chatbot) {
            chatbot.classList.add('active');
            console.log('Chatbot activated');
        }
    }, 1500);

    // Toggle minimize/maximize
    if (chatHeader) {
        chatHeader.addEventListener('click', () => {
            if (chatBody.style.display === 'none') {
                chatBody.style.display = 'flex';
                minimizeBtn.classList.remove('fa-plus');
                minimizeBtn.classList.add('fa-minus');
            } else {
                chatBody.style.display = 'none';
                minimizeBtn.classList.remove('fa-minus');
                minimizeBtn.classList.add('fa-plus');
            }
        });
    }

    // Handle Question Clicks
    chatOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            const questionType = e.target.dataset.question;
            const questionText = e.target.innerText;

            // Add User Message
            appendMessage(questionText, 'user-message');

            // Simulate Thinking Delay
            setTimeout(() => {
                let answer = '';
                if (questionType === 'location') {
                    answer = "It's in Andheri, Mumbai but we work Pan India. But our quality is International.";
                } else if (questionType === 'connect') {
                    answer = "You can connect us on our WhatsApp or directly send the mail to <a href='mailto:business@astronfilms.com' style='color:#e6ff40'>business@astronfilms.com</a>.";
                } else if (questionType === 'more') {
                    answer = "If you want to know more, then please send your requirements directly to our email.";
                }
                appendMessage(answer, 'bot-message');
            }, 600);
        });
    });

    function appendMessage(text, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${className}`;
        msgDiv.innerHTML = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight; // Auto scroll to bottom
    }
});
