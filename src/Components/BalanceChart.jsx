import { useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "../theme";

// Data for Balance chart - small orange bars
const data = [
  { week: "01", balance: 45 },
  { week: "02", balance: 60 },
  { week: "03", balance: 35 },
  { week: "04", balance: 80 },
  { week: "05", balance: 55 },
];

const BalanceChart = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveBar
      data={data}
      keys={["balance"]}
      indexBy="week"
      margin={{ top: 5, right: 5, bottom: 15, left: 5 }}
      padding={0.3}
      valueScale={{ type: "linear" }}
      indexScale={{ type: "band", round: true }}
      colors={["#FFA500"]}
      borderRadius={2}
      enableLabel={false}
      axisTop={null}
      axisRight={null}
      axisBottom={{
        tickSize: 0,
        tickPadding: 3,
        tickRotation: 0,
        legend: undefined,
      }}
      axisLeft={null}
      enableGridX={false}
      enableGridY={false}
      tooltip={({ value, indexValue }) => (
        <div style={{
          background: "#fff",
          padding: "6px 10px",
          borderRadius: "4px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          fontSize: "11px",
          fontWeight: "600"
        }}>
          Week {indexValue}: ${value}
        </div>
      )}
      theme={{
        tooltip: {
          container: {
            background: "#fff",
            color: "#111",
            fontSize: "11px",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          },
        },
      }}
      role="application"
      ariaLabel="Balance Chart"
    />
  );
};

export default BalanceChart;