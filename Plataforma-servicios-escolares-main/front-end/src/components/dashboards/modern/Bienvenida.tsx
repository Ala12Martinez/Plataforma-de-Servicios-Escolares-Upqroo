// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import { Stack, Typography, Avatar, Box } from "@mui/material";

import DashboardCard from "../../shared/DashboardCard";
import ProfileImg from "../../../assets/images/profile/user-1.jpg";

const Social = () => {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    setCurrentDate(formattedDate);
  }, []);
  return (
    <DashboardCard>
      <>
        <Stack direction="row" spacing={2}>
          <Avatar
            src={ProfileImg}
            alt={ProfileImg}
            sx={{ borderRadius: "8px", width: 70, height: 70 }}
          />
          <Box>
            <Typography variant="h5">Bienvenido!</Typography>
            <Typography variant="subtitle2" color="textSecondary">
              {currentDate}
            </Typography>
          </Box>
        </Stack>
      </>
    </DashboardCard>
  );
};

export default Social;
