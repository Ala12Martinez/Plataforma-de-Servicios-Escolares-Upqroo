import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import FollowerCard from "../../../components/apps/userprofile/followers/FollowerCard";
import getStudents from "../../../_mockApis/api/getStudents";
import "@testing-library/jest-dom";

jest.mock("../../../_mockApis/api/getStudents");

const mockStudents = [
  {
    school_id: "12345",
    name: "Juan",
    Flastname: "Perez",
    Slastname: "Lopez",
    career: "Engineering",
  },
  {
    school_id: "67890",
    name: "Ana",
    Flastname: "Garcia",
    Slastname: "Martinez",
    career: "Business",
  },
];

describe("FollowerCard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (getStudents as jest.Mock).mockResolvedValue({
      data: mockStudents,
      meta: { totalPages: 1 },
    });
  });

  test("renders component and fetches students", async () => {
    render(<FollowerCard situation="1" />);

    await waitFor(() => {
      expect(screen.getByText("Alumnos")).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText("Juan Perez Lopez")).toBeInTheDocument();
      expect(screen.getByText("Ana Garcia Martinez")).toBeInTheDocument();
    });
  });

  test("displays message when no students are found", async () => {
    (getStudents as jest.Mock).mockResolvedValue({
      data: [],
      meta: { totalPages: 1 },
    });

    render(<FollowerCard situation="1" />);

    await waitFor(() => {
      expect(
        screen.getByText("No se encontraron estudiantes")
      ).toBeInTheDocument();
    });
  });

  test("searches for students by name", async () => {
    render(<FollowerCard situation="1" />);

    fireEvent.change(screen.getByPlaceholderText("Buscar Alumnos"), {
      target: { value: "Juan" },
    });

    await waitFor(() => {
      expect(getStudents).toHaveBeenCalledWith(
        1,
        "Juan",
        "1",
        expect.any(String)
      );
    });
  });

  test("pagination buttons work correctly", async () => {
    (getStudents as jest.Mock).mockResolvedValue({
      data: mockStudents,
      meta: { totalPages: 2 },
    });

    render(<FollowerCard situation="1" />);

    await waitFor(() => {
      expect(screen.getByText("1 de 2")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText("Siguiente"));

    await waitFor(() => {
      expect(getStudents).toHaveBeenCalledWith(2, "", "1", expect.any(String));
    });

    fireEvent.click(screen.getByText("Anterior"));

    await waitFor(() => {
      expect(getStudents).toHaveBeenCalledWith(1, "", "1", expect.any(String));
    });
  });

  test("opens and closes AddStudentForm modal", async () => {
    render(<FollowerCard situation="1" />);

    fireEvent.click(screen.getByText("Agregar"));

    expect(screen.getByText("Agregar")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Cerrar"));

    await waitFor(() => {
      expect(screen.queryByText("Agregar")).not.toBeInTheDocument();
    });
  });
});
