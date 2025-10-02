"use client";
interface Props {
  page: number;
  totalPages: number;
  onChange(p: number): void;
}
export const Pagination = ({ page, totalPages, onChange }: Props) => {
  if (totalPages <= 1) return null;
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        marginTop: 32,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>
        Prev
      </button>
      <span style={{ opacity: 0.8 }}>
        Page {page} / {totalPages}
      </span>
      <button disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
