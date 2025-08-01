import { ResponsiveLine } from "@nivo/line";
import { useTheme } from "@mui/material";
import { tokens } from "../theme";

// Example mock data structured like your screenshot
const data = [
  {
    id: "Spendings",
    color: "#FFA500",
    data: [
      { x: "Week 01", y: 15 },
      { x: "Week 02", y: 5 },
      { x: "Week 03", y: 30 },
      { x: "Week 04", y: 20 },
      { x: "Week 05", y: 40 },
      { x: "Week 06", y: 58 },
      { x: "Week 07", y: 36 },
      { x: "Week 08", y: 16 },
      { x: "Week 09", y: 45 },
      { x: "Week 10", y: 55 },
    ],
  },
  {
    id: "Income",
    color: "#000000",
    data: [
      { x: "Week 01", y: 3 },
      { x: "Week 02", y: 8 },
      { x: "Week 03", y: 5 },
      { x: "Week 04", y: 35 },
      { x: "Week 05", y: 15 },
      { x: "Week 06", y: 20 },
      { x: "Week 07", y: 22 },
      { x: "Week 08", y: 18 },
      { x: "Week 09", y: 30 },
      { x: "Week 10", y: 28 },
    ],
  },
  {
    id: "Others",
    color: "#555555",
    data: [
      { x: "Week 01", y: 2 },
      { x: "Week 02", y: 2 },
      { x: "Week 03", y: 2 },
      { x: "Week 04", y: 30 },
      { x: "Week 05", y: 10 },
      { x: "Week 06", y: 25 },
      { x: "Week 07", y: 24 },
      { x: "Week 08", y: 20 },
      { x: "Week 09", y: 38 },
      { x: "Week 10", y: 28 },
    ],
  },
];

const LineChart = ({ isDashboard = true }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveLine
      data={data}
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
      margin={{ top: 20, right: 20, bottom: 30, left: 40 }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        stacked: false,
        min: "auto",
        max: "auto",
      }}
      curve="monotoneX"
      enableGridX={false}
      enableGridY={false}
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
      colors={({ id }) => {
        if (id === "Spendings") return "#FFA500";
        if (id === "Income") return "#000000";
        if (id === "Others") return "#555555";
        return "#ccc";
      }}
      pointSize={8}
      pointColor="#fff"
      pointBorderWidth={2}
      pointBorderColor={({ serieColor }) => serieColor}
      useMesh={true}
      legends={[
        {
          anchor: "bottom",
          direction: "row",
          justify: false,
          translateY: 40,
          itemsSpacing: 10,
          itemDirection: "left-to-right",
          itemWidth: 100,
          itemHeight: 20,
          itemOpacity: 0.85,
          symbolSize: 10,
          symbolShape: "circle",
        },
      ]}
    />
  );
};

export default LineChart;
