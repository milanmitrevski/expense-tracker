import { createContext, useEffect, useReducer } from 'react';

import { API_URL } from '../services/apiExpenses.js';
import { deleteExpense, getExpenses } from '../services/apiExpenses.js';

const ExpenseContext = createContext();

const initialState = {
  allTransactions: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'getAllExpenses':
      return {
        ...state,
        allTransactions: action.payload,
      };

    case 'createNewExpense':
      return {
        ...state,
        allTransactions: [...state.allTransactions, action.payload],
      };

    case 'removeExpense':
      return {
        ...state,
        allTransactions: [
          ...state.allTransactions.filter(
            transaction => transaction._id !== action.payload,
          ),
        ],
      };

    default:
      throw new Error('Action unkonwn');
  }
}

function ExpenseProvider({ children }) {
  const [{ allTransactions }, dispatch] = useReducer(reducer, initialState);

  const allIncomes = allTransactions.filter(
    transaction => transaction.type === 'income',
  );
  const allExpenses = allTransactions.filter(
    transaction => transaction.type === 'expense',
  );
  const allIncomesAmount = allIncomes.reduce(
    (accum, currrent) => accum + +currrent.amount,
    0,
  );
  const allExpensesAmount = allExpenses.reduce(
    (accum, currrent) => accum + +currrent.amount,
    0,
  );

  useEffect(() => {
    async function getData() {
      let backendData = await getExpenses();
      dispatch({ type: 'getAllExpenses', payload: backendData });
    }
    getData();
  }, []);

  async function createExp(newExpense) {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(newExpense),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await res.json();

      dispatch({ type: 'createNewExpense', payload: data });

      if (!res.ok) throw Error();
    } catch {
      throw Error('Failed creating your expense.');
    }
  }

  function deleteExp(expenseId) {
    deleteExpense(expenseId);
    dispatch({ type: 'removeExpense', payload: expenseId });
  }

  return (
    <ExpenseContext.Provider
      value={{
        allIncomesAmount,
        allExpensesAmount,
        allTransactions,
        createExp,
        deleteExp,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export { ExpenseProvider, ExpenseContext };
