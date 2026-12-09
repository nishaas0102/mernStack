const express = require('express');
const { userlogin, usersignup } = require('../controllers/userController');
const userRouter=express.Router();

userRouter.post('/login',userlogin);
userRouter.post('/signup',usersignup);

module.exports=userRouter;
