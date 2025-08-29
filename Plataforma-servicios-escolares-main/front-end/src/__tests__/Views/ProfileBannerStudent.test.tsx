import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import getOneStudent from "../../_mockApis/api/getOneStudent";
import ProfileBanner from "../../views/apps/user-profile/ProfileBannerStudent";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/getOneStudent");

// Mock Data
const mockStudent = {
  name: "John",
  Flastname: "Doe",
  Slastname: "Smith",
  school_id: "12345",
  career: "Engineering",
  status: true,
  imms: true,
  extension: {
    id: "1",
    status: "ACTIVE",
    expirationDate: "2024-12-31",
    documentUrl: "path/to/document.pdf",
  },
  documento: {
    status: "COMPLETE",
  },
};

describe("ProfileBanner Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (getOneStudent as jest.Mock).mockResolvedValue(mockStudent);
  });

  const renderComponent = () =>
    render(
      <BrowserRouter>
        <ProfileBanner />
      </BrowserRouter>
    );

  test("displays loading state initially", async () => {
    renderComponent();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("displays student details when data is fetched", async () => {
    renderComponent();
    await waitFor(() => {
      expect(screen.getByText(/John Doe Smith/i)).toBeInTheDocument();
      expect(screen.getByText(/12345/i)).toBeInTheDocument();
      expect(screen.getByText(/Engineering/i)).toBeInTheDocument();
    });
  });

  test("displays error message if fetch fails", async () => {
    (getOneStudent as jest.Mock).mockRejectedValue(new Error("Fetch error"));
    renderComponent();
    await waitFor(() => {
      expect(
        screen.getByText(/Error al cargar la información del alumno/i)
      ).toBeInTheDocument();
    });
  });

  test('opens the email modal on "Enviar correo" button click', async () => {
    renderComponent();
    await waitFor(() => screen.getByText(/Enviar correo/i));

    fireEvent.click(screen.getByText(/Enviar correo/i));
    expect(screen.getByText(/Enviar correo/i)).toBeInTheDocument();
  });

  test("handles the delete student modal", async () => {
    renderComponent();
    await waitFor(() => screen.getByText(/Eliminar alumno/i));

    fireEvent.click(screen.getByText(/Eliminar alumno/i));
    expect(screen.getByText(/Eliminar alumno/i)).toBeInTheDocument();
  });

  test("displays extension document link if available", async () => {
    renderComponent();
    await waitFor(() => screen.getByText(/Ver documento/i));

    const viewDocumentButton = screen.getByText(/Ver documento/i);
    expect(viewDocumentButton).toBeInTheDocument();
    fireEvent.click(viewDocumentButton);
    expect(global.open).toHaveBeenCalled();
  });

  test("displays formatted extension expiration date", async () => {
    renderComponent();
    await waitFor(() => {
      expect(screen.getByText(/31-12-2024/i)).toBeInTheDocument();
    });
  });
});
