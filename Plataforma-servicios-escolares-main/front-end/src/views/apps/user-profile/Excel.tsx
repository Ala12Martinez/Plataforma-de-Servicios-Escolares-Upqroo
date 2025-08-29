// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useRef, useState } from "react";
import { Typography, Box, Button, Grid } from "@mui/material";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import formatExcel from "../../../assets/format-excel.png";
import loadExcel from "../../../_mockApis/api/loadExcel";

const Students = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("Ninguna acción realizada");
  const [uploadStatus, setUploadStatus] = useState<string>("");
  const token = sessionStorage.getItem("token");

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setFileName(file.name);

      try {
        setUploadStatus("Enviando...");
        await loadExcel(file, token);
        setUploadStatus("Archivo cargado exitosamente");
      } catch (error) {
        console.error("Error al cargar el archivo:", error);
        setUploadStatus("Error al cargar el archivo");
      }
    }
  };

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <PageContainer title="User Profile" description="this is User Profile page">
      <Grid container spacing={3} my={10}>
        <DashboardCard title="Cargar Excel">
          <Box display={"flex"} gap={4}>
            <DashboardCard title="Selecciona un archivo">
              <Box>
                {!fileName ? "Ninguna acción realizada" : ` ${fileName}`}
                <Box mt={2}>
                  <Button
                    color="primary"
                    variant="contained"
                    onClick={handleButtonClick}
                  >
                    Cargar
                  </Button>

                  <input
                    type="file"
                    accept=".csv, .xls, .xlsx"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />
                </Box>
              </Box>
            </DashboardCard>
            <DashboardCard title="Estado">
              <Typography variant="subtitle2" color="textSecondary">
                {!fileName
                  ? "Ninguna acción realizada"
                  : uploadStatus || "Ninguna acción realizada"}
              </Typography>
            </DashboardCard>
          </Box>
        </DashboardCard>
      </Grid>
      <DashboardCard title="El excel debe tener el siguiente formato">
        <Typography variant="subtitle2" color="textSecondary">
          <img
            src={formatExcel}
            alt="Format de carga"
            style={{ width: "100%" }}
          />
        </Typography>
      </DashboardCard>
    </PageContainer>
  );
};

export default Students;
