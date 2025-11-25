const User = require('../models/userModel')
const catchAsync = require('../utils/catchAsync')
const bcrypt = require('bcryptjs')
const logger = require('winston')



exports.register = catchAsync(async(req,res)=>{
const newUser = await User.create(req.body)

      res.status(200).json({
            status:'success',
            data:{newUser}
        })
})


exports.login = catchAsync(async(req,res)=>{
 const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({
            status:'fail',
            message:'Please provide email and password'})
    }

    const user = await User.findOne({email}).select('+password');
    if (!user || !(await user.comparePasswords(password,user.password))) {
        logger.error(`Login attempt failed for email: ${email}`);
        return res.status(401).json({ status: 'fail', message: 'Incorrect email or password' });
        }
     user.password = undefined;
     
        res.status(200).json({
            status:'success',
            data:{user}
        })  


})