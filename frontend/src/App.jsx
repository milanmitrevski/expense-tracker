import Chart from './components/ChartElement.jsx';
import ExpenseView from './components/ExpenseView.jsx';
import Main from './components/Main.jsx';
import Summary from './components/Summary.jsx';

function App() {
  return (
    <>
      <Main />
      <div className="summary-view">
        <Summary />
        <Chart />
      </div>
      <div className="expense-items">
        <ExpenseView />
      </div>
    </>
  );
}

export default App;
