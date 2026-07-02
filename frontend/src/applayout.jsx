import React from "react";
import "./index.css";

const AppLayout = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "30px",
      }}
    >
      {children}
    </div>
  );
};

export default AppLayout;