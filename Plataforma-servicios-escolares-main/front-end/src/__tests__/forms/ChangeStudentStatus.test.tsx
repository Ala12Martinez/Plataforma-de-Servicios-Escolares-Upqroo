import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import updateStudentStatus from "../../_mockApis/api/patchStudentStatus";
import ChangeStatusModal from "../../views/forms/ChangeStudentStatus";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/patchStudentStatus");

describe("ChangeStatusModal", () => {
  const handleClose = jest.fn();
  const mockSchoolId = "12345";
  const mockToken = "testToken";

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
  });

  test("renders ChangeStatusModal with initial input", () => {
    render(
      <ChangeStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    expect(
      screen.getByText("Cambiar situación del alumno")
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Estado")).toBeInTheDocument();
  });

  test("changes status selection and calls handleSave on Save button click", async () => {
    (updateStudentStatus as jest.Mock).mockResolvedValue({ success: true });

    render(
      <ChangeStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    fireEvent.mouseDown(screen.getByLabelText("Estado"));
    fireEvent.click(screen.getByText("Activo"));

    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() =>
      expect(updateStudentStatus).toHaveBeenCalledWith(
        mockSchoolId,
        true,
        mockToken
      )
    );
    expect(handleClose).toHaveBeenCalled();
  });

  test("displays error message on API failure", async () => {
    (updateStudentStatus as jest.Mock).mockRejectedValue(
      new Error("Failed to update status")
    );

    render(
      <ChangeStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    fireEvent.mouseDown(screen.getByLabelText("Estado"));
    fireEvent.click(screen.getByText("Inactivo"));

    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() =>
      expect(updateStudentStatus).toHaveBeenCalledWith(
        mockSchoolId,
        false,
        mockToken
      )
    );
    expect(handleClose).not.toHaveBeenCalled();
  });

  test("closes dialog on Close button click", () => {
    render(
      <ChangeStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });
});
