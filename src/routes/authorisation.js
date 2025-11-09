const express = require('express');
const authRouter = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/user')
const {validateReq} = require('../utils/validation');
const userAuth = require('../middlewares/auth');
const ConnectionRequest = require('../models/connectionRequest');


authRouter.post('/signup', async (req, res) => {
  try {
    validateReq(req.body); 
    const {firstName,lastName, emailId, password, gender, age, skills, photoUrl} = req.body   
    const hashedPassword = await bcrypt.hash(password, 11);
    const user = new User({firstName,lastName, emailId, password : hashedPassword, gender, age, skills, photoUrl});
     const signedUpUser = await user.save();
     // Saving a default connection request
     const newRequest = await ConnectionRequest.create({
      fromUserId :"68f97eda79d11279e819f6aa",
      toUserId: signedUpUser._id,
      status: "interested"
    });
    const token = await signedUpUser.getJwt();
    res.cookie("token", token, { expires: new Date(Date.now() + 24*3600000)});
    res.send(signedUpUser);




  } catch (err) {
    res.status(400).send("Error saving the user: " + err.message);
  }
});

authRouter.post('/login', async (req, res) => {
  try {
    validateReq(req.body);
    const { emailId, password } = req.body;

    const user = await User.findOne({ emailId: emailId }); 
    if (!user) {
      throw new Error("Invalid Credentials");
    }

    const isPasswordValid = await user.validatePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid Credentials");
    }
    else {   
      const token = await user.getJwt(); 
      res.cookie("token", token, { expires: new Date(Date.now() + 24*3600000)});
      res.send(user);
      }
  } catch (err) {
    res.status(400).send(err.message);
  }
});

authRouter.post('/logout', userAuth, async(req,res)=>{
    res.cookie('token',null , {
        expires : new Date(Date.now()), 
    })
     res.send("Logged Out !!!");
});

module.exports = authRouter;
