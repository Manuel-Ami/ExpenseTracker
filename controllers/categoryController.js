const Category = require('../models/categoryModel')
const catchAsync = require('../utils/catchAsync')


exports.createCategory = catchAsync(async(req,res)=>{
    const category = await Category.create(req.body)

    res.status(200).json({
        status:'success',
        data:{category}
    })
})

exports.getAllCategories = catchAsync(async(req,res)=>{
    const categories = await Category.find()
    res.status(200).json({
        status:'success',
        data:{categories}
    })
})      


exports.getCategory = catchAsync(async(req,res)=>{
    const category = await Category.findById(req.params.id)    
    res.status(200).json({
        status:'success',
        data:{category}
    })
})  

exports.updateCategory = catchAsync(async(req,res)=>{
    const updated = await Category.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true,upsert:true})

    res.status(200).json({
        status:'success',
        data:{updated}
    })
})

exports.deleteCategory = catchAsync(async(req,res)=>{
    await Category.findByIdAndDelete(req.params.id) 

    res.status(401).json({
        status:'success',
        data:null
    })
})



