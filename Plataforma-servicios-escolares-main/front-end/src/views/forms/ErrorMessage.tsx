import React from "react";
import { Typography, Box } from "@mui/material";
import { ErrorOutline } from "@mui/icons-material";

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" color="red">
      <ErrorOutline fontSize="large" />
      <Typography variant="h6" sx={{ mt: 2 }}>
        {message}
      </Typography>
    </Box>
  );
};

export default ErrorMessage;
