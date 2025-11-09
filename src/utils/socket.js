
const socket = require('socket.io');
const Chat = require('../models/chat');
const initializeSocket = (server) => {
    // Get allowed origins from environment variable
    const allowedOrigins = process.env.FRONTEND_URL 
        ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
        : ['http://localhost:5173'];

    const io = socket(server , {
        cors: {
            origin: allowedOrigins
        }
    });

    io.on('connection', (socket) => {

        socket.on("joinChat",({userId, withUserId})=>{
            const roomId = [userId, withUserId].sort().join("_");
            socket.join(roomId);
            console.log(`User with ID: ${userId} joined room: ${roomId}`);
        });

        socket.on("sendMessage", async ({userId, withUserId, message, senderName}) => {
            try{
            const roomId = [userId, withUserId].sort().join("_");
            console.log(`Message from User ID: ${userId} to room: ${roomId} - Message: ${message}`);
            io.to(roomId).emit("receiveMessage", { 
                message, 
                senderId: userId,
                senderName,
                timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            });
            let chat = await Chat.findOne({participants: { $all: [userId, withUserId] } });
            if (!chat) {
                chat = new Chat({participants: [userId, withUserId], messages: [] });
            } 

            chat.messages.push({ senderId: userId, text: message });

            await chat.save();
        }catch(err){
            console.error("Error in sendMessage:", err);
        }
        });
    
        socket.on('disconnect', () => {
            console.log('Client disconnected');
        });
    });
};


module.exports = initializeSocket;