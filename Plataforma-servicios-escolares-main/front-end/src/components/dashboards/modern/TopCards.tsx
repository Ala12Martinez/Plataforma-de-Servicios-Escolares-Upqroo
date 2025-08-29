import { Box, CardContent, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import icon1 from "../../../assets/images/svgs/icon-connect.svg";
import icon2 from "../../../assets/images/svgs/icon-user-male.svg";
import icon3 from "../../../assets/images/svgs/icon-briefcase.svg";
import icon4 from "../../../assets/images/svgs/icon-mailbox.svg";
import icon5 from "../../../assets/images/svgs/icon-favorites.svg";
import icon6 from "../../../assets/images/svgs/icon-speech-bubble.svg";

interface cardType {
  icon: string;
  title: string;
  digits: string;
  bgcolor: string;
  route: string;
}

const topcards: cardType[] = [
  {
    icon: icon2,
    title: "Alumnos",
    digits: "",
    bgcolor: "primary",
    route: "/dashboard/students?filter=all", // Todos los alumnos
  },
  {
    icon: icon3,
    title: "Pendientes",
    digits: "",
    bgcolor: "warning",
    route: "/dashboard/students?filter=3", // Alumnos pendientes
  },
  {
    icon: icon4,
    title: "Prórrogas",
    digits: "",
    bgcolor: "secondary",
    route: "/dashboard/students?filter=4", // Alumnos con prórrogas
  },
  {
    icon: icon5,
    title: "Completados",
    digits: "",
    bgcolor: "error",
    route: "/dashboard/students?filter=2", // Alumnos completos
  },
  {
    icon: icon6,
    title: "Cargar excel",
    digits: "",
    bgcolor: "success",
    route: "/dashboard/excel",
  },
  {
    icon: icon1,
    title: "Reportes",
    digits: "",
    bgcolor: "info",
    route: "/dashboard/report",
  },
];

const TopCards = () => {
  return (
    <Grid container spacing={3} mt={3}>
      {topcards.map((topcard, i) => (
        <Grid item xs={12} sm={4} lg={2} key={i}>
          <Link to={topcard.route} style={{ textDecoration: "none" }}>
            <Box bgcolor={topcard.bgcolor + ".light"} textAlign="center">
              <CardContent>
                <img src={topcard.icon} alt={topcard.icon} width="50" />
                <Typography
                  color={topcard.bgcolor + ".main"}
                  mt={1}
                  variant="subtitle1"
                  fontWeight={600}
                >
                  {topcard.title}
                </Typography>
                <Typography
                  color={topcard.bgcolor + ".main"}
                  variant="h4"
                  fontWeight={600}
                >
                  {topcard.digits}
                </Typography>
              </CardContent>
            </Box>
          </Link>
        </Grid>
      ))}
    </Grid>
  );
};

export default TopCards;
