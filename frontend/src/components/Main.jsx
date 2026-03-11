import { useContext, useRef, useState } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.jsx';

import { AiFillCloseSquare } from 'react-icons/ai';
import AddTransactionModal from './AddTransactionModal.jsx';

function Main() {
  const { createExp } = useContext(ExpenseContext);

  const [radio, setRadio] = useState('income');

  const modal = useRef();

  const descriptionRef = useRef();
  const amountRef = useRef();

  function addTransaction() {
    modal.current.open();

    descriptionRef.current.value = '';
    amountRef.current.value = '';
  }

  function handleClose() {
    modal.current.close();
  }

  async function handleSave() {
    const enteredDescription = descriptionRef.current.value;
    const enteredAmount = amountRef.current.value;

    const dataObj = {
      description: enteredDescription,
      amount: enteredAmount,
      type: radio,
    };

    createExp(dataObj);
  }

  return (
    <div className="main-head">
      <h2>Expense Tracker</h2>
      <button onClick={addTransaction}>add new transaction</button>

      <AddTransactionModal ref={modal}>
        <div className="addNew">
          <h4>add new transaction</h4>
          <AiFillCloseSquare className="icon" onClick={handleClose} />
        </div>

        <form className="addForm" method="dialog" onSubmit={handleSave}>
          <p>enter description</p>
          <input
            type="text"
            ref={descriptionRef}
            placeholder="enter transaction description"
            label="description"
            required
          />
          <p>enter amount</p>
          <input
            type="number"
            ref={amountRef}
            placeholder="enter transaction amount"
            label="amount"
            required
          />
          <div className="radio-inputs">
            <div className="radio-input">
              <input
                type="radio"
                label="income"
                checked={radio === 'income'}
                value="income"
                onChange={() => setRadio('income')}
              />
              <label>income</label>
            </div>
            <input
              type="radio"
              label="expense"
              checked={radio === 'expense'}
              value="expense"
              onChange={() => setRadio('expense')}
            />
            <label>expense</label>
          </div>
          <div className="addBtns">
            <button type="button" onClick={handleClose}>
              cancel
            </button>
            <button>add</button>
          </div>
        </form>
      </AddTransactionModal>
    </div>
  );
}

export default Main;
