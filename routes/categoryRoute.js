const categoryController = require('../controllers/categoryController');
const express = require('express'); 
const router = express.Router();


router.route('/')
    .post(categoryController.createCategory)
    .get(categoryController.getAllCategories)

router.route('/:id')
    .get(categoryController.getCategory)
    .patch(categoryController.updateCategory)
    .delete(categoryController.deleteCategory)


module.exports = router;