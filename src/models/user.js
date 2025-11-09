const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
require('dotenv').config();

const userSchema = new mongoose.Schema({
    firstName : { 
        type : String,
        lowercase : true,
        trim : true,
        required : [true , "First Name is required!"],
        minlength : 3,
        maxlength : 50
    },
    lastName :{type : String, 
        lowercase : true,
        maxlength : 50
    },
    emailId : {
        type : String,
        lowercase : true,
        trim : true,
        rquired : [true , "Email is required"],
        unique : [true , " Email already exits!"],
        maxlength : 30,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error(" Email is not valid")
            }
        }
    },
    password :{type: String,
        maxlength : 70,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error (" Password is not stong enough !!! ")
            }
        }
    },
    
    age : {type : Number,
        min : 18,
        max : 150
    },
    gender : {type : String, 
        lowercase : true,
        validate(value){
            if (!["male","female","others"].includes(value.toLowerCase())){
                throw new Error("Gender is not Valid")
            }
        }
    },
    photoUrl :{
        type : String,
        default : "https://t3.ftcdn.net/jpg/07/24/59/76/360_F_724597608_pmo5BsVumFcFyHJKlASG2Y2KpkkfiYUU.jpg",
        validate(value){
            if(! validator.isURL(value)){
                throw new Error(" Incorrect URL !!!")
            }
        }
    },
    about :{
        type : String,
        default : "Hello I am New here!",
        maxlength : 250
    },
    skills : {
        type : [String],
    }
},{
    timestamps : true
});

userSchema.index({firstName:1, lastName:1});

userSchema.methods.getJwt = async function (){
   
    const user = this ;
    const token = jwt.sign({_id: user._id}, process.env.JWT_SECRET, { expiresIn:"7d"});
     return token;
};

userSchema.methods.validatePassword = async function(passwordInputed){
        const user = this;
        const isPasswordValid = await bcrypt.compare(passwordInputed, user.password);
        return isPasswordValid;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
