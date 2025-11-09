const mongoose = require('mongoose');

const messagesSchema = new mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' , required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

const chatSchema = new mongoose.Schema({
    participants: 
        [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
    
    messages: [messagesSchema]
    
}, { timestamps: true });
 
const Chat = mongoose.model('Chat', chatSchema);

module.exports = Chat;
