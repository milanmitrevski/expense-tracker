import { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

function Summary() {
  const { allIncomesAmount, allExpensesAmount } = useContext(ExpenseContext);

  return (
    <div className="balance">
      <h4 className="balanceTotal">
        Balance is € {allIncomesAmount - allExpensesAmount}
      </h4>
      <div className="income">
        <h3>€ {allIncomesAmount}</h3>
        <p>total income</p>
      </div>
      <h3>€ {allExpensesAmount}</h3>
      <p>total expense</p>
    </div>
  );
}

export default Summary;
