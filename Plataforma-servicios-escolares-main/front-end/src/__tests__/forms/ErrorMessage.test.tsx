import { render, screen } from "@testing-library/react";
import ErrorMessage from "../../views/forms/ErrorMessage";
import "@testing-library/jest-dom";

describe("ErrorMessage", () => {
  const errorMessage = "This is an error message";

  test("renders the error icon and message", () => {
    render(<ErrorMessage message={errorMessage} />);

    // Verify that the error icon is displayed
    expect(screen.getByTestId("ErrorOutlineIcon")).toBeInTheDocument();

    // Verify that the error message text is displayed
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  test("applies correct color to the icon and message", () => {
    render(<ErrorMessage message={errorMessage} />);

    // Verify that the component's style includes red text color
    const container = screen.getByText(errorMessage).parentElement;
    expect(container).toHaveStyle("color: red");
  });
});
