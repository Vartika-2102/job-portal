import React from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "80vh",
          padding: "20px",
          background: "#f8fafc",
        }}
      >
        {children}
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;