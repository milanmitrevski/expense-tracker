import { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

import TransactionElement from './TransactionElement';

function ExpenseView() {
  const { allTransactions, deleteExp } = useContext(ExpenseContext);

  async function removeExpense(expenseId) {
    deleteExp(expenseId);
  }

  return (
    <div>
      <h4 className="transac-title">Transactions:</h4>
      {allTransactions.length === 0 && <p>No transactions yet...</p>}
      <ul className="transac-list">
        {allTransactions.map(transaction => (
          <TransactionElement
            key={transaction._id}
            transaction={transaction}
            removeExpense={removeExpense}
          />
        ))}
      </ul>
    </div>
  );
}

export default ExpenseView;
