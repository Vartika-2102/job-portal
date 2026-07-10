import React from "react";
import Navbar from "../Components/Common/Navbar";
import Footer from "../Components/Common/Footer";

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