import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "../../../views/authentication/auth1/Login";
import "@testing-library/jest-dom";

// Mock components that are used in the Login component
jest.mock("../../../layouts/full/shared/logo/Logo", () => () => (
  <div data-testid="logo">Logo</div>
));
jest.mock(
  "../../../views/authentication/authForms/AuthLogin",
  () =>
    ({ title, subtext, subtitle }) =>
      (
        <div>
          <h1>{title}</h1>
          {subtext}
          {subtitle}
        </div>
      )
);

describe("Login Component", () => {
  const renderComponent = () =>
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

  test("renders login component correctly", () => {
    renderComponent();
    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("this is Login page")).toBeInTheDocument();
  });

  test("displays the logo", () => {
    renderComponent();
    expect(screen.getByTestId("logo")).toBeInTheDocument();
  });

  test("displays the AuthLogin form with correct title", () => {
    renderComponent();
    expect(screen.getByText("¡Hola de nuevo!")).toBeInTheDocument();
    expect(screen.getByText("Servicios escolares")).toBeInTheDocument();
  });

  test("displays the support link", () => {
    renderComponent();
    const supportLink = screen.getByText("Contacta a soporte");
    expect(supportLink).toBeInTheDocument();
    expect(supportLink).toHaveAttribute("href", "/auth/register");
  });
});
