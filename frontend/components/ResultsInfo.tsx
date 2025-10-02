"use client";
import React from "react";
interface Props {
  show: boolean;
  total: number;
  page: number;
  pageCount: number;
  currentCount: number;
}
export const ResultsInfo = ({
  show,
  total,
  page,
  pageCount,
  currentCount,
}: Props) => {
  if (!show) return null;
  return (
    <p style={{ margin: "8px 0", opacity: 0.8 }}>
      {total > 0
        ? `Showing ${currentCount} of ${total} results (page ${page}${pageCount ? ` / ${pageCount}` : ""})`
        : "No results"}
    </p>
  );
}
