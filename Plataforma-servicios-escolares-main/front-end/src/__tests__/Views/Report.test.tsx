import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Report from "../../views/apps/user-profile/Report";
import getStudents from "../../_mockApis/api/getStudents";
import { generateStudentReport } from "../../_mockApis/api/report/generateReport";

// Mocking the functions
jest.mock("../../_mockApis/api/getStudents");
jest.mock("../../_mockApis/api/report/generateReport");

const mockStudents = {
  data: [
    {
      name: "John",
      Flastname: "Doe",
      Slastname: "Smith",
      school_id: "12345",
      career: "Engineering",
    },
    {
      name: "Jane",
      Flastname: "Doe",
      Slastname: "Jones",
      school_id: "67890",
      career: "Science",
    },
  ],
  meta: {
    totalPages: 2,
  },
};

describe("Report Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("displays students data and generates report", async () => {
    (getStudents as jest.Mock).mockResolvedValue(mockStudents);
    render(<Report situation="1" />);

    // Verify that the student names appear after loading
    await waitFor(() => {
      expect(screen.getByText(/John Doe Smith/i)).toBeInTheDocument();
      expect(screen.getByText(/Jane Doe Jones/i)).toBeInTheDocument();
    });

    // Click on "Generate Report" button for the first student
    const reportButton = screen.getAllByText(/Generar Reporte/i)[0];
    fireEvent.click(reportButton);
    expect(generateStudentReport).toHaveBeenCalledWith(
      "12345",
      expect.any(String)
    );
  });

  test("searches for students and updates the list", async () => {
    (getStudents as jest.Mock).mockResolvedValue(mockStudents);
    render(<Report situation="1" />);

    const searchInput = screen.getByPlaceholderText("Buscar Alumnos");
    fireEvent.change(searchInput, { target: { value: "John" } });

    await waitFor(() => {
      expect(getStudents).toHaveBeenCalledWith(
        1,
        "John",
        "1",
        expect.any(String)
      );
    });
  });

  test("navigates through pages with pagination controls", async () => {
    (getStudents as jest.Mock).mockResolvedValue(mockStudents);
    render(<Report situation="1" />);

    // Check that the initial page is loaded
    await waitFor(() => {
      expect(screen.getByText("1 de 2")).toBeInTheDocument();
    });

    // Click the "Next" button
    fireEvent.click(screen.getByText("Siguiente"));

    await waitFor(() => {
      expect(getStudents).toHaveBeenCalledWith(2, "", "1", expect.any(String));
    });

    // Click the "Previous" button
    fireEvent.click(screen.getByText("Anterior"));

    await waitFor(() => {
      expect(getStudents).toHaveBeenCalledWith(1, "", "1", expect.any(String));
    });
  });

  test("shows a message when no students are found", async () => {
    (getStudents as jest.Mock).mockResolvedValue({
      data: [],
      meta: { totalPages: 1 },
    });
    render(<Report situation="1" />);

    await waitFor(() => {
      expect(
        screen.getByText(/No se encontraron estudiantes/i)
      ).toBeInTheDocument();
    });
  });
});
