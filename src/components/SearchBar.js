// src/components/SearchBar.js
import React from "react";
import TextField from "@mui/material/TextField";

export default function SearchBar({ value, onChange }) {
  return (
    <TextField
      label="Search by name"
      variant="outlined"
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ mb: 3 }}
      placeholder="Type a name (e.g., Leanne)"
    />
  );
}