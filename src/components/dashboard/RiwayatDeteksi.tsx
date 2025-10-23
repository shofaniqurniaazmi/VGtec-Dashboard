import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

// Interface untuk data riwayat deteksi
interface Detection {
  id: number;
  device: string;
  date: string;
  damageType: string;
  area: string;
  depth: string;
  volume: string;
  time: string;
}

// Data dummy riwayat deteksi
const detectionData: Detection[] = [
  {
    id: 1,
    device: "Drone DJI Mavic 3",
    date: "2025-10-01",
    damageType: "Jalan Bergelombang",
    area: "12 m²",
    depth: "3 cm",
    volume: "0.36 m³",
    time: "14:32",
  },
  {
    id: 2,
    device: "Kamera Jalan",
    date: "2025-10-02",
    damageType: "Lubang",
    area: "5 m²",
    depth: "7 cm",
    volume: "0.35 m³",
    time: "10:15",
  },
  {
    id: 3,
    device: "Smartphone Samsung S24",
    date: "2025-10-03",
    damageType: "Amblas",
    area: "8 m²",
    depth: "12 cm",
    volume: "0.96 m³",
    time: "09:50",
  },
  {
    id: 4,
    device: "Drone DJI Mini 2",
    date: "2025-10-04",
    damageType: "Retak Buaya",
    area: "15 m²",
    depth: "5 cm",
    volume: "0.75 m³",
    time: "16:42",
  },
];

export default function RecentOrders() {
  // Fungsi Ekspor CSV
  const exportToCSV = () => {
    const headers = [
      "Jenis Device",
      "Tanggal",
      "Jenis Kerusakan",
      "Area Kerusakan",
      "Kedalaman Rata-Rata",
      "Volume",
      "Waktu Deteksi",
    ];

    const rows = detectionData.map((item) => [
      item.device,
      item.date,
      item.damageType,
      item.area,
      item.depth,
      item.volume,
      item.time,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "riwayat_deteksi.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Riwayat Deteksi
        </h3>
        <button
          onClick={exportToCSV}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-white/[0.05]"
        >
          Ekspor CSV
        </button>
      </div>

      {/* Tabel */}
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50 dark:bg-gray-900">
            <TableRow>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Jenis Device
              </TableCell>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Tanggal
              </TableCell>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Jenis Kerusakan
              </TableCell>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Area Kerusakan
              </TableCell>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Kedalaman
              </TableCell>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Volume
              </TableCell>
              <TableCell isHeader className="py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                Waktu
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {detectionData.map((item) => (
              <TableRow
                key={item.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                <TableCell className="px-4 py-3 text-sm font-medium text-gray-800 dark:text-white/90">
                  {item.device}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {item.date}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {item.damageType}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {item.area}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {item.depth}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {item.volume}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {item.time}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
