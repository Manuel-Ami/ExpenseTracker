const Expense = require('../models/expenseModel')
const catchAsync = require('../utils/catchAsync')
const Category = require('../models/categoryModel')
const ApiFeatures = require('./../utils/ApiFeatures')




exports.createExpense = catchAsync(async(req,res)=>{

  const {name,amount,note,categoryName} = req.body;
  const category = await Category.findOne({name:categoryName});
  if(!category) {
    return res.status(400).json({
    status:'fail', 
    message:'Category does not exist'
  })  
}

    let expense = await Expense.create({name,amount,note,category:category._id})
    expense = await Expense.findById(expense._id).populate('category');
    
          res.status(201).json({
            status:'success',
            data:{expense}
        })
})



exports.getExpense = catchAsync(async(req,res)=>{
    const expense = await Expense.findById(req.params.id)

          res.status(200).json({
            status:'success',
            count: expense.length,
            data:{expense}
        }) 
})



exports.getAllExpense = catchAsync(async(req,res)=>{
const features = new ApiFeatures(Expense.find(),req.query)
.sort()
.limitFields()
.paginate()
.filter()


const expenses = await features.query

res.status(200).json({
  status:'success',
  Count: expenses.length,
  data:{
    expenses
  }
})

})



exports.updateExpense = catchAsync(async(req,res)=>{
    const expenseToUpdate = await Expense.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true,upsert:true})

          res.status(200).json({
            status:'success',
            data:{expenseToUpdate}
        }) 
})


exports.deleteExpense = catchAsync(async(req,res)=>{
    await Expense.findByIdAndDelete(req.params.id)

          res.status(401 ).json({
            status:'success',
            data:null
        })
})