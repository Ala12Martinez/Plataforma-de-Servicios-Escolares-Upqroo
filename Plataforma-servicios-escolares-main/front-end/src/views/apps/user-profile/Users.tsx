// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import {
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
  Grid,
  Chip,
} from "@mui/material";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import EditUserForm from "../../forms/EditUserForm";
import DeleteUserForm from "../../forms/DeleteUserForm";
import AddUserForm from "../../forms/AddUserForm";
import { fetchUsers } from "../../../_mockApis/api/users/getUsers";

const Modern = () => {
  const [open, setOpen] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedDeleteUser, setSelectedDeleteUser] = useState(null);

  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedStudents = await fetchUsers(token);
        setUsers(fetchedStudents);
      } catch (error) {
        console.error("Error fetching students:", error);
      }
    };

    fetchData();
  }, []);

  const handleOpenEditModal = (user: any) => {
    console.log("Usuario seleccionado para editar:", user);
    setSelectedUser(user);
    setOpen(true);
  };

  const handleOpenAddModal = () => {
    setOpenAddModal(true);
  };
  const handleCloseAddModal = () => {
    setOpenAddModal(false);
  };

  const handleCloseEditModal = () => {
    setOpen(false);
    setSelectedUser(null);
  };

  const handleOpenDeleteModal = (user: any) => {
    setSelectedDeleteUser(user);
    setOpenDelete(true);
  };

  const handleCloseDeleteModal = () => {
    setSelectedDeleteUser(null);
    setOpenDelete(false);
  };

  const handleUserUpdated = (updatedUser: any) => {
    setUsers(prevUsers =>
      prevUsers.map(user => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  return (
    <PageContainer
      title="Dashboard"
      description="this is Modern Dashboard page"
    >
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Grid item sm={12} lg={12}>
              <Stack direction="row" alignItems={"center"} mt={2}>
                <Box>
                  <Typography variant="h3">
                    Usuarios &nbsp;
                    <Chip label={users.length} color="secondary" size="small" />
                  </Typography>
                </Box>
                <Box ml={5} pl={-20}>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={handleOpenAddModal}
                  >
                    Agregar
                  </Button>
                </Box>
              </Stack>
            </Grid>
            <div>
              <br />
            </div>
            <DashboardCard title="" action={""}>
              <TableContainer
                sx={{
                  maxHeight: 450,
                  overflowY: "auto",
                  "&::-webkit-scrollbar": {
                    width: "8px",
                  },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#f1f1f1",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#888",
                    borderRadius: "10px",
                  },
                  "&::-webkit-scrollbar-thumb:hover": {
                    backgroundColor: "#555",
                  },
                }}
              >
                <Table
                  aria-label="simple table"
                  sx={{
                    whiteSpace: "nowrap",
                  }}
                >
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          Correo
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          Rol
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          Acciones
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map(user => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <Stack direction="row" spacing={2}>
                            <Box>
                              <Typography variant="subtitle2" fontWeight={400}>
                                {user.email}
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
                            {user.role}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <div style={{ display: "flex", gap: "10px" }}>
                            <Button
                              color="warning"
                              variant="contained"
                              onClick={() => handleOpenEditModal(user)}
                            >
                              Editar
                            </Button>
                            <Button
                              color="error"
                              variant="contained"
                              onClick={() => handleOpenDeleteModal(user)}
                            >
                              Eliminar
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </DashboardCard>
          </Grid>
        </Grid>
      </Box>
      <AddUserForm open={openAddModal} handleClose={handleCloseAddModal} />
      <EditUserForm
        open={open}
        handleClose={handleCloseEditModal}
        user={selectedUser}
        onUserUpdated={handleUserUpdated}
      />
      <DeleteUserForm
        open={openDelete}
        handleClose={handleCloseDeleteModal}
        user={selectedDeleteUser}
      />
    </PageContainer>
  );
};

export default Modern;
