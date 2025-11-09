const express = require('express');
const userAuth = require('../middlewares/auth');
const ConnectionRequest = require('../models/connectionRequest');
const User = require('../models/user');

const requestsRouter = express.Router();

requestsRouter.post('/request/send/:status/:toUserId', userAuth , async(req,res)=>{
   try {
    const fromUserId = req.user._id;
    const status = req.params.status
    const toUserId = req.params.toUserId;

    // Validate status
    const allowedStatuses = ['ignored','interested'];
    if (!allowedStatuses.includes(status)) {
      throw new Error('Invalid status value');
    }

    // Check if toUserId exists
    const toUser = await User.findById(toUserId);
    if (!toUser) {
      throw new Error('Recipient user does not exist');
    }
    // Check for existing request
    const existingRequest = await ConnectionRequest.findOne({
      $or: [
        { fromUserId, toUserId },
        { fromUserId: toUserId, toUserId: fromUserId }
      ]
    });

    if (existingRequest) {
      throw new Error('Connection request already exists');
    }

    // Create new connection request
    const newRequest = await ConnectionRequest.create({
      fromUserId,
      toUserId,
      status
    });

    res.status(201).json(newRequest);

   } catch (error) {
      res.status(400).json({"Error": error.message});
   }
});

requestsRouter.post('/request/review/:status/:requestId', userAuth, async(req,res)=>{

  try{
      const {status , requestId} = req.params;
      const allowedStatuses = ['accepted','rejected'];
     if(!allowedStatuses.includes(status)){
            throw new Error("Invalid Status")
       };

       const connectionRequest = await ConnectionRequest.findOne({
        _id: requestId,
        toUserId : req.user._id,
        status: "interested"
       });

       if(!connectionRequest){
        throw new Error("Request Not Found")
       }

       
       connectionRequest.status = status;

       const data = await connectionRequest.save();
       

       res.json({message:"Connection Request" + status , data})

  }catch(error){
    res.status(400).json({message : error.message})
  }

});


module.exports = requestsRouter;