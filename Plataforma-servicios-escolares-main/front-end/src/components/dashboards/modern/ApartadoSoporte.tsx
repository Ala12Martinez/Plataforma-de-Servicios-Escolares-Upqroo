// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import { Typography, Fab } from "@mui/material";
import { IconMailFilled } from "@tabler/icons-react";

import DashboardCard from "../../shared/DashboardCard";
import SendEmailSupportModal from "../../../views/forms/SendEmailSupportForm";

const ApartadoSoporte = () => {
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  return (
    <>
      <DashboardCard
        title="¿Algún problema?"
        action={
          <Fab color="secondary" size="medium" onClick={handleOpenModal}>
            <IconMailFilled width={24} />
          </Fab>
        }
      >
        <Typography variant="h3" fontWeight="100" mt="-35px" fontSize="16px">
          Contácte a soporte
        </Typography>
      </DashboardCard>

      <SendEmailSupportModal
        open={openModal}
        onClose={handleCloseModal}
        studentEmail="soporte@example.com"
      />
    </>
  );
};

export default ApartadoSoporte;
