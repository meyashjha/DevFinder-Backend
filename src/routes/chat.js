const express = require('express');
const userAuth = require('../middlewares/auth');
const Chat = require('../models/chat');
const chatRouter = express.Router();

chatRouter.get('/chat/:withId', userAuth, async(req, res) => {
    try{
    const withId  = req.params.withId;
    userId = req.user._id;
    let chat = await Chat.findOne({participants: { $all: [userId, withId] } }).populate({ path: 'messages.senderId', select: 'firstName' });
    if (!chat) {
        chat = new Chat({participants: [userId, withId], messages: [] });
    }
    await chat.save();
    res.json(chat);
  }
    catch(err){
        res.status(500).send("Server Error");
    }

})

module.exports = chatRouter;



