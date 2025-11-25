const mongoose = require('mongoose');
// const validator = require('validator')

const expenseSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Name field cannot be empty'],
        trim: true
    },
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Category',
        required: [true, 'Category field cannot be empty']
    },
    amount:{
        type:Number,
        required:[true,'Amount field cannot be empty'],
        min: [0, 'Amount must be a positive number']
    },
    date:{
        type: Date,
        default: Date.now
    },
    note:{
        type:String,
        trim:true,
    }
})


expenseSchema.post('save',function(doc,next){
    doc.__v = undefined;
    next();
})

module.exports = mongoose.model('Expense', expenseSchema);
