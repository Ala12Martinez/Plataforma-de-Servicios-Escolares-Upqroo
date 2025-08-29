// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import DashboardCard from "../../shared/DashboardCard";
import CustomSelect from "../../forms/theme-elements/CustomSelect";
import {
  MenuItem,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Stack,
  Button,
} from "@mui/material";
import getStudents from "../../../_mockApis/api/getStudents";
import { Link } from "react-router-dom";

const TopPerformers = () => {
  const [month, setMonth] = useState("4"); // Situación inicial para prórrogas vigentes
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedStudents = await getStudents(page, "", month, token);
        setStudents(fetchedStudents.data || []);
        setTotalPages(fetchedStudents.meta.totalPages || 1);
        setErrorMessage("");
      } catch (error) {
        console.error("Error fetching students:", error);
        setErrorMessage("No se encontraron estudiantes");
        setStudents([]);
      }
    };

    fetchData();
  }, [page, month]); // Dependencias para recargar cuando cambian la página o el filtro de situación

  const handleChange = event => {
    setMonth(event.target.value);
    setPage(1); // Reiniciar a la primera página al cambiar de filtro
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(prevPage => prevPage + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(prevPage => prevPage - 1);
  };

  return (
    <DashboardCard
      title="Alumnos"
      subtitle="Listado de alumnos con prórroga"
      action={
        <CustomSelect
          labelId="month-dd"
          id="month-dd"
          size="small"
          value={month}
          onChange={handleChange}
        >
          <MenuItem value="4">Prórrogas Vigentes</MenuItem>
          <MenuItem value="5">Prórrogas Vencidas</MenuItem>
        </CustomSelect>
      }
    >
      <Box>
        <TableContainer sx={{ maxHeight: 300, overflowY: "auto" }}>
          {errorMessage ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="100%"
              py={2}
            >
              <Typography variant="subtitle1" color="textSecondary">
                {errorMessage}
              </Typography>
            </Box>
          ) : (
            <Table aria-label="simple table" sx={{ whiteSpace: "nowrap" }}>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Nombre
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Carrera
                    </Typography>
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map(student => (
                  <TableRow key={student.school_id}>
                    <TableCell>
                      <Stack direction="row" spacing={2}>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {`${student.name} ${student.Flastname} ${student.Slastname}`}
                          </Typography>
                          <Typography variant="subtitle2" fontWeight={200}>
                            {student.school_id}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography
                        color="textSecondary"
                        variant="subtitle2"
                        fontWeight={400}
                      >
                        {student.career}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Link to={`/dashboard/profile/${student.school_id}`}>
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                        >
                          Ver más
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TableContainer>
        {/* Controles de Paginación */}
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={3}
          mt={2}
        >
          <Button
            variant="contained"
            color="primary"
            disabled={page === 1}
            onClick={handlePrevPage}
          >
            Anterior
          </Button>
          <Typography variant="subtitle2">{page}</Typography>
          <Button
            variant="contained"
            color="primary"
            disabled={page === totalPages}
            onClick={handleNextPage}
          >
            Siguiente
          </Button>
        </Box>
      </Box>
    </DashboardCard>
  );
};

export default TopPerformers;
