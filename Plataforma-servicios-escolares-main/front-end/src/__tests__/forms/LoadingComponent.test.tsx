import { render, screen } from "@testing-library/react";
import LoadingMessage from "../../views/forms/LoadingComponent";
import "@testing-library/jest-dom";

describe("LoadingMessage Component", () => {
  test("renders CircularProgress and message", () => {
    render(<LoadingMessage message="Loading data..." />);

    // Check that CircularProgress spinner is present
    expect(screen.getByRole("progressbar")).toBeInTheDocument();

    // Check that the provided message is displayed
    expect(screen.getByText("Loading data...")).toBeInTheDocument();
  });

  test("displays the correct message passed as a prop", () => {
    const testMessage = "Please wait, processing...";
    render(<LoadingMessage message={testMessage} />);

    // Check that the correct message is displayed
    expect(screen.getByText(testMessage)).toBeInTheDocument();
  });
});
