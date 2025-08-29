import { render, screen } from "@testing-library/react";
import SuccessMessage from "../../views/forms/SuccessMessage";
import "@testing-library/jest-dom";

describe("SuccessMessage Component", () => {
  test("renders without crashing", () => {
    render(<SuccessMessage message="Success!" />);
  });

  test("displays the success message correctly", () => {
    render(<SuccessMessage message="Operation completed successfully!" />);
    expect(
      screen.getByText("Operation completed successfully!")
    ).toBeInTheDocument();
  });

  test("displays the success icon", () => {
    render(<SuccessMessage message="Operation completed successfully!" />);
    expect(screen.getByTestId("CheckCircleOutlineIcon")).toBeInTheDocument();
  });

  test("applies correct styling", () => {
    render(<SuccessMessage message="Success!" />);
    const container = screen.getByText("Success!").parentElement;
    expect(container).toHaveStyle("color: green");
    expect(container).toHaveStyle("display: flex");
    expect(container).toHaveStyle("flex-direction: column");
    expect(container).toHaveStyle("align-items: center");
  });
});
