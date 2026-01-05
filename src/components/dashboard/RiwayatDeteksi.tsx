import { useEffect, useState } from "react";
import { supabase } from "../../supabase/supabase_client";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

interface Detection {
  id: number;
  class: string;
  confidence: number;
  latitude: number;
  longitude: number;
  image_path: string;
  timestamp: string;
  width_cm: number;
  depth_cm: number;
}

export default function RiwayatDeteksi() {
  const [detectionData, setDetectionData] = useState<Detection[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const fetchDetections = async () => {
    const { data, error } = await supabase
      .from("detections")
      .select("*")
      .order("timestamp", { ascending: false });

    if (error) console.error(error);
    else setDetectionData(data);

    setLoading(false);
  };

  useEffect(() => {
    fetchDetections();
  }, []);

  const exportCSV = () => {
    const headers = [
      "ID",
      "Jenis Kerusakan",
      "Confidence",
      "Latitude",
      "Longitude",
      "Timestamp",
      "Lebar (cm)",
      "Kedalaman (cm)",
      "Gambar",
    ];

    const rows = detectionData.map((item) => [
      item.id,
      item.class,
      item.confidence,
      item.latitude,
      item.longitude,
      item.timestamp,
      item.width_cm,
      item.depth_cm / 100, 
      item.image_path,
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "riwayat_deteksi.csv";
    link.click();
  };

  if (loading) {
    return (
      <p className="text-center py-6 text-gray-500">
        Memuat data riwayat deteksi...
      </p>
    );
  }

  const displayedRows = showAll ? detectionData : detectionData.slice(0, 25);

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      {/* HEADER */}
      <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Riwayat Deteksi
        </h3>

        <button
  onClick={exportCSV}
  className="px-4 py-2 text-sm font-medium bg-[#1c545c] hover:bg-[#17484e] text-white rounded-lg"
>
  Export CSV
</button>

      </div>

      {/* TABLE RESPONSIVE */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-max mx-auto p-2">
          <Table className="text-center">
            <TableHeader className="bg-gray-50 dark:bg-gray-900">
              <TableRow>
                <TableCell isHeader>Jenis Kerusakan</TableCell>
                <TableCell isHeader>Confidence</TableCell>
                <TableCell isHeader>Timestamp</TableCell>
                <TableCell isHeader>Lat</TableCell>
                <TableCell isHeader>Long</TableCell>
                <TableCell isHeader>Lebar (cm)</TableCell>
                <TableCell isHeader>Kedalaman (cm)</TableCell>
                <TableCell isHeader>Gambar</TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
              {displayedRows.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.class}</TableCell>
                  <TableCell>{(item.confidence * 100).toFixed(1)}%</TableCell>
                  <TableCell>
                    {new Date(item.timestamp).toLocaleString("id-ID")}
                  </TableCell>
                  <TableCell>{item.latitude.toFixed(6)}</TableCell>
                  <TableCell>{item.longitude.toFixed(6)}</TableCell>
                  <TableCell>{item.width_cm ?? "-"}</TableCell>
                  <TableCell>
                    {item.depth_cm ? (item.depth_cm / 100).toFixed(2) : "-"}
                  </TableCell>
                  <TableCell>
                    {item.image_path ? (
                      <a
                        href={item.image_path}
                        target="_blank"
                        className="text-blue-500 underline"
                      >
                        Lihat
                      </a>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* BUTTON SHOW MORE */}
      {!showAll && detectionData.length > 25 && (
        <div className="text-center py-4">
          <button
            onClick={() => setShowAll(true)}
            className="px-4 py-2 text-sm font-medium bg-[#1c545c] hover:bg-[#17484e] text-white rounded-lg"
          >
            Tampilkan lagi
          </button>
        </div>
      )}
    </div>
  );
}
