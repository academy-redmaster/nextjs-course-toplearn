"use client";
import React from "react";

const GlobalError = ({ error, reset }) => {
  return (
    <html>
      <body>
        <h1>Global error - {error.message} </h1>
      </body>
    </html>
  );
};

export default GlobalError;
