// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
} from "@mui/material";
import uploadExtension from "../../_mockApis/api/postExtension";

function LoadExtensionModal({ open, handleClose, studentId }) {
  const [expirationDate, setExpirationDate] = useState("");
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(false);
  const token = sessionStorage.getItem("token");

  const handleDateChange = event => {
    setExpirationDate(event.target.value);
  };

  const handleFileChange = event => {
    if (event.target.files && event.target.files[0]) {
      setDocument(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!document || !expirationDate) {
      alert("Por favor, selecciona un archivo y una fecha de expiración.");
      return;
    }

    const dataToSubmit = {
      student: studentId,
      expirationDate,
      documentUrl: document,
    };

    setLoading(true);
    try {
      await uploadExtension(dataToSubmit, token);
      handleClose();
      window.location.reload();
    } catch (error) {
      console.error("Error al cargar la prórroga:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="modal-title">Seleccionar prórroga</DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <br />
            <TextField
              label="Fecha de Expiración"
              type="date"
              fullWidth
              value={expirationDate}
              onChange={handleDateChange}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <input
              type="file"
              accept=".pdf, .jpeg, .jpg"
              onChange={handleFileChange}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          color="success"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar"}
        </Button>
        <Button onClick={handleClose} color="error">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default LoadExtensionModal;
