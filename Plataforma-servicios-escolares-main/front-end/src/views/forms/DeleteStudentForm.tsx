// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import deleteStudent from "../../_mockApis/api/deleteStudent";
import { useNavigate } from "react-router-dom";

function DeleteStudentForm({ open, handleClose, studentId }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const handledeleteStudent = async () => {
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await deleteStudent(studentId, token);
      setSuccess(true);
      setLoading(false);
    } catch (err) {
      console.error("Error eliminando el usuario:", err);
      setError(true);
      setLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setLoading(false);
    setSuccess(false);
    setError(false);
    handleClose();
    navigate("/dashboard/students");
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
        <LoadingMessage message="Eliminando alumno..." />
      ) : success ? (
        <SuccessMessage message="Alumno eliminado correctamente!" />
      ) : error ? (
        <ErrorMessage message="Hubo un error al eliminar al alumno." />
      ) : (
        <DialogTitle id="modal-title">
          ¿Estás seguro de que quieres eliminar este alumno?
        </DialogTitle>
      )}
      <DialogActions>
        {!loading && !success && !error && (
          <>
            <Button
              variant="contained"
              color="success"
              onClick={handledeleteStudent}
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

export default DeleteStudentForm;
