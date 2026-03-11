import { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

import Chart from 'react-apexcharts';

function ChartElement() {
  const { allExpensesAmount, allIncomesAmount } = useContext(ExpenseContext);

  const chartState = {
    options: {
      colors: ['#fa2e57', '#1ae821'],
      labels: ['expense', 'income'],
    },
    series: [allExpensesAmount, allIncomesAmount],
  };

  return (
    <div className="chart-container">
      <Chart
        options={chartState.options}
        series={chartState.series}
        type="pie"
        width="300"
        labels={chartState.options.labels}
      />
    </div>
  );
}

export default ChartElement;
