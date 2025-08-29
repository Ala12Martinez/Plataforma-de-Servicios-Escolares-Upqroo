// PrivateComponent.tsx
import React, { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface PrivateComponentProps {
  children: ReactNode;
}

const PrivateComponent: React.FC<PrivateComponentProps> = ({ children }) => {
  const token = sessionStorage.getItem("token");

  return token ? <>{children}</> : <Navigate to="/auth/login" />;
};

export default PrivateComponent;
