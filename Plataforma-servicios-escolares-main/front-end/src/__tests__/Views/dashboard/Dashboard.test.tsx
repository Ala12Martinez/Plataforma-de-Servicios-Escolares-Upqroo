import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Modern from "../../../views/dashboard/Dashboard";
import * as reactRouter from "react-router";
import * as jwt from "jwt-decode";
import "@testing-library/jest-dom";

jest.mock("../../../components/dashboards/modern/TopCards", () => () => (
  <div>TopCards Component</div>
));
jest.mock("../../../components/dashboards/modern/Bienvenida", () => () => (
  <div>Social Component</div>
));
jest.mock(
  "../../../components/dashboards/modern/StudentsWithExtension",
  () => () => <div>TopPerformers Component</div>
);
jest.mock("../../../components/dashboards/modern/ApartadoSoporte", () => () => (
  <div>ApartadoSoporte Component</div>
));
jest.mock("jwt-decode");

describe("Modern Component", () => {
  const useNavigate = jest.fn();
  const token = "mockToken";
  const role = "admin";

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(reactRouter, "useNavigate").mockReturnValue(useNavigate);
    jest.spyOn(reactRouter, "useLocation").mockReturnValue({
      search: "?accessToken=mockToken",
    } as any);
    (jwt.jwtDecode as jest.Mock).mockReturnValue({ role });
    sessionStorage.setItem("token", token);
    sessionStorage.setItem("role", role);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  test("redirects to login page if no token is found", async () => {
    sessionStorage.removeItem("token");
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/auth/login" element={<div>Login Page</div>} />
          <Route path="/dashboard" element={<Modern />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("Login Page")).toBeInTheDocument()
    );
  });

  test("decodes token and renders dashboard if token is valid", async () => {
    render(
      <MemoryRouter>
        <Modern />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("TopCards Component")).toBeInTheDocument();
      expect(screen.getByText("Social Component")).toBeInTheDocument();
      expect(screen.getByText("ApartadoSoporte Component")).toBeInTheDocument();
      expect(screen.getByText("TopPerformers Component")).toBeInTheDocument();
    });
  });

  test("redirects to login if token role is invalid", async () => {
    (jwt.jwtDecode as jest.Mock).mockReturnValue({ role: "unauthorizedRole" });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/auth/login" element={<div>Login Page</div>} />
          <Route path="/dashboard" element={<Modern />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText("Login Page")).toBeInTheDocument()
    );
  });

  test("displays PageContainer with the correct title and description", async () => {
    render(
      <MemoryRouter>
        <Modern />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("this is Modern Dashboard page")
      ).toBeInTheDocument();
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
    });
  });
});
