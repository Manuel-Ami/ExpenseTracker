const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Category name is required'],
        unique:true,
        trim:true,
        maxlength:[15,'Category name cannot exceed 15 characters']
    }})

categorySchema.post('save',function(doc,next){
    doc.__v = undefined;
    next();
})

module.exports = mongoose.model('Category',categorySchema);