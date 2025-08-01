import { useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "../theme";

// Data for Ads Engagement chart - simple bars with varying heights
const data = [
  { day: "01", engagement: 65 },
  { day: "02", engagement: 45 },
  { day: "03", engagement: 80 },
  { day: "04", engagement: 30 },
  { day: "05", engagement: 55 },
  { day: "06", engagement: 70 },
  { day: "07", engagement: 40 },
  { day: "08", engagement: 60 },
];

const AdsEngagementChart = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveBar
      data={data}
      keys={["engagement"]}
      indexBy="day"
      margin={{ top: 10, right: 10, bottom: 20, left: 10 }}
      padding={0.2}
      valueScale={{ type: "linear" }}
      indexScale={{ type: "band", round: true }}
      colors={["#666666"]}
      borderRadius={2}
      enableLabel={false}
      axisTop={null}
      axisRight={null}
      axisBottom={{
        tickSize: 0,
        tickPadding: 5,
        tickRotation: 0,
        legend: undefined,
      }}
      axisLeft={null}
      enableGridX={false}
      enableGridY={false}
      tooltip={({ value, indexValue }) => (
        <div style={{
          background: "#fff",
          padding: "8px 12px",
          borderRadius: "4px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          fontSize: "12px",
          fontWeight: "600"
        }}>
          Day {indexValue}: {value}%
        </div>
      )}
      theme={{
        tooltip: {
          container: {
            background: "#fff",
            color: "#111",
            fontSize: "12px",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          },
        },
      }}
      role="application"
      ariaLabel="Ads Engagement Chart"
    />
  );
};

export default AdsEngagementChart;