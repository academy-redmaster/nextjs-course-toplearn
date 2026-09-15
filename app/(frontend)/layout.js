import Footer from "@/components/footer";
import NavigationBar from "@/components/navbar";
import React from "react";

const FrontEndRootLayout = ({ children }) => {
  return (
    <>
      <NavigationBar />
      {children}
      <Footer />
    </>
  );
};

export default FrontEndRootLayout;
