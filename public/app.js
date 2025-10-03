var chatButton = document.querySelector(".send");
var usernameButton = document.querySelector(".setUsername");
var usernameDisplay = document.querySelector('.usernameDisplay');
var usernameInput = document.querySelector(".username");
var username;
var chatInput = document.querySelector(".message");
var serverUrl = "http://192.168.50.10:3000/addmessage/";

var socket = io();

usernameButton.addEventListener('click', function (event) {
    username = usernameInput.value;
    usernameDisplay.innerHTML = '';
    usernameDisplay.innerHTML += '<div> Your username: ' + username + '</div>';
    console.log(username);
});

chatButton.addEventListener('click', function (event) {
    var theMessage = chatInput.value;
    chatInput.value = '';
    // sendMessage(theMessage);
    socket.emit('newMessage', { user: username, msg: theMessage });
});

socket.on('updated', function (data) {
    console.log(data);
    var chatArea = document.querySelector(".chat");
    chatArea.innerHTML = "";
    for (let i = 0; i < data.length; i++) {
        chatArea.innerHTML += ('<div>' + data[i].user + ': ' + data[i].msg + ' </div>');
    }
});

// checkServer();

// function sendMessage(msg) {
//     console.log("Send Data to server " + msg);
//     var messageForServer = { user: myName, msg: msg };
//     sendData(serverUrl, messageForServer);
// }

// function checkServer() {
//     console.log("Checking server");

//     getData(serverUrl);
//     setTimeout(function () {
//         checkServer();
//     }, 5000)
// }

// function addMessageToChat(msg) {
//     console.log(msg);
// }

// function addUser() {
//     console.log("sjhdegtjqht");
// }

// function connectToServer() {
//     console.log("I'm connected");
// }

// async function sendData(url, msg) {
//     // const url = url;
//     try {
//         const response = await fetch(url, {
//             method: "POST",
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(msg),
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

// async function getData(url) {
//     // const url = url;
//     try {
//         const response = await fetch(url);
//         if (!response.ok) {
//             throw new Error(`Response status: ${response.status}`);
//         }
//         const json = await response.json();
//         console.log(json);
//         var messages = JSON.parse(json);
//         var chatArea = document.querySelector(".chat");
//         chatArea.innerHTML = "";
//         for (let i = 0; i < messages.length; i++) {
//             chatArea.innerHTML += ('<div>' + messages[i].user + ': ' + messages[i].msg + ' </div>');
//         }
//     } catch (error) {
//         console.error(error.message);
//     }
// }