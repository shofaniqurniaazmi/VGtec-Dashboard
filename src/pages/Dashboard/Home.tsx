import EcommerceMetrics from "../../components/dashboard/EcommerceMetrics";
import GrafikKerusakan from "../../components/dashboard/GrafikKerusakan";
import StatisticsChart from "../../components/dashboard/Laporan";
import RecentOrders from "../../components/dashboard/RiwayatDeteksi";
import DemographicCard from "../../components/dashboard/PetaKerusakan";
import PageMeta from "../../components/common/PageMeta";

export default function Home() {
  return (
    <>
      <PageMeta
        title="VGTEC Pavement Detector"
        description="This is Dashboard Page Admin for VGTEC Pavement Detector"
      />

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        
        {/* Atas kiri */}
        <div className="col-span-12 xl:col-span-7 space-y-6">
          <EcommerceMetrics />
          <GrafikKerusakan />
        </div>

        {/* Atas kanan */}
        <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div>

        {/* Tengah */}
        <div className="col-span-12">
          <StatisticsChart />
        </div>

        {/* Bawah */}
        <div className="col-span-12">
          <RecentOrders />
        </div>

      </div>
    </>
  );
}
