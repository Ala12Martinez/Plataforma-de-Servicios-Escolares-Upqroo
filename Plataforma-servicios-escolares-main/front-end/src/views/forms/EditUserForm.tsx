// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  InputAdornment,
  Grid,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import { IconMail } from "@tabler/icons-react";
import CustomOutlinedInput from "../../components/forms/theme-elements/CustomOutlinedInput";
import CustomFormLabel from "../../components/forms/theme-elements/CustomFormLabel";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import { updateUser } from "../../_mockApis/api/users/patchUser";

function EditUserForm({ open, handleClose, user, onUserUpdated }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (user) {
      // Asegúrate de que user no sea null
      setEmail(user.email || "");
      setRole(user.role || "");
    }
  }, [user]);

  const handleSave = async () => {
    if (!user || !user.id) {
      console.error("Usuario o ID del usuario no definidos");
      return;
    }
    setLoading(true);
    setSuccess(false);
    setError(false);

    const updatedUser = {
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
      const result = await updateUser(token, user.id, updatedUser);
      setSuccess(true);
      onUserUpdated(result);
      handleClose();
    } catch (error) {
      console.error("Error actualizando el usuario:", error);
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
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="modal-title">Editar usuario</DialogTitle>
      <DialogContent>
        {loading ? (
          <LoadingMessage message="Guardando usuario..." />
        ) : success ? (
          <SuccessMessage message="Usuario actualizado correctamente!" />
        ) : error ? (
          <ErrorMessage message="Hubo un error al guardar el usuario." />
        ) : (
          <Grid container spacing={2}>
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
            <Button variant="contained" color="success" onClick={handleSave}>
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

export default EditUserForm;
