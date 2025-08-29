import { render, screen, fireEvent } from "@testing-library/react";
import getStudents from "../../../_mockApis/api/getStudents";
import TopPerformers from "../../../components/dashboards/modern/StudentsWithExtension";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import store from "../../../store/Store";

// Mock the getStudents API
jest.mock("../../../_mockApis/api/getStudents", () => jest.fn());

describe("TopPerformers Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders title and subtitle", () => {
    render(
      <Provider store={store}>
        <TopPerformers />
      </Provider>
    );

    expect(screen.getByText(/Alumnos/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Listado de alumnos con prórroga/i)
    ).toBeInTheDocument();
  });

  test("renders the custom select with correct options", () => {
    render(
      <Provider store={store}>
        <TopPerformers />
      </Provider>
    );

    const select = screen.getByLabelText(/month-dd/i);
    expect(select).toBeInTheDocument();

    fireEvent.mouseDown(select);
    expect(screen.getByText(/Prórrogas Vigentes/i)).toBeInTheDocument();
    expect(screen.getByText(/Prórrogas Vencidas/i)).toBeInTheDocument();
  });

  test("shows the pagination buttons and controls", () => {
    render(
      <Provider store={store}>
        <TopPerformers />
      </Provider>
    );

    expect(screen.getByText(/Anterior/i)).toBeInTheDocument();
    expect(screen.getByText(/Siguiente/i)).toBeInTheDocument();
  });

  test('shows "No students found" message when there is an error', () => {
    jest
      .mocked(getStudents)
      .mockRejectedValue(new Error("No se encontraron estudiantes"));

    render(
      <Provider store={store}>
        <TopPerformers />
      </Provider>
    );

    expect(
      screen.getByText("No se encontraron estudiantes")
    ).toBeInTheDocument();
  });
});
