import { Loader } from "lucide-react";
import React from "react";

export default function FsLoader({ message = "Loading..." }) {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Loader className="animate-spin" size={40} />
        <p style={{ textAlign: "center" }}>{message}</p>
      </div>
    </div>
  );
}
