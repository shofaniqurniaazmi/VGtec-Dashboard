import EcommerceMetrics from "../../components/dashboard/EcommerceMetrics";
import GrafikKerusakan from "../../components/dashboard/GrafikKerusakan";
import StatisticsChart from "../../components/dashboard/Laporan";
import RecentOrders from "../../components/dashboard/RiwayatDeteksi";
import DemographicCard from "../../components/dashboard/PetaKerusakan";
import PageMeta from "../../components/common/PageMeta";
import SignIn from "../AuthPages/SignIn"; 

export default function Home() {
  return (
    <>
    
      <PageMeta
        title="VGTEC Pavement Detector"
        description="This is Dashboard Page Admin for VGTEC Pavement Detector"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <EcommerceMetrics />

          <GrafikKerusakan />
        </div>

        <div className="col-span-12">
          <StatisticsChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div>

        <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div>
      </div>
    </>
  );
}
