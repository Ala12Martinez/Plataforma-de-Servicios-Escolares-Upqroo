import React from "react";
import { Typography, Box } from "@mui/material";
import { CheckCircleOutline } from "@mui/icons-material";

interface SuccessMessageProps {
  message: string;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ message }) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      color="green"
    >
      <CheckCircleOutline fontSize="large" />
      <Typography variant="h6" sx={{ mt: 2 }}>
        {message}
      </Typography>
    </Box>
  );
};

export default SuccessMessage;
