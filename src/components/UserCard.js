// src/components/UserCard.js
import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function UserCard({ user }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        height: "100%",
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(6px)",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        },
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight={600} gutterBottom color="#333">
          {user.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ✉️ {user.email}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          📞 {user.phone}
        </Typography>
        <Typography variant="body2">
          📍 {user.address.city}
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Typography
            variant="body2"
            sx={{
              fontStyle: "italic",
              color: "#555",
              fontWeight: 500,
            }}
          >
            Company: {user.company.name}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
