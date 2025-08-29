// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import {
  Grid,
  Box,
  Typography,
  Button,
  Avatar,
  Stack,
  CardMedia,
  styled,
  CircularProgress,
} from "@mui/material";
import profilecover from "src/assets/images/backgrounds/profilebg.jpg";
import userimg from "src/assets/images/profile/user-1.jpg";
import { IconFileDescription, IconUserCheck } from "@tabler/icons-react";
import BlankCard from "../../../components/shared/BlankCard.tsx";
import LoadExtensionModal from "../../forms/LoadStudentExtension";
import ChangeStatusModal from "../../forms/ChangeStudentStatus";
import ChangeSocialSecurityStatusModal from "../../forms/ChangeSocialSecurityStatus";
import getOneStudent from "../../../_mockApis/api/getOneStudent.ts";
import { useParams } from "react-router-dom";
import { formatDate } from "../../../utils/formatDate.ts";
import DeleteExtensionForm from "../../forms/DeleteExtensionForm";
import DeleteStudentForm from "../../forms/DeleteStudentForm";
import { formatPeriod } from "../../../utils/formatPeriod.ts";
import SendEmailModal from "../../forms/SendEmailForm.tsx";

const ProfileBanner = () => {
  const ProfileImage = styled(Box)(() => ({
    backgroundImage: "linear-gradient(#50b2fc,#f44c66)",
    borderRadius: "50%",
    width: "110px",
    height: "110px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
  }));

  const [student, setStudent] = useState(null);
  const { studentId } = useParams();
  const [openAddExtension, setOpenAddExtension] = useState(false);
  const [openDeleteExtension, setOpenDeleteExtension] = useState(false);
  const [openDeleteStudent, setOpenDeleteStudent] = useState(false);
  const [openChangeSituation, setOpenChangeSituation] = useState(false);
  const [
    openChangeSocialSecuritySituation,
    setOpenChangeSocialSecuritySituation,
  ] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openEmailModal, setOpenEmailModal] = useState(false);
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const fetchedStudent = await getOneStudent(studentId, token);
        setStudent(fetchedStudent);
        setLoading(false);
      } catch (error) {
        setError("Error al cargar la información del alumno");
        setLoading(false);
      }
    };

    fetchStudent();
  }, [studentId]);

  console.log(student);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (!student) {
    return <Typography>No se encontró información del alumno</Typography>;
  }

  const handleOpenDeleteStudentModal = () => {
    setOpenDeleteStudent(true);
  };

  const handleCloseDeleteStudentModal = () => {
    setOpenDeleteStudent(false);
  };

  const handleOpenDeleteExtensionModal = () => {
    setOpenDeleteExtension(true);
  };

  const handleCloseDeleteExtensionModal = () => {
    setOpenDeleteExtension(false);
  };

  const handleOpenAddExtensionModal = () => {
    setOpenAddExtension(true);
  };

  const handleCloseAddExtensionModal = () => {
    setOpenAddExtension(false);
  };

  const handleOpenChangeSituationModal = () => {
    setOpenChangeSituation(true);
  };

  const handleCloseChangeSituationModal = () => {
    setOpenChangeSituation(false);
  };

  const handleOpenChangeSocialSecuritySituationModal = () => {
    setOpenChangeSocialSecuritySituation(true);
  };

  const handleCloseChangeSocialSecuritySituationModal = () => {
    setOpenChangeSocialSecuritySituation(false);
  };

  const handleOpenEmailModal = () => setOpenEmailModal(true);
  const handleCloseEmailModal = () => setOpenEmailModal(false);

  const handleViewDocument = () => {
    if (student.extension && student.extension.documentUrl) {
      const documentUrl = `http://localhost:3000/${student.extension.documentUrl.replace(
        /\\/g,
        "/"
      )}`;
      window.open(documentUrl, "_blank");
    } else {
      console.error("No se encontró la URL del documento de la prórroga");
    }
  };

  return (
    <>
      <BlankCard>
        <CardMedia
          component="img"
          image={profilecover}
          alt={profilecover}
          width="100%"
          height={250}
        />
        <Grid container spacing={0} justifyContent="center" alignItems="center">
          <Grid
            item
            lg={4}
            sm={12}
            md={5}
            xs={12}
            sx={{ order: { xs: "2", sm: "2", lg: "1" } }}
          >
            <Stack
              direction="row"
              textAlign="center"
              justifyContent="space-between"
              gap={20}
              m={2}
            >
              <Box ml={10}>
                <Typography color="text.secondary">
                  <IconFileDescription width="20" />
                </Typography>
                <Typography variant="h4" fontWeight="600">
                  {student.extension ? "Si" : "No"}
                </Typography>
                <Typography color="textSecondary" variant="h6" fontWeight={400}>
                  Prórroga
                </Typography>
              </Box>
              <Box>
                <Typography color="text.secondary">
                  <IconUserCheck width="20" />
                </Typography>
                <Typography variant="h4" fontWeight="700">
                  {student.documento
                    ? student.documento.status == "PENDING"
                      ? "No"
                      : "Si"
                    : "No"}
                </Typography>
                <Typography color="textSecondary" variant="h6" fontWeight={400}>
                  Completo
                </Typography>
              </Box>
            </Stack>
          </Grid>
          <Grid
            item
            lg={4}
            sm={12}
            xs={12}
            sx={{ order: { xs: "1", sm: "1", lg: "2" } }}
          >
            <Box
              display="flex"
              alignItems="center"
              textAlign="center"
              justifyContent="center"
              sx={{ mt: "-120px" }}
            >
              <Box>
                <ProfileImage>
                  <Avatar
                    src={userimg}
                    alt={userimg}
                    sx={{
                      borderRadius: "50%",
                      width: "100px",
                      height: "100px",
                      border: "4px solid #fff",
                    }}
                  />
                </ProfileImage>
                <Box mt={1}>
                  <Typography fontWeight={600} mt={3} variant="h5">
                    {student.name} {student.Flastname} {student.Slastname}
                  </Typography>
                  <Typography
                    color="textSecondary"
                    variant="h6"
                    fontWeight={500}
                  >
                    {student.school_id}
                  </Typography>
                  <Typography
                    color="textSecondary"
                    variant="h6"
                    fontWeight={400}
                  >
                    {student.career}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            lg={4}
            sm={12}
            xs={12}
            sx={{ order: { xs: "3", sm: "3", lg: "3" } }}
          >
            <Stack
              direction={"row"}
              gap={1}
              alignItems="center"
              justifyContent="center"
              my={8}
              mr={10}
              mt={10}
            >
              <Button
                color="primary"
                variant="contained"
                onClick={handleOpenEmailModal}
              >
                Enviar correo
              </Button>
              <Button
                color="error"
                variant="contained"
                onClick={handleOpenDeleteStudentModal}
              >
                Eliminar alumno
              </Button>
            </Stack>
          </Grid>
        </Grid>
        <Box
          mt={1}
          sx={{ mt: 1, backgroundColor: theme => theme.palette.grey[100] }}
          height={60}
        >
          <Box
            justifyContent={"space-evenly"}
            display="flex"
            sx={{ overflow: "auto", width: { xs: "333px", sm: "auto" } }}
            height={60}
          >
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={2}
            >
              <h3>Periodo de ingreso: </h3>
              <div>
                <h3>{formatPeriod(student.startPeriod)}</h3>
              </div>
            </Stack>
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={2}
            >
              <h3>Género: </h3>
              <div>
                <h3>{student.gender === "F" ? "Femenino" : "Masculino"}</h3>
              </div>
            </Stack>
          </Box>
        </Box>
        <Box
          mt={1}
          sx={{ mt: 1, backgroundColor: theme => theme.palette.grey[100] }}
          height={60}
        >
          <Box
            justifyContent={"space-evenly"}
            display="flex"
            sx={{ overflow: "auto", width: { xs: "333px", sm: "auto" } }}
            height={60}
          >
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={2}
            >
              <h3>Situación del alumno: </h3>
              <div>
                <h3>{student.status ? "Activo" : "Inactivo"}</h3>
              </div>
            </Stack>
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={2}
            >
              <Button
                color="primary"
                variant="contained"
                onClick={handleOpenChangeSituationModal}
              >
                Cambiar estado
              </Button>
            </Stack>
          </Box>
        </Box>
        <Box
          mt={1}
          sx={{ mt: 1, backgroundColor: theme => theme.palette.grey[100] }}
          height={60}
        >
          <Box
            justifyContent={"space-evenly"}
            display="flex"
            sx={{ overflow: "auto", width: { xs: "333px", sm: "auto" } }}
            height={60}
          >
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={2}
            >
              <h3>Seguro Social: </h3>
              <div>
                <h3>{student.imms ? "Vigente" : "Sin seguro"}</h3>
              </div>
            </Stack>
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={2}
            >
              <Button
                color="primary"
                variant="contained"
                onClick={handleOpenChangeSocialSecuritySituationModal}
              >
                Cambiar estado
              </Button>
            </Stack>
          </Box>
        </Box>
        <Box
          mt={1}
          sx={{ mt: 1, backgroundColor: theme => theme.palette.grey[100] }}
          height={60}
        >
          <Box
            justifyContent={"space-evenly"}
            display="flex"
            sx={{ overflow: "auto", width: { xs: "333px", sm: "auto" } }}
            height={60}
          >
            <Stack
              direction={"row"}
              gap={2}
              alignItems="center"
              justifyContent="center"
              my={0}
            >
              {student.extension ? (
                <>
                  <Button
                    color="primary"
                    variant="contained"
                    onClick={handleViewDocument}
                  >
                    Ver documento
                  </Button>
                  <Button
                    color="error"
                    variant="contained"
                    onClick={handleOpenDeleteExtensionModal}
                  >
                    Eliminar documento
                  </Button>
                </>
              ) : (
                <Button
                  color="primary"
                  variant="contained"
                  onClick={handleOpenAddExtensionModal}
                >
                  Cargar prórroga
                </Button>
              )}
            </Stack>
            {student.extension && (
              <>
                <Stack
                  direction={"row"}
                  gap={2}
                  alignItems="center"
                  justifyContent="center"
                  my={2}
                >
                  <h3>
                    Estado:{" "}
                    {student.extension.status == "ACTIVE"
                      ? "Vigente"
                      : "Vencida"}
                  </h3>
                </Stack>
                <Stack
                  direction={"row"}
                  gap={2}
                  alignItems="center"
                  justifyContent="center"
                  my={2}
                >
                  <h3>
                    Vigente hasta:{" "}
                    {formatDate(student.extension.expirationDate)}
                  </h3>
                </Stack>
              </>
            )}
          </Box>
        </Box>
        <LoadExtensionModal
          open={openAddExtension}
          handleClose={handleCloseAddExtensionModal}
          studentId={student.school_id}
        />
        <ChangeStatusModal
          open={openChangeSituation}
          handleClose={handleCloseChangeSituationModal}
          schoolId={student.school_id}
        />
        <ChangeSocialSecurityStatusModal
          open={openChangeSocialSecuritySituation}
          handleClose={handleCloseChangeSocialSecuritySituationModal}
          schoolId={student.school_id}
        />
        <SendEmailModal
          open={openEmailModal}
          onClose={handleCloseEmailModal}
          studentEmail={student.correo}
        />
        <DeleteStudentForm
          open={openDeleteStudent}
          handleClose={handleCloseDeleteStudentModal}
          studentId={student.school_id}
        />
        {student.extension && (
          <DeleteExtensionForm
            open={openDeleteExtension}
            handleClose={handleCloseDeleteExtensionModal}
            extensionId={student.extension.id}
          />
        )}
      </BlankCard>
    </>
  );
};

export default ProfileBanner;
