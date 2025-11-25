const express = require('express')
const expenseController = require('../controllers/expenseController')
const router = express.Router()

router.route('/')
    .post(expenseController.createExpense)
    .get(expenseController.getAllExpense)


router.route('/:id')
    .get(expenseController.getExpense)
    .patch(expenseController.updateExpense)
    .delete(expenseController.deleteExpense)




module.exports = router