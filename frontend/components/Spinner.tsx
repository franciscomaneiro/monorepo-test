"use client";
import React from "react";
export const Spinner = () => {
  return (
    <div
      style={{
        display: "inline-block",
        width: 32,
        height: 32,
        border: "4px solid #2d3a44",
        borderTop: "4px solid #4fa3ff",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }}
    />
  );
}
