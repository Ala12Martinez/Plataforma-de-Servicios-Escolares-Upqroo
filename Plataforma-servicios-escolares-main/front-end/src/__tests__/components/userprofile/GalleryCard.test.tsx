import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import GalleryCard from "../../../components/apps/userprofile/gallery/GalleryCard";
import getOneStudent from "../../../_mockApis/api/getOneStudent";

jest.mock("../../../_mockApis/api/getOneStudent");

const mockDocuments = {
  documento: {
    actNac: "path/to/actNac.pdf",
    bachilleratoCert: null,
    constanciaDerechosIMSS: "path/to/imss.pdf",
    curp: "path/to/curp.pdf",
  },
};

describe("GalleryCard Component", () => {
  beforeEach(() => {
    (getOneStudent as jest.Mock).mockResolvedValue(mockDocuments);
    sessionStorage.setItem("token", "test-token");
  });

  test("renders the component and loads documents", async () => {
    render(
      <BrowserRouter>
        <GalleryCard />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Documentos")).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText("Acta de Nacimiento")).toBeInTheDocument();
      expect(
        screen.getByText("Constancia de Derechos IMSS")
      ).toBeInTheDocument();
      expect(screen.getByText("CURP")).toBeInTheDocument();
      expect(screen.getByText("Ningún documento cargado")).toBeInTheDocument(); // For empty documents
    });
  });

  test("displays error message when student data cannot be loaded", async () => {
    (getOneStudent as jest.Mock).mockRejectedValue(
      new Error("Error loading student")
    );

    render(
      <BrowserRouter>
        <GalleryCard />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("Error al cargar la información del alumno")
      ).toBeInTheDocument();
    });
  });

  test("opens upload modal when 'Cargar documento' is clicked", async () => {
    render(
      <BrowserRouter>
        <GalleryCard />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Acta de Nacimiento")).toBeInTheDocument();
    });

    const menuButton = screen.getAllByRole("button")[0];
    fireEvent.click(menuButton);

    const uploadButton = screen.getByText("Cargar documento");
    fireEvent.click(uploadButton);

    await waitFor(() => {
      expect(screen.getByText("Subir Documento")).toBeInTheDocument();
    });
  });

  test("opens delete modal when 'Eliminar documento' is clicked", async () => {
    render(
      <BrowserRouter>
        <GalleryCard />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("Constancia de Derechos IMSS")
      ).toBeInTheDocument();
    });

    const menuButton = screen.getAllByRole("button")[1];
    fireEvent.click(menuButton);

    const deleteButton = screen.getByText("Eliminar documento");
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.getByText("Eliminar Documento")).toBeInTheDocument();
    });
  });
});
