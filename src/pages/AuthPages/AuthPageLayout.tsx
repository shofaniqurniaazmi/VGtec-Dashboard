import React from "react";
import GridShape from "../../components/common/GridShape";
import { Link } from "react-router";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative p-6 bg-gradient-to-br from-teal-100 to-teal-200 z-1 sm:p-0">
      <div className="relative flex flex-col justify-center w-full h-screen lg:flex-row sm:p-0">
        {/* FORM AREA */}
        <div className="flex justify-center items-center w-full lg:w-1/2 bg-white transition-colors duration-300">
          {children}
        </div>

        {/* SIDE IMAGE / GRID SECTION */}
        <div className="items-center hidden w-full h-full lg:w-1/2 bg-[#1C545C] lg:grid">
          <div className="relative flex items-center justify-center z-1">
            <GridShape />
            <div className="flex flex-col items-center max-w-xs">
              <Link to="/" className="block mb-4">
                <img
                  width={500}
                  height={150}
                  src="/images/logo/logo.png"
                  alt="Logo"
                />
              </Link>
              <p className="text-center text-xl font-bold text-white">
                VGTec Pavement Detector
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
