import React from "react";
import icon1 from "src/assets/images/svgs/google-icon.svg";
import CustomSocialButton from "../../../components/forms/theme-elements/CustomSocialButton";
import { Avatar, Box, Stack } from "@mui/material";
import { signInType } from "../../../types/auth/auth";

interface AuthSocialButtonsProps extends signInType {
  onError?: (message: string) => void;
}

const AuthSocialButtons: React.FC<AuthSocialButtonsProps> = ({
  title,
  onError,
}) => {
  const handleGoogleLogin = () => {
    try {
      window.location.href = "http://localhost:3000/auth/google";
    } catch (error) {
      if (onError) {
        onError(
          "Hubo un error al iniciar sesión con Google. Inténtalo de nuevo."
        );
      }
      console.error("Error de autenticación:", error);
    }
  };

  return (
    <Stack direction="row" justifyContent="center" spacing={2} mt={3}>
      <CustomSocialButton onClick={handleGoogleLogin}>
        <Avatar
          src={icon1}
          alt="Google icon"
          sx={{
            width: 16,
            height: 16,
            borderRadius: 0,
            mr: 1,
          }}
        />
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            whiteSpace: "nowrap",
            mr: { sm: "3px" },
          }}
        >
          {title}{" "}
        </Box>{" "}
        Google
      </CustomSocialButton>
    </Stack>
  );
};

export default AuthSocialButtons;
