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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import updateStudentStatus from "../../_mockApis/api/patchStudentStatus";

function ChangeStatusModal({ open, handleClose, schoolId }) {
  const [status, setStatus] = useState("");

  const handleStatusChange = event => {
    setStatus(event.target.value);
  };
  const token = sessionStorage.getItem("token");

  const handleSave = async () => {
    try {
      const newStatus = status === "Activo";
      await updateStudentStatus(schoolId, newStatus, token);
      console.log("Estado actualizado correctamente");
      handleClose();
      window.location.reload();
    } catch (error) {
      console.error("Error al actualizar el estado:", error);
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
      <DialogTitle id="modal-title">Cambiar situación del alumno</DialogTitle>
      <DialogContent>
        <Grid container>
          <Grid item xs={20}>
            <FormControl fullWidth>
              <InputLabel id="status-label">Estado</InputLabel>
              <Select
                labelId="status-label"
                id="status"
                value={status}
                label="Estado"
                onChange={handleStatusChange}
              >
                <MenuItem value="Activo">Activo</MenuItem>
                <MenuItem value="Inactivo">Inactivo</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" color="success" onClick={handleSave}>
          Guardar
        </Button>
        <Button onClick={handleClose} color="error">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ChangeStatusModal;
