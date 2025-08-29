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
} from "@mui/material";
import {
  IconId,
  IconMail,
  IconPlayerPlay,
  IconUser,
} from "@tabler/icons-react";
import CustomOutlinedInput from "../../components/forms/theme-elements/CustomOutlinedInput";
import CustomFormLabel from "../../components/forms/theme-elements/CustomFormLabel";
import CustomSelect from "../../components/forms/theme-elements/CustomSelect";
import LoadingMessage from "./LoadingComponent";
import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";
import createStudent from "../../_mockApis/api/createStudent";

function AddStudentForm({ open, handleClose }) {
  const [student, setStudent] = useState({
    school_id: "",
    name: "",
    Flastname: "",
    Slastname: "",
    career: "",
    startPeriod: "",
    correo: "",
    gender: "",
    imms: false,
    segStatus: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const token = sessionStorage.getItem("token");

  const handleChange = e => {
    const { id, value } = e.target;
    setStudent(prevStudent => ({
      ...prevStudent,
      [id]: value,
    }));
  };

  const handleGenderChange = e => {
    setStudent(prevStudent => ({
      ...prevStudent,
      gender: e.target.value,
    }));
  };

  const handleCareerChange = e => {
    setStudent(prevStudent => ({
      ...prevStudent,
      career: e.target.value,
    }));
  };

  const handlePost = async () => {
    if (!student.correo) {
      alert("El campo de correo es obligatorio.");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await createStudent(student, token);
      setSuccess(true);
      setLoading(false);
    } catch (error) {
      setError(true);
      setLoading(false);
    }
  };

  const handleCloseDialog = () => {
    handleClose();
    setLoading(false);
    setSuccess(false);
    setError(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleCloseDialog}
      aria-labelledby="modal-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="modal-title">Agregar alumno</DialogTitle>
      <DialogContent>
        {loading ? (
          <LoadingMessage message="Guardando alumno..." />
        ) : success ? (
          <SuccessMessage message="Alumno agregado correctamente!" />
        ) : error ? (
          <ErrorMessage message="Hubo un error al guardar al alumno." />
        ) : (
          <Grid container>
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="school_id" sx={{ mt: 0 }}>
                Matrícula
              </CustomFormLabel>
              <CustomOutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconId size="20" />
                  </InputAdornment>
                }
                id="school_id"
                fullWidth
                value={student.school_id}
                onChange={handleChange}
              />
            </Grid>

            {/* Nombre */}
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="name">Nombre</CustomFormLabel>
              <CustomOutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconUser size="20" />
                  </InputAdornment>
                }
                id="name"
                fullWidth
                value={student.name}
                onChange={handleChange}
              />
            </Grid>

            {/* Apellidos */}
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="Flastname">
                Apellido paterno
              </CustomFormLabel>
              <CustomOutlinedInput
                id="Flastname"
                fullWidth
                value={student.Flastname}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="Slastname">
                Apellido materno
              </CustomFormLabel>
              <CustomOutlinedInput
                id="Slastname"
                fullWidth
                value={student.Slastname}
                onChange={handleChange}
              />
            </Grid>

            {/* Select de Carrera */}
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="career">Carrera</CustomFormLabel>
              <CustomSelect
                labelId="career-select"
                id="career"
                value={student.career}
                onChange={handleCareerChange}
                fullWidth
              >
                <MenuItem value="Lic. en Terapia Física">
                  Lic. en Terapia Física
                </MenuItem>
                <MenuItem value="Ing. Financiera">Ing. Financiera</MenuItem>
                <MenuItem value="Ing. Biomédica">Ing. Biomédica</MenuItem>
                <MenuItem value="Ing. en Software">Ing. en Software</MenuItem>
                <MenuItem value="Ing. en Biotecnología">
                  Ing. en Biotecnología
                </MenuItem>
                <MenuItem value="Lic. en Administración">
                  Lic. en Administración
                </MenuItem>
              </CustomSelect>
            </Grid>

            {/* Periodo de Inicio */}
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="startPeriod">
                Periodo de inicio
              </CustomFormLabel>
              <CustomOutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconPlayerPlay size="20" />
                  </InputAdornment>
                }
                id="startPeriod"
                fullWidth
                value={student.startPeriod}
                onChange={handleChange}
              />
            </Grid>

            {/* Correo */}
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="correo">Correo</CustomFormLabel>
              <CustomOutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconMail size="20" />
                  </InputAdornment>
                }
                id="correo"
                fullWidth
                value={student.correo}
                onChange={handleChange}
              />
            </Grid>

            {/* Select de Género */}
            <Grid item xs={12}>
              <CustomFormLabel htmlFor="gender">Género</CustomFormLabel>
              <CustomSelect
                labelId="gender-select"
                id="gender"
                value={student.gender}
                onChange={handleGenderChange}
                fullWidth
              >
                <MenuItem value="F">Femenino</MenuItem>
                <MenuItem value="M">Masculino</MenuItem>
              </CustomSelect>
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

export default AddStudentForm;
