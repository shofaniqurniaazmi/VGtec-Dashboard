import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

export default function GrafikKerusakan() {
  const options: ApexOptions = {
    colors: ["#1c545c"], 
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "39%",
        borderRadius: 5,
        borderRadiusApplication: "end",
        distributed: false, // penting: false biar semua batang 1 warna
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 4, colors: ["transparent"] },
    xaxis: {
      categories: ["Berlubang", "Retak Buaya", "Amblas", "Bergelombang"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#9CA3AF", fontSize: "12px" } },
    },
    legend: { show: false },
    yaxis: { title: { text: undefined } },
    grid: { yaxis: { lines: { show: true } } },
    fill: { opacity: 1 },
    tooltip: {
      x: { show: true },
      y: { formatter: (val: number) => `${val}` },
    },
  };

  const series = [
    {
      name: "Jumlah Kerusakan",
      data: [168, 385, 201, 298],
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6 w-full">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Grafik Kerusakan Berdasarkan Kategori
        </h3>
      </div>

      {/* Chart full width */}
      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="w-full min-w-0">
          <Chart options={options} series={series} type="bar" height={260} width="100%" />
        </div>
      </div>
    </div>
  );
}
