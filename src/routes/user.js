const express = require('express');
const userAuth = require('../middlewares/auth');
const ConnectionRequest = require('../models/connectionRequest');
const User = require('../models/user');

const userRouter = express.Router();

userRouter.get('/user/requests/received', userAuth , async(req,res)=>{
    try{
        const connectionRequests = await ConnectionRequest.find({
        toUserId : req.user._id,
        status : "interested"
    }).populate("fromUserId", ["firstName","lastName","photoUrl","age","gender","about","skills"]);

    res.json({message: "Requests Recevied" , connectionRequests})

    }catch(err){
        res.status(400).json({message: err.message});
    }

})

userRouter.get('/user/connections', userAuth, async(req, res)=>{

    try{
    const connections = await ConnectionRequest.find({
        $or:[{toUserId:req.user._id , status:"accepted"},
            {fromUserId:req.user._id, status:"accepted"}]
    }).populate("fromUserId",["firstName","lastName","photoUrl","age","gender","about","skills"]).populate("toUserId",["firstName","lastName","photoUrl","age","gender","about","skills"]) ;

     const myConnections = connections.map((i)=>{
        if(i.toUserId._id.equals(req.user._id)){
            return i.fromUserId;
        }
        return i.toUserId;
    });

    res.json({myConnections});
    }
    catch(err){
         res.status(400).json({message: err.message})
    }

});

userRouter.get('/user/feed', userAuth, async(req,res)=>{

    const page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    limit = limit>50? 50 : limit ; 
    const skip = (page-1)*limit;

    const connectionRequests = await ConnectionRequest.find(
        {$or:[{toUserId:req.user._id},{fromUserId:req.user._id}]}
    ).select(["toUserId", "fromUserId"])

    const hiddenFromFeed = new Set();

    connectionRequests.forEach(obj=>{
        hiddenFromFeed.add(obj.toUserId.toString())
        hiddenFromFeed.add(obj.fromUserId.toString())
    });

    const feed = await User.find(
        {$and : [{_id : {$nin :Array.from(hiddenFromFeed)}}, {_id: {$ne: req.user._id}}]}
    ).select(["firstName","lastName","photoUrl","age","gender","about","skills"]).skip(skip).limit(limit);
    
    res.json({feed})

});



module.exports = userRouter;