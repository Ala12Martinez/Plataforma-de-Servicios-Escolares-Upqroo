// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import {
  CardContent,
  Box,
  Stack,
  Grid,
  Button,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";
import { IconMapPin, IconSearch, IconFileText } from "@tabler/icons-react";
import getStudents from "../../../_mockApis/api/getStudents";
import { generateStudentReport } from "../../../_mockApis/api/report/generateReport";
import BlankCard from "../../../components/shared/BlankCard";

const Report = ({ situation }) => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const token = sessionStorage.getItem("token");

  const fetchData = async () => {
    try {
      const fetchedStudents = await getStudents(page, search, situation, token);
      setStudents(fetchedStudents.data || []);
      setTotalPages(fetchedStudents.meta.totalPages || 1);
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, search, situation]);

  const handleSearchChange = e => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(prevPage => prevPage + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(prevPage => prevPage - 1);
  };

  return (
    <>
      <Grid container spacing={3}>
        <Grid item sm={12} lg={12}>
          <Stack direction="row" alignItems="center" mt={2}>
            <Box>
              <Typography variant="h3">
                Generar Reporte de Alumnos &nbsp;
              </Typography>
            </Box>
            <Box ml="auto">
              <TextField
                placeholder="Buscar Alumnos"
                size="small"
                variant="outlined"
                inputProps={{ "aria-label": "Buscar alumno" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <IconSearch size="14" />
                    </InputAdornment>
                  ),
                }}
                fullWidth
                onChange={handleSearchChange}
                value={search}
              />
            </Box>
          </Stack>
        </Grid>

        {students.length === 0 ? (
          <Grid
            item
            xs={12}
            display="flex"
            justifyContent="center"
            alignItems="center"
            mt={2}
          >
            <Typography variant="h6" color="textSecondary">
              {search
                ? `No se encontraron coincidencias para "${search}"`
                : "No se encontraron estudiantes"}
            </Typography>
          </Grid>
        ) : (
          students.map(student => (
            <Grid item xs={12} lg={4} key={student.school_id}>
              <BlankCard>
                <CardContent>
                  <Stack direction="row" gap={2} alignItems="center">
                    <Box sx={{ maxWidth: "40%", overflow: "hidden" }}>
                      <Typography variant="h6" noWrap>
                        {`${student.name} ${student.Flastname} ${student.Slastname}`}
                      </Typography>
                      <Typography noWrap>{`${student.school_id}`}</Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        <IconMapPin size="14" />
                        {student.career}
                      </Typography>
                    </Box>
                    <Box ml="auto">
                      <Button
                        variant="contained"
                        color="primary"
                        size="medium"
                        sx={{
                          minWidth: "130px",
                        }}
                        onClick={() =>
                          generateStudentReport(student.school_id, token)
                        }
                        startIcon={<IconFileText />}
                      >
                        Generar Reporte
                      </Button>
                    </Box>
                  </Stack>
                </CardContent>
              </BlankCard>
            </Grid>
          ))
        )}

        <Grid
          item
          xs={12}
          display="flex"
          justifyContent="center"
          alignItems="center"
          mt={2}
        >
          <Button
            variant="contained"
            color="primary"
            disabled={page === 1}
            onClick={handlePrevPage}
            sx={{ mr: 1 }}
          >
            Anterior
          </Button>
          <Typography variant="subtitle2">
            {page} de {totalPages}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            disabled={page === totalPages}
            onClick={handleNextPage}
            sx={{ ml: 1 }}
          >
            Siguiente
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default Report;
