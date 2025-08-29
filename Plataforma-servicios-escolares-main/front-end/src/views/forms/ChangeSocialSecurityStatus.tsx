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
import updateStudentImms from "../../_mockApis/api/patchStudentIMSSStatus";

function ChangeSocialSecurityStatusModal({ open, handleClose, schoolId }) {
  const [status, setStatus] = useState("");

  const handleStatusChange = event => {
    setStatus(event.target.value);
  };

  const token = sessionStorage.getItem("token");

  const handleSave = async () => {
    try {
      const immsStatus = status === "Vigente";
      await updateStudentImms(schoolId, immsStatus, token);
      console.log("Estado de IMSS actualizado correctamente");
      handleClose();
      window.location.reload();
    } catch (error) {
      console.error("Error al actualizar el estado de IMSS:", error);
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
      <DialogTitle id="modal-title">
        Cambiar situación del seguro social del alumno
      </DialogTitle>
      <DialogContent>
        <Grid container>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel id="status-label">Estado</InputLabel>
              <Select
                labelId="status-label"
                id="status"
                value={status}
                label="Estado"
                onChange={handleStatusChange}
              >
                <MenuItem value="Vigente">Vigente</MenuItem>
                <MenuItem value="Sin Seguro">Sin Seguro</MenuItem>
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

export default ChangeSocialSecurityStatusModal;
