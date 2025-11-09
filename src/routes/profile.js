const express = require('express');
const userAuth = require('../middlewares/auth');
const User = require('../models/user');
const { validateEditProfileReq } = require('../utils/validation');


const profileRouter = express.Router();

profileRouter.get('/profile/view', userAuth ,async(req,res)=>{

  try{
    const user = req.user;
    res.send(user)
}catch(err){
  res.status(401).send("Error"+err.message);
}

});


profileRouter.post('/profile/edit', userAuth, async (req, res) => {
  try {
    validateEditProfileReq(req);  // Validate allowed fields
    const user = req.user;
    const updatedobj = req.body;

    const updateUser = await User.findByIdAndUpdate(
      user._id,
      { $set: updatedobj },
      { runValidators: true ,  new: true}  // ensures validation & returns updated user
    );

    if (!updateUser) {
      return res.status(404).send("User not found");
    }

    res.status(200).json(updateUser);
  } 
  catch (err) {
    res.status(401).send("Error: " + err.message);
  }
});



module.exports = profileRouter;