import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

import "./RiskBarChart.css";

const RiskBarChart = ({ stats }) => {

  const data = [
    {
      name: "Safe",
      value: stats.safe,
      color: "#2E7D32",
    },
    {
      name: "Slightly",
      value: stats.slightlySuspicious,
      color: "#66BB6A",
    },
    {
      name: "Low",
      value: stats.lowRisk,
      color: "#C0A000",
    },
    {
      name: "Moderate",
      value: stats.moderatelySuspicious,
      color: "#F39C12",
    },
    {
      name: "Suspicious",
      value: stats.suspicious,
      color: "#E67E22",
    },
    {
      name: "High",
      value: stats.highRisk,
      color: "#D84315",
    },
    {
      name: "Critical",
      value: stats.critical,
      color: "#B71C1C",
    },
  ];

  return (

    <div className="chart-card">

      <h2>Risk Comparison</h2>

      <ResponsiveContainer
        width="100%"
        height={340}
      >

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis allowDecimals={false} />

          <Tooltip />

          <Bar
            dataKey="value"
            radius={[8, 8, 0, 0]}
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={entry.color}
              />

            ))}

          </Bar>

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

};

export default RiskBarChart;