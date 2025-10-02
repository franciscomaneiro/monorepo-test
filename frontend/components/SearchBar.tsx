"use client";
import React, { FormEvent } from "react";

interface Props {
  input: string;
  minLength: number;
  onInputChange(v: string): void;
  onSubmit(term: string): void;
}

export const SearchBar = ({
  input,
  minLength,
  onInputChange,
  onSubmit,
}: Props) => {
  function handle(e: FormEvent) {
    e.preventDefault();
    onSubmit(input.trim());
  }
  return (
    <form onSubmit={handle} style={{ marginBottom: 16 }}>
      <input
        value={input}
        onChange={(e) => onInputChange((e.target as HTMLInputElement).value)}
        placeholder={`Search movies (min ${minLength} chars)`}
        style={{ padding: 8, width: 260 }}
      />
      <button style={{ marginLeft: 8 }} type="submit">
        Search
      </button>
    </form>
  );
}
