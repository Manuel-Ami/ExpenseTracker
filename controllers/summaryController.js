const Expense = require('../models/expenseModel');
const catchAsync = require('../utils/catchAsync');
const Category = require('../models/categoryModel');

exports.getMonthlySummary = catchAsync(async (req, res, next) => {
    const year = req.params.year || new Date().getFullYear();
    const month = req.params.month || new Date().getMonth() + 1;

    const expenses = await Expense.aggregate([
        {
            $match: {
                date: {
                    $gte: new Date(year, month - 1, 1),
                    $lt: new Date(year, month, 1)
                }
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' }
            }
        }
    ]);

    res.status(200).json({
        status: 'success',
        month,
        year,
        data: {
            total: expenses.length > 0 ? expenses[0].total : 0
        }
    });
});

exports.getYearlySummary = catchAsync(async (req, res, next) => {
    const year = req.params.year || new Date().getFullYear();

    const expenses = await Expense.aggregate([
        {
            $match: {
                date: {
                    $gte: new Date(year, 0, 1),
                    $lt: new Date(year + 1, 0, 1)
                }
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' }
            }
        }
    ]);

    res.status(200).json({
        status: 'success',
        data: {
            total: expenses.length > 0 ? expenses[0].total : 0
        }
    });
});
