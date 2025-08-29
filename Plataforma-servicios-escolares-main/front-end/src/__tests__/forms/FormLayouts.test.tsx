import { render, screen } from "@testing-library/react";
import FormLayouts from "../../views/forms/FormLayouts";
import "@testing-library/jest-dom";

describe("FormLayouts Component", () => {
  test("renders all form components", () => {
    render(<FormLayouts />);

    // Check that each form layout component is rendered
    expect(screen.getByText(/FbOrdinaryForm/i)).toBeInTheDocument();
    expect(screen.getByText(/FbDefaultForm/i)).toBeInTheDocument();
    expect(screen.getByText(/FbBasicHeaderForm/i)).toBeInTheDocument();
    expect(screen.getByText(/FbReadonlyForm/i)).toBeInTheDocument();
    expect(screen.getByText(/FbDisabledForm/i)).toBeInTheDocument();
    expect(screen.getByText(/FbLeftIconForm/i)).toBeInTheDocument();
    expect(screen.getByText(/FbRightIconForm/i)).toBeInTheDocument();
  });

  test("renders breadcrumb with correct items", () => {
    render(<FormLayouts />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Form Layouts")).toBeInTheDocument();
  });
});
