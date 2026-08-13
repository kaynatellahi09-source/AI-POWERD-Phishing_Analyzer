const { Server } = require("socket.io");

let io;

const initSocket = (server) => {

    io = new Server(server, {

        cors: {

            origin: "http://localhost:5173",

        },

    });

    io.on("connection", (socket) => {

        console.log("Socket Connected:", socket.id);

        socket.on("join", (userId) => {

            socket.join(userId);

            console.log(`${userId} joined`);

        });

        socket.on("disconnect", () => {

            console.log("Disconnected:", socket.id);

        });

    });

};

const getIO = () => io;

module.exports = {

    initSocket,

    getIO,

};