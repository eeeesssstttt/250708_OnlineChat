import http from 'http';
import express from 'express';
import cors from 'cors';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const port = 3000;

// var list = [];
var localDB = [];

app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); //to parse the incoming requests with JSON payload

app.use('/static', express.static('public'));

io.on('connection', function (socket) {
    console.log("socket connected");
    console.log(socket.id);
    console.log(socket.handshake.remoteAddress);
    socket.on('newMessage', function (data) {
        console.log(data);
        localDB.push(data);
        io.emit('updated', localDB);
    });
});

app.route('/addmessage')
    .post(function (req, res) {
        console.log(req.socket.remoteAddress);
        console.log(req.body);
        if (req.body.user && req.body.msg) {
            localDB.push(req.body);
        }
    })
    .get(function (req, res) {
        res.json(JSON.stringify(localDB))
    });

app.get('/', function (req, res) {
    res.send('<a href="http://localhost:3000/test/">Visit me</a>');
});

app.get('/test', function (req, res) {
    res.send('<h1>Very good.</h1>');
});

server.listen(port, () => {
    console.log(`Server is listening`);
});

// async function getData() {
//     const url = 'https://example.org/products.json';
//     try {
//         const response = await fetch(url);
//         if (!response.ok) {
//             throw new Error(`Response status: ${response.status}`);
//         }
//         const json = await response.json();
//         console.log(json);
//     } catch (error) {
//         console.error(error.message);
//     }
// }

// async function sendData() {
//     const url = 'http://localhost:3000/books/';
//     try {
//         const response = await fetch(url, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ book: 450, name: 'livre test' }),
//         });
//         if (!response.ok) {
//             throw new Error(`Response status: ${response.status}`);
//         }
//         const json = await response.json();
//         console.log(json);
//     } catch (error) {
//         console.error(error.message);
//     }
// }