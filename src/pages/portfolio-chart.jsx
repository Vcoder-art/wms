import React, { PureComponent } from 'react';
import { PieChart, Pie, Cell } from 'recharts';

// "debtPercentFinal": "0",
// "goldPercentFinal": "0",
// "equityPercentFinal": "100"

const data = [
  { name: 'Debt', value: 10 },
  { name: 'Gold', value: 10 },
  { name: 'Equity', value: 100 },
  { name: 'Other', value: 80 },
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

export default class Example extends PureComponent {
  static demoUrl = 'https://codesandbox.io/s/pie-chart-with-padding-angle-7ux0o';

  constructor(props){
   super(props);
   this.state = {
    familySnapshot:props.familySnapshot
   }
  }


  render() {
    return (
      <PieChart width={900} height={400} onMouseEnter={this.onPieEnter}>
        <Pie
          data={[
            { name: 'Debt', value: Number(this.state.familySnapshot.debtPercentFinal)},
            { name: 'Equity', value: Number(this.state.familySnapshot.equityPercentFinal) },
            { name: 'Gold', value: Number(this.state.familySnapshot.goldPercentFinal)  },
          ]}
          cx={120}
          cy={200}
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    );
  }
}
