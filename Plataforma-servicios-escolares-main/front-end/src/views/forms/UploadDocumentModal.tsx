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
} from "@mui/material";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import uploadDocument from "../../_mockApis/api/documents/postDocument";

function UploadDocumentModal({ open, handleClose, studentId, documentType }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const token = sessionStorage.getItem("token");

  const handleFileChange = event => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Por favor, selecciona un archivo");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await uploadDocument(studentId, documentType, file, token);
      setSuccess(true);
      setLoading(false);
    } catch (error) {
      console.error("Error al cargar el documento:", error);
      setError(true);
      setLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setLoading(false);
    setSuccess(false);
    setError(false);
    handleClose();
    window.location.reload();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      maxWidth="sm"
      fullWidth
    >
      {loading ? (
        <LoadingMessage message="Cargando documento..." />
      ) : success ? (
        <SuccessMessage message="Documento cargado correctamente!" />
      ) : error ? (
        <ErrorMessage message="Hubo un error al cargar el documento." />
      ) : (
        <>
          <DialogTitle id="modal-title">Cargar Documento</DialogTitle>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <input
                  type="file"
                  accept=".pdf, .jpeg, .jpg"
                  onChange={handleFileChange}
                />
              </Grid>
            </Grid>
          </DialogContent>
        </>
      )}
      <DialogActions>
        {!loading && !success && !error && (
          <>
            <Button variant="contained" color="success" onClick={handleSubmit}>
              Guardar
            </Button>
            <Button onClick={handleClose} color="error">
              Cancelar
            </Button>
          </>
        )}
        {(success || error) && (
          <Button onClick={handleCloseDialog} color="primary">
            Cerrar
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

export default UploadDocumentModal;
