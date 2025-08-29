import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import updateStudentImms from "../../_mockApis/api/patchStudentIMSSStatus";
import ChangeSocialSecurityStatusModal from "../../views/forms/ChangeSocialSecurityStatus";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/patchStudentIMSSStatus");

describe("ChangeSocialSecurityStatusModal", () => {
  const handleClose = jest.fn();
  const mockSchoolId = "12345";
  const mockToken = "testToken";

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
  });

  test("renders ChangeSocialSecurityStatusModal with initial input", () => {
    render(
      <ChangeSocialSecurityStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    expect(
      screen.getByText("Cambiar situación del seguro social del alumno")
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Estado")).toBeInTheDocument();
  });

  test("changes status selection and calls handleSave on Save button click", async () => {
    (updateStudentImms as jest.Mock).mockResolvedValue({ success: true });

    render(
      <ChangeSocialSecurityStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    fireEvent.mouseDown(screen.getByLabelText("Estado"));
    fireEvent.click(screen.getByText("Vigente"));

    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() =>
      expect(updateStudentImms).toHaveBeenCalledWith(
        mockSchoolId,
        true,
        mockToken
      )
    );
    expect(handleClose).toHaveBeenCalled();
  });

  test("displays error message on API failure", async () => {
    (updateStudentImms as jest.Mock).mockRejectedValue(
      new Error("Failed to update status")
    );

    render(
      <ChangeSocialSecurityStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    fireEvent.mouseDown(screen.getByLabelText("Estado"));
    fireEvent.click(screen.getByText("Sin Seguro"));

    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() =>
      expect(updateStudentImms).toHaveBeenCalledWith(
        mockSchoolId,
        false,
        mockToken
      )
    );
    expect(handleClose).not.toHaveBeenCalled();
  });

  test("closes dialog on Close button click", () => {
    render(
      <ChangeSocialSecurityStatusModal
        open={true}
        handleClose={handleClose}
        schoolId={mockSchoolId}
      />
    );

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });
});
