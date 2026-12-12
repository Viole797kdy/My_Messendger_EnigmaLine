const socket = io();

const nameEl = document.querySelector('#my_name');
const initialsEl = document.querySelector('#my_initials');
const flagEl = document.querySelector('#my_flag');
const input = document.querySelector('#message_input');
const sendButton = document.querySelector('#send_button');
const feed = document.querySelector('#messages_feed');

function render() {
    const profile = window.profile.current();

    initialsEl.textContent = window.profile.initials(profile.name);
    flagEl.innerHTML = window.profile.flagSvg(profile.countryCode);
    nameEl.setAttribute('aria-label', `Профиль: ${profile.name}`);
}

function formatTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Дорисовывает пузырь в ленту: свой справа, чужой слева
function appendMessage(message) {
    const isOwn = message.authorId === socket.id;

    const article = document.createElement('article');
    article.className = `message ${isOwn ? 'outgoing' : 'incoming'}`;
    article.setAttribute('aria-label', isOwn ? 'Ваше сообщение' : 'Сообщение собеседника');

    const text = document.createElement('p');
    text.textContent = message.text;

    const time = document.createElement('time');
    time.dateTime = new Date(message.time).toISOString();
    time.textContent = formatTime(message.time);

    article.append(text, time);
    feed.append(article);
    feed.scrollTop = feed.scrollHeight;
}

function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    socket.emit('message:send', { text });

    input.value = '';
    input.focus();
}

sendButton.addEventListener('click', sendMessage);

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

socket.on('message:new', appendMessage);

/* Профиль запрашивается один раз; по клику на аватар — меняется */
window.profile.ensure().then(render);

nameEl.addEventListener('click', () => {
    window.profile.edit().then(render);
});
