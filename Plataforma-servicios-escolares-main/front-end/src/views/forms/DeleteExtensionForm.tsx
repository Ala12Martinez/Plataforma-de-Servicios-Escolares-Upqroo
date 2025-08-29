// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import deleteExtension from "../../_mockApis/api/deleteExtension";

function DeleteExtensionForm({ open, handleClose, extensionId }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const token = sessionStorage.getItem("token");

  const handleDeleteExtension = async () => {
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await deleteExtension(extensionId, token);
      setSuccess(true);
      setLoading(false);
    } catch (err) {
      console.error("Error eliminando la prorróga:", err);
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
        <LoadingMessage message="Eliminando prorróga..." />
      ) : success ? (
        <SuccessMessage message="Prorróga eliminada correctamente!" />
      ) : error ? (
        <ErrorMessage message="Hubo un error al eliminar la prorróga." />
      ) : (
        <DialogTitle id="modal-title">
          ¿Estás seguro de que quieres eliminar esta prorróga?
        </DialogTitle>
      )}
      <DialogActions>
        {!loading && !success && !error && (
          <>
            <Button
              variant="contained"
              color="success"
              onClick={handleDeleteExtension}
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

export default DeleteExtensionForm;
