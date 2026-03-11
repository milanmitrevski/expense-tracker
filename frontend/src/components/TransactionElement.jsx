import { AiFillCloseSquare } from 'react-icons/ai';

function TransactionElement({ transaction, removeExpense }) {
  return (
    <li
      key={transaction.description}
      className={`tansac-item ${transaction.type === 'expense' ? 'expen' : ''}`}
    >
      {transaction.description} - € {transaction.amount}{' '}
      <span
        className="close-btn"
        onClick={() => removeExpense(transaction._id)}
      >
        <AiFillCloseSquare />
      </span>
    </li>
  );
}

export default TransactionElement;
