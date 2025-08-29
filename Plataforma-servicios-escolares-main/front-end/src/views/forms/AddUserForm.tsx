// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  InputAdornment,
  Grid,
  MenuItem,
  Select,
  FormControl,
} from "@mui/material";
import { IconMail } from "@tabler/icons-react";
import CustomOutlinedInput from "../../components/forms/theme-elements/CustomOutlinedInput";
import CustomFormLabel from "../../components/forms/theme-elements/CustomFormLabel";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import createUser from "../../_mockApis/api/users/createUser";

function AddUserForm({ open, handleClose }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handlePost = async () => {
    setLoading(true);
    setSuccess(false);
    setError(false);

    const newUser = {
      email,
      role,
    };

    const token = sessionStorage.getItem("token");

    if (!token) {
      console.error("Token de autenticación no disponible");
      setError(true);
      setLoading(false);
      return;
    }

    try {
      await createUser(newUser, token);
      setSuccess(true);
      setLoading(false);
    } catch (error) {
      setError(true);
      setLoading(false);
    }
  };

  const handleCloseDialog = () => {
    handleClose();
    window.location.reload();
    setLoading(false);
    setSuccess(false);
    setError(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="modal-title">Agregar usuario</DialogTitle>
      <DialogContent>
        {loading ? (
          <LoadingMessage message="Guardando usuario..." />
        ) : success ? (
          <SuccessMessage message="Usuario agregado correctamente!" />
        ) : error ? (
          <ErrorMessage message="Hubo un error al guardar al usuario." />
        ) : (
          <Grid container>
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="email" sx={{ mt: 0 }}>
                Correo
              </CustomFormLabel>
            </Grid>
            <Grid item xs={12}>
              <CustomOutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconMail size="20" />
                  </InputAdornment>
                }
                id="email"
                placeholder=""
                fullWidth
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomFormLabel htmlFor="role">Rol</CustomFormLabel>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <Select
                  labelId="role-select-label"
                  id="role"
                  value={role}
                  label="Rol"
                  onChange={e => setRole(e.target.value)}
                >
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        )}
      </DialogContent>
      <DialogActions>
        {!loading && !success && !error && (
          <>
            <Button variant="contained" color="success" onClick={handlePost}>
              Guardar
            </Button>
            <Button onClick={handleCloseDialog} color="error">
              Cerrar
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

export default AddUserForm;
