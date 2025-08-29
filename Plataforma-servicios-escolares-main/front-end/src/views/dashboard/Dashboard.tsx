// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect } from "react";
import { Box, Grid } from "@mui/material";
import PageContainer from "../../components/container/PageContainer";
import TopCards from "../../components/dashboards/modern/TopCards";
import Social from "../../components/dashboards/modern/Bienvenida";
import TopPerformers from "../../components/dashboards/modern/StudentsWithExtension";
import ApartadoSoporte from "../../components/dashboards/modern/ApartadoSoporte";
import { useLocation, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

interface MyJwtPayload {
  role: string;
}

const Modern: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Obtiene el token de sessionStorage o de la URL
    let token =
      sessionStorage.getItem("token") ||
      new URLSearchParams(location.search).get("accessToken");

    if (token) {
      // Si el token se obtuvo de la URL, almacénalo y limpia la URL
      if (!sessionStorage.getItem("token")) {
        sessionStorage.setItem("token", token);
        const url = new URL(window.location.href);
        url.searchParams.delete("accessToken");
        window.history.replaceState({}, document.title, url.toString());
      }

      try {
        // Decodifica el token y obtiene el rol del usuario
        const decodedToken = jwtDecode<MyJwtPayload>(token);
        const userRole = decodedToken.role;

        // Almacena el rol en sessionStorage y valida si tiene acceso
        sessionStorage.setItem("role", userRole);

        if (userRole !== "admin" && userRole !== "user") {
          throw new Error("Rol no autorizado");
        }
      } catch (error) {
        console.error("Error de autenticación:", error);
        // Si falla la autenticación, limpia el token y redirige al login
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        navigate("/auth/login");
      }
    } else {
      // Si no hay token, redirige al login
      navigate("/auth/login");
    }
  }, [location, navigate]);

  return (
    <PageContainer
      title="Dashboard"
      description="this is Modern Dashboard page"
    >
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={12}>
            <TopCards />
          </Grid>
          <Grid item xs={12} lg={4}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} lg={12}>
                <Social />
              </Grid>
              <Grid item xs={12} sm={6} lg={12}>
                <ApartadoSoporte />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} lg={8}>
            <TopPerformers />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Modern;
