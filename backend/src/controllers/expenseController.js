import Expense from '../models/Task.js';

export async function getAllExpenses(_, res) {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    console.error('Error in getAllExpenses controller.', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

export async function createExpense(req, res) {
  try {
    const { description, amount, type } = req.body;
    const expense = new Expense({ description, amount, type });

    const savedExpense = await expense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    console.error('Error in createExpense controller.', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

export async function deleteExpense(req, res) {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);

    if (!deletedExpense) {
      return res.status(404).json({ message: 'Expense not found.' });
    }

    res.status(200).json({ message: 'Expense deleted successfully.' });
  } catch (error) {
    console.error('Error in deleteExpense controller.', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}
