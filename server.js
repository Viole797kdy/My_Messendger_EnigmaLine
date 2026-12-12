const express = require('express');
const { randomUUID } = require('crypto');
const { createServer } = require('http');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 5000;
const hostname = 'localhost';

const MAX_MESSAGE_LENGTH = 2000;

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static('client'));


app.get('/', (req, res) => {
    res.send('Hello world')
})

io.on('connection', (socket) => {
    let user_id = socket.id;

    console.log(` -- ${user_id} connected`)

    // Новое сообщение: проверяем текст и рассылаем всем подключённым
    socket.on('message:send', (payload = {}) => {
        const rawText = typeof payload.text === 'string' ? payload.text : '';
        const text = rawText.replace(/\r\n?/g, '\n').trim().slice(0, MAX_MESSAGE_LENGTH);

        if (!text) return;

        io.emit('message:new', {
            id: randomUUID(),
            authorId: socket.id,
            text,
            time: Date.now()
        });
    })

    socket.on('disconnect', () => {
        console.log(` -- ${user_id} disconnected`)
    })
})



server.listen(PORT, hostname, () => {
    console.log(`Your server running at http://${hostname}:${PORT}`)
})
