import {
  Box,
  Stack,
  Grid,
  Typography,
  Button,
  IconButton,
  MenuItem,
  Menu,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import BlankCard from "../../../shared/BlankCard";
import { IconDotsVertical, IconFile3d } from "@tabler/icons-react";
import getOneStudent from "../../../../_mockApis/api/getOneStudent";
import UploadDocumentModal from "../../../../views/forms/UploadDocumentModal";
import DeleteDocumentForm from "../../../../views/forms/DeleteDocumentForm";

const GalleryCard = () => {
  const navigate = useNavigate();
  const { studentId } = useParams();
  const [documents, setDocuments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [currentDocumentType, setCurrentDocumentType] = useState<string | null>(
    null
  );
  const token = sessionStorage.getItem("token");

  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const fetchedDocuments = await getOneStudent(studentId, token);
        setDocuments(fetchedDocuments);
        setLoading(false);
      } catch (error) {
        setError("Error al cargar la información del alumno");
        setLoading(false);
      }
    };

    fetchDocuments();
  }, [studentId]);

  const handleClick =
    (id: string) => (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
      setMenuId(id);
    };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setMenuId(null);
  };

  const handleOpenModal = (documentType: string) => {
    setCurrentDocumentType(documentType);
    setOpenModal(true);
    handleCloseMenu();
  };

  const handleOpenDeleteModal = (documentType: string) => {
    setCurrentDocumentType(documentType);
    setOpenDeleteModal(true);
    handleCloseMenu();
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentDocumentType(null);
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
    setCurrentDocumentType(null);
  };

  const normalizePath = path => path.replace(/\\/g, "/");

  const renderDocument = (
    documentLabel: string,
    documentType: string,
    documentUrl: string | null
  ) => {
    return (
      <Grid item xs={12} lg={4} key={documentType}>
        <BlankCard className="hoverCard">
          {documentUrl ? (
            <Box
              p={3}
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <IconFile3d size={48} color="red" />
              <Button
                variant="contained"
                color="primary"
                href={`http://localhost:3000/${normalizePath(documentUrl)}`}
                target="_blank"
                sx={{ ml: 2 }}
              >
                Ver documento
              </Button>
            </Box>
          ) : (
            <Box p={3}>
              <Typography variant="caption" color="textSecondary">
                Ningún documento cargado
              </Typography>
            </Box>
          )}
          <Box p={3}>
            <Stack direction="row" gap={1}>
              <Box>
                <Typography variant="h6">{documentLabel}</Typography>
              </Box>
              <Box ml={"auto"}>
                <IconButton onClick={handleClick(documentType)}>
                  <IconDotsVertical size="16" />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl && menuId === documentType)}
                  onClose={handleCloseMenu}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                >
                  {!documentUrl && (
                    <MenuItem onClick={() => handleOpenModal(documentType)}>
                      Cargar documento
                    </MenuItem>
                  )}
                  {documentUrl && (
                    <MenuItem
                      onClick={() => handleOpenDeleteModal(documentType)}
                    >
                      Eliminar documento
                    </MenuItem>
                  )}
                </Menu>
              </Box>
            </Stack>
          </Box>
        </BlankCard>
      </Grid>
    );
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error) {
    return <Typography>{error}</Typography>;
  }

  return (
    <>
      <Grid container spacing={3}>
        <Grid item sm={12} lg={12}>
          <Stack direction="row" alignItems={"center"} mt={2}>
            <Box>
              <Typography variant="h3">Documentos &nbsp;</Typography>
            </Box>
          </Stack>
        </Grid>

        {/* Renderizar todas las tarjetas de documentos */}
        {renderDocument(
          "Acta de Nacimiento",
          "actNac",
          documents?.documento?.actNac
        )}
        {renderDocument(
          "Certificado de Bachillerato",
          "bachilleratoCert",
          documents?.documento?.bachilleratoCert
        )}
        {renderDocument(
          "Constancia de Derechos IMSS",
          "constanciaDerechosIMSS",
          documents?.documento?.constanciaDerechosIMSS
        )}
        {renderDocument("CURP", "curp", documents?.documento?.curp)}
        {renderDocument(
          "Comprobante de Domicilio",
          "compDomicilio",
          documents?.documento?.compDomicilio
        )}
        {renderDocument(
          "Pago de Inscripción",
          "pagoInscripcion",
          documents?.documento?.pagoInscripcion
        )}
        {renderDocument(
          "Pago de Propedéutico",
          "pagoPrope",
          documents?.documento?.pagoPrope
        )}
        {renderDocument("Fotografía", "foto", documents?.documento?.foto)}
        {renderDocument(
          "Registro de Inscripción",
          "registroInscripcion",
          documents?.documento?.registroInscripcion
        )}
      </Grid>

      <Box mt={6} ml={3}>
        <Link
          onClick={() => navigate(-1)}
          style={{ cursor: "pointer" }}
          to={""}
        >
          <Button color="primary" variant="contained">
            Regresar
          </Button>
        </Link>
      </Box>

      <UploadDocumentModal
        open={openModal}
        handleClose={handleCloseModal}
        studentId={studentId}
        documentType={currentDocumentType}
      />

      <DeleteDocumentForm
        open={openDeleteModal}
        handleClose={handleCloseDeleteModal}
        studentId={studentId}
        documentType={currentDocumentType}
      />
    </>
  );
};

export default GalleryCard;
