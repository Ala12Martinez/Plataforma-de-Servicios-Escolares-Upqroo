import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import store from "../../store/Store";
import "@testing-library/jest-dom";
import loadExcel from "../../_mockApis/api/loadExcel";
import Students from "../../views/apps/user-profile/Excel";

jest.mock("../../_mockApis/api/loadExcel");

describe("Students Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders component with initial state", () => {
    render(
      <Provider store={store}>
        <Students />
      </Provider>
    );

    expect(screen.getByText("Ninguna acción realizada")).toBeInTheDocument();
  });

  test("shows selected file name when a file is uploaded", async () => {
    render(
      <Provider store={store}>
        <Students />
      </Provider>
    );

    const fileInput = screen.getByLabelText("file-input") as HTMLInputElement;
    const file = new File(["dummy content"], "example.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText("example.xlsx")).toBeInTheDocument();
    });
  });

  test("calls loadExcel and displays success message on file upload", async () => {
    render(
      <Provider store={store}>
        <Students />
      </Provider>
    );

    const fileInput = screen.getByLabelText("file-input") as HTMLInputElement;
    const file = new File(["dummy content"], "example.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(loadExcel).toHaveBeenCalledWith(file, expect.any(String)); // token sería el segundo argumento en este caso
      expect(
        screen.getByText("Archivo cargado exitosamente")
      ).toBeInTheDocument();
    });
  });

  test("displays error message when file upload fails", async () => {
    (loadExcel as jest.Mock).mockRejectedValueOnce(
      new Error("Error al cargar el archivo")
    );

    render(
      <Provider store={store}>
        <Students />
      </Provider>
    );

    const fileInput = screen.getByLabelText("file-input") as HTMLInputElement;
    const file = new File(["dummy content"], "example.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(
        screen.getByText("Error al cargar el archivo")
      ).toBeInTheDocument();
    });
  });

  test("triggers file input click when Cargar button is clicked", () => {
    render(
      <Provider store={store}>
        <Students />
      </Provider>
    );

    const fileInput = screen.getByLabelText("file-input") as HTMLInputElement;
    const cargarButton = screen.getByText("Cargar");

    fireEvent.click(cargarButton);

    expect(fileInput).toHaveFocus();
  });
});
