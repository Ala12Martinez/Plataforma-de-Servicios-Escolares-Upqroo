import { render, screen, fireEvent } from "@testing-library/react";
import LoadPhotoModal from "../../views/forms/LoadStudentPhoto";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/documents/postPhoto", () => jest.fn());

describe("LoadPhotoModal Component", () => {
  const mockHandleClose = jest.fn();
  const mockSchoolId = "12345";
  const loadPhoto = require("../../_mockApis/api/documents/postPhoto").default;

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders input field and action buttons", () => {
    render(
      <LoadPhotoModal
        open={true}
        handleClose={mockHandleClose}
        schoolId={mockSchoolId}
      />
    );

    // Check for input field and action buttons
    expect(screen.getByLabelText(/Seleccionar foto/i)).toBeInTheDocument();
    expect(screen.getByText("Guardar")).toBeInTheDocument();
    expect(screen.getByText("Cerrar")).toBeInTheDocument();
  });

  test("handles file selection", () => {
    render(
      <LoadPhotoModal
        open={true}
        handleClose={mockHandleClose}
        schoolId={mockSchoolId}
      />
    );

    const fileInput = screen.getByLabelText(
      /Seleccionar foto/i
    ) as HTMLInputElement;
    const file = new File(["dummy content"], "example.png", {
      type: "image/png",
    });

    fireEvent.change(fileInput, { target: { files: [file] } });

    // Verify if the file is selected
    expect(fileInput.files[0]).toBe(file);
    expect(fileInput.files).toHaveLength(1);
  });

  test("calls loadPhoto and handleClose when a file is selected and save is clicked", async () => {
    loadPhoto.mockResolvedValueOnce("Foto cargada correctamente");

    render(
      <LoadPhotoModal
        open={true}
        handleClose={mockHandleClose}
        schoolId={mockSchoolId}
      />
    );

    const file = new File(["dummy content"], "example.png", {
      type: "image/png",
    });
    const fileInput = screen.getByLabelText(/Seleccionar foto/i);
    const saveButton = screen.getByText("Guardar");

    fireEvent.change(fileInput, { target: { files: [file] } });
    fireEvent.click(saveButton);

    expect(loadPhoto).toHaveBeenCalledWith(file, mockSchoolId);
    await screen.findByText("Foto cargada correctamente");
    expect(mockHandleClose).toHaveBeenCalledTimes(1);
  });

  test("logs error if save is clicked without file selection", () => {
    console.error = jest.fn();

    render(
      <LoadPhotoModal
        open={true}
        handleClose={mockHandleClose}
        schoolId={mockSchoolId}
      />
    );

    const saveButton = screen.getByText("Guardar");
    fireEvent.click(saveButton);

    expect(console.error).toHaveBeenCalledWith(
      "No se ha seleccionado ningún archivo"
    );
    expect(loadPhoto).not.toHaveBeenCalled();
  });
});
