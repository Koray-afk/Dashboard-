import { useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "../theme";

// Adjusted mock data (you can move this to mockData.js)
const data = [
  { month: "Jan", Income: 65, Expense: 85 },
  { month: "Feb", Income: 40, Expense: 70 },
  { month: "Mar", Income: 20, Expense: 50 },
  { month: "Apr", Income: 80, Expense: 30 },
];

const BarChart = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveBar
      data={data}
      keys={["Income", "Expense"]}
      indexBy="month"
      margin={{ top: 20, right: 40, bottom: 30, left: 30 }}
      padding={0.3}
      valueScale={{ type: "linear" }}
      indexScale={{ type: "band", round: true }}
      colors={({ id }) =>
        id === "Income" ? "#7E22CE" : id === "Expense" ? "#EF4444" : "#ccc"
      }
      borderRadius={3}
      enableLabel={false}
      axisTop={null}
      axisRight={null}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: undefined,
      }}
      axisLeft={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: undefined,
      }}
      tooltip={({ id, value, indexValue }) => (
        <strong style={{ fontSize: 14 }}>
          {id}: ${value} <br /> Month: {indexValue}
        </strong>
      )}
      theme={{
        axis: {
          domain: {
            line: {
              stroke: colors.grey[100],
            },
          },
          ticks: {
            line: {
              stroke: colors.grey[100],
              strokeWidth: 1,
            },
            text: {
              fill: colors.grey[100],
            },
          },
        },
        legends: {
          text: {
            fill: colors.grey[100],
          },
        },
        tooltip: {
          container: {
            background: "#fff",
            color: "#111",
            fontSize: "13px",
            borderRadius: "4px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          },
        },
      }}
      legends={[
        {
          dataFrom: "keys",
          anchor: "bottom-right",
          direction: "column",
          translateX: 80,
          itemWidth: 80,
          itemHeight: 20,
          itemDirection: "left-to-right",
          symbolSize: 14,
          effects: [
            {
              on: "hover",
              style: {
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
      role="application"
      ariaLabel="Income vs Expense Bar Chart"
    />
  );
};

export default BarChart;
