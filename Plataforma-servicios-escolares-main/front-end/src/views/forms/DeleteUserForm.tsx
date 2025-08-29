// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";
import deleteUser from "../../_mockApis/api/deleteUser";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";

function DeleteUserForm({ open, handleClose, user }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleDeleteUser = async () => {
    if (!user || !user.id) {
      console.error("Usuario o ID no definido");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError(false);

    const token = sessionStorage.getItem("token");

    if (!token) {
      console.error("Token de autenticación no disponible");
      setError(true);
      setLoading(false);
      return;
    }

    try {
      await deleteUser(user.id, token);
      setSuccess(true);
    } catch (err) {
      console.error("Error eliminando el usuario:", err);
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
        <LoadingMessage message="Eliminando usuario..." />
      ) : success ? (
        <SuccessMessage message="Usuario eliminado correctamente!" />
      ) : error ? (
        <ErrorMessage message="Hubo un error al eliminar al usuario." />
      ) : (
        <DialogTitle id="modal-title">
          ¿Estás seguro de que quieres eliminar el usuario?
        </DialogTitle>
      )}
      <DialogActions>
        {!loading && !success && !error && (
          <>
            <Button
              variant="contained"
              color="success"
              onClick={handleDeleteUser}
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

export default DeleteUserForm;
