const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require('bcryptjs');
const userSchema = new mongoose.Schema({
    name:{ 
        type:String,
        required:[true,'Name field cannot be empty'],
        maxlength:[25,'Name cannot contain more than 25 letters'],
        minlength:[3,'Name must contain more than 3 letters'],
        trim:true
    },
    email:{
        type:String,
        required:[true,'Email field cannot be empty'],
        unique:true,
        lowercase:true,
        validate:[validator.isEmail,'Please provide a valid email']
    },
    password:{
        type:String,
        minlength:[8,'password cannot contain less than 8 characters'],
        maxlength:[16,'password cannot contain more tahan 16 characters'],
        select:false,
    },
    confirmPassword:{
        type:String,
        validate:{
            validator:function(el){
                return el == this.password
             },
            message:'password & and confirm password do not match'
    }
    }

})

userSchema.pre('save', async function(next){
    if(!this.isModified('password')) return next();

    this.password = await bcrypt.hash(this.password, 12);

    this.confirmPassword = undefined;
    next();
})


userSchema.methods.comparePasswords = async function(pswd,pswdDb){
  return await bcrypt.compare(pswd,pswdDb);
}

const User = mongoose.model('User',userSchema)
module.exports = User

