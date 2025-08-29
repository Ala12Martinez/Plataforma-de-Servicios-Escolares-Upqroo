import React from "react";
import { CircularProgress, Typography, Box } from "@mui/material";

interface LoadingMessageProps {
  message: string;
}

const LoadingMessage: React.FC<LoadingMessageProps> = ({ message }) => {
  return (
    <Box display="flex" flexDirection="column" alignItems="center">
      <CircularProgress />
      <Typography variant="h6" sx={{ mt: 2 }}>
        {message}
      </Typography>
    </Box>
  );
};

export default LoadingMessage;
