import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import TopCards from "../../../components/dashboards/modern/TopCards";
import "@testing-library/jest-dom";

describe("TopCards Component", () => {
  test("renders all card titles", () => {
    render(
      <MemoryRouter>
        <TopCards />
      </MemoryRouter>
    );

    const titles = [
      "Alumnos",
      "Pendientes",
      "Prórrogas",
      "Completados",
      "Cargar excel",
      "Reportes",
    ];
    titles.forEach(title => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  test("renders all card links", () => {
    render(
      <MemoryRouter>
        <TopCards />
      </MemoryRouter>
    );

    const routes = [
      "/dashboard/students?filter=all",
      "/dashboard/students?filter=3",
      "/dashboard/students?filter=4",
      "/dashboard/students?filter=2",
      "/dashboard/excel",
      "/dashboard/report",
    ];
    routes.forEach(route => {
      const linkElement = screen.getByRole("link", {
        name: new RegExp(route, "i"),
      });
      expect(linkElement).toHaveAttribute("href", route);
    });
  });

  test("renders all card images", () => {
    render(
      <MemoryRouter>
        <TopCards />
      </MemoryRouter>
    );

    const images = screen.getAllByRole("img");
    expect(images.length).toBe(6);
    images.forEach(img => {
      expect(img).toHaveAttribute("width", "50");
    });
  });
});
