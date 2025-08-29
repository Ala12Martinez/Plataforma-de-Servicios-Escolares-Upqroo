// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React from "react";
import { Box, Typography } from "@mui/material";
import { loginType } from "../../../types/auth/auth";
import AuthSocialButtons from "./AuthSocialButtons";

const AuthLogin = ({ title, subtitle, subtext }: loginType) => (
  <>
    {title ? (
      <Typography fontWeight="700" variant="h3" mb={1}>
        {title}
      </Typography>
    ) : null}

    {subtext}

    <AuthSocialButtons title="Iniciar sesión con" />
    <Box mt={3}></Box>
    {subtitle}
  </>
);

export default AuthLogin;
