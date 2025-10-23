import { useState } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import ChartTab from "../common/ChartTab";

export default function LaporanChart() {
  const [mode, setMode] = useState<"monthly" | "quarterly" | "yearly">("monthly");

  const categories: Record<string, string[]> = {
    monthly: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    quarterly: ["Q1","Q2","Q3","Q4"],
    yearly: ["2021","2022","2023","2024"],
  };

  const seriesData: Record<string, any[]> = {
    monthly: [
      { name: "Berlubang", data: [100,190,170,160,175,165,170,205,230,210,240,35] },
      { name: "Retak Buaya", data: [40,30,50,40,55,40,70,100,110,120,150,140] },
      { name: "Amblas", data: [0,190,170,160,175,165,170,205,230,210,240,235] },
      { name: "Bergelombang", data: [190,30,0,40,55,40,70,100,110,120,10,0] },
    ],
    quarterly: [
      { name: "Berlubang", data: [520, 540, 645, 485] },
      { name: "Retak Buaya", data: [120, 195, 330, 420] },
      { name: "Amblas", data: [540, 510, 690, 610] },
      { name: "Bergelombang", data: [260, 230, 280, 210] },
    ],
    yearly: [
      { name: "Berlubang", data: [2000, 2200, 2500, 2700] },
      { name: "Retak Buaya", data: [800, 1000, 1200, 1500] },
      { name: "Amblas", data: [1800, 2100, 2400, 2600] },
      { name: "Bergelombang", data: [900, 1100, 1000, 1300] },
    ],
  };

  const options: ApexOptions = {
    legend: { show: false },
    colors: ["#14B8A6"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 310,
      type: "line",
      toolbar: { show: false },
    },
    stroke: { curve: "straight", width: [2, 2, 2, 2] },
    fill: { type: "gradient", gradient: { opacityFrom: 0.55, opacityTo: 0 } },
    markers: { size: 0, strokeColors: "#fff", strokeWidth: 2, hover: { size: 6 } },
    grid: {
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
    xaxis: {
      type: "category",
      categories: categories[mode],
      axisBorder: { show: false },
      axisTicks: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: {
      labels: { style: { fontSize: "12px", colors: ["#6B7280"] } },
    },
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex flex-col gap-5 mb-4 sm:flex-row sm:justify-between">
        {/* Kiri: Judul + Legend */}
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Laporan Masuk
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Data kerusakan jalan
          </p>
        </div>

        {/* Kanan: ChartTab */}
        <div className="flex items-start w-full gap-3 sm:justify-end">
          <ChartTab onChange={setMode} value={mode} />
        </div>
      </div>

      {/* Chart */}
      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="w-full min-w-0">
          <Chart options={options} series={seriesData[mode]} type="area" height={310} />
        </div>
      </div>
    </div>
  );
}
