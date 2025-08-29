// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import deleteDocument from "../../_mockApis/api/documents/deleteDocument";

function DeleteDocumentForm({ open, handleClose, studentId, documentType }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const token = sessionStorage.getItem("token");

  const handleDeleteDocument = async () => {
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await deleteDocument(studentId, documentType, token);
      setSuccess(true);
    } catch (err) {
      console.error("Error eliminando el documento:", err);
      setError(true);
    } finally {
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
        <LoadingMessage message="Eliminando documento..." />
      ) : success ? (
        <SuccessMessage message="Documento eliminado correctamente!" />
      ) : error ? (
        <ErrorMessage message="Hubo un error al eliminar el documento." />
      ) : (
        <DialogTitle id="modal-title">
          ¿Estás seguro de que quieres eliminar este documento?
        </DialogTitle>
      )}
      <DialogActions>
        {!loading && !success && !error && (
          <>
            <Button
              variant="contained"
              color="success"
              onClick={handleDeleteDocument}
            >
              Aceptar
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

export default DeleteDocumentForm;
