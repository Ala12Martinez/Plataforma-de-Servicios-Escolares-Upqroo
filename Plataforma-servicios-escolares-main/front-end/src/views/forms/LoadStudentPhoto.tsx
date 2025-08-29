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
import loadPhoto from "../../_mockApis/api/documents/postPhoto";

function LoadPhotoModal({ open, handleClose, schoolId }) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleSave = async () => {
    if (selectedFile) {
      try {
        await loadPhoto(selectedFile, schoolId);
        console.log("Foto cargada correctamente");
        handleClose();
        window.location.reload();
      } catch (error) {
        console.error("Error al cargar la foto:", error);
      }
    } else {
      console.error("No se ha seleccionado ningún archivo");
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
      <DialogTitle id="modal-title">Seleccionar foto</DialogTitle>
      <DialogContent>
        <Grid container>
          <Grid item xs={12}>
            <input
              type="file"
              accept=".jpg, .jpeg, .png"
              onChange={handleFileChange}
            />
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

export default LoadPhotoModal;
