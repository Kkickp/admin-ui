import { useContext } from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { ThemeContext } from "../../context/themeContext";

const chartSetting = {
  height: 300,
  yAxis: [
    {
      disableTicks: true,
      disableLine: true,
      width: 50,
    },
  ],
  grid: {
    horizontal: true,
  },
  sx: {
    ["& .MuiChartsAxis-left .MuiChartsAxis-tickLabel"]: {
      fill: "#9F9F9F",
    },
    ["& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel"]: {
      fill: "#9F9F9F",
    },
  },
};

export default function BarsDataset(props) {
  const { dataset } = props;
  const { theme } = useContext(ThemeContext);

  const seriesWithTheme = dataset.series.map((item) =>
    item.dataKey === "amountLastWeek" ? { ...item, color: theme.color } : item
  );

  return (
    <BarChart
      dataset={dataset.data}
      xAxis={[
        {
          scaleType: "band",
          dataKey: dataset.dataKey,
          categoryGapRatio: 0.5,
        },
      ]}
      series={seriesWithTheme}
      {...chartSetting}
    />
  );
}
