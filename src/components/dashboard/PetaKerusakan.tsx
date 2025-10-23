// src/components/charts/DemographicCard.tsx
import { useState } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

export default function DemographicCard() {
  const [isOpen, setIsOpen] = useState(false);

  // Koordinat beberapa titik kerusakan di Banyuwangi (contoh dummy)
  const damagePoints = [
    {
      id: 1,
      type: "Jalan Berlubang",
      position: { lat: -8.2205, lng: 114.3675 },
      color: "red",
    },
    {
      id: 2,
      type: "Jalan Bergelombang",
      position: { lat: -8.2231, lng: 114.3710 },
      color: "orange",
    },
    {
      id: 3,
      type: "Retak Buaya",
      position: { lat: -8.2170, lng: 114.3655 },
      color: "blue",
    },
  ];

  const containerStyle = {
    width: "100%",
    height: "212px",
    borderRadius: "12px",
  };

  // Center otomatis ambil titik pertama
  const center = damagePoints[0].position;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Peta Kerusakan Jalan
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Lokasi kerusakan di wilayah Banyuwangi
          </p>
        </div>
      </div>

      {/* Google Maps dengan marker banyak titik */}
      <div className="px-4 py-6 my-6 overflow-hidden border border-gray-200 rounded-2xl dark:border-gray-800 sm:px-6">
        <LoadScript
          googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_KEY as string}
        >
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={13}
          >
            {damagePoints.map((point) => (
              <Marker
                key={point.id}
                position={point.position}
                label={{
                  text: point.type,
                  color: point.color,
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              />
            ))}
          </GoogleMap>
        </LoadScript>
      </div>

      <div className="space-y-2">
        <p className="text-gray-600 text-theme-sm">📍 Titik kerusakan jalan:</p>
        <ul className="text-gray-600 text-theme-sm list-disc ml-6">
          {damagePoints.map((point) => (
            <li key={point.id}>
              {point.type} – lat: {point.position.lat}, lng:{" "}
              {point.position.lng}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
