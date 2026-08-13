import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./RiskPieChart.css";

const RiskPieChart = ({ stats }) => {

  const data = [
    {
      name: "Safe",
      value: stats.safe,
      color: "#2E7D32",
    },
    {
      name: "Slightly Suspicious",
      value: stats.slightlySuspicious,
      color: "#66BB6A",
    },
    {
      name: "Low Risk",
      value: stats.lowRisk,
      color: "#B59F00",
    },
    {
      name: "Moderately Suspicious",
      value: stats.moderatelySuspicious,
      color: "#F39C12",
    },
    {
      name: "Suspicious",
      value: stats.suspicious,
      color: "#E67E22",
    },
    {
      name: "High Risk",
      value: stats.highRisk,
      color: "#D84315",
    },
    {
      name: "Critical",
      value: stats.critical,
      color: "#B71C1C",
    },
  ].filter((item) => item.value > 0);

  return (
    <div className="chart-card">

      <h2>Risk Distribution</h2>

      {data.length === 0 ? (

        <div className="no-chart-data">
          No analyzed emails available.
        </div>

      ) : (

        <>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <PieChart>

              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={3}
                dataKey="value"
              >

                {data.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={entry.color}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

          <div className="chart-legend">

            {data.map((item) => (

              <div
                key={item.name}
                className="legend-item"
              >

                <div
                  className="legend-color"
                  style={{
                    background: item.color,
                  }}
                />

                <span>{item.name}</span>

                <strong>{item.value}</strong>

              </div>

            ))}

          </div>

        </>

      )}

    </div>
  );
};

export default RiskPieChart;