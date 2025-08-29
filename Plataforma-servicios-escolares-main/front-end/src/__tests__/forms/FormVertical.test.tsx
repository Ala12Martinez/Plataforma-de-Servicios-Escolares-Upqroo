import { render, screen, fireEvent } from "@testing-library/react";
import FormVertical from "../../views/forms/FormVertical";
import "@testing-library/jest-dom";

describe("FormVertical Component", () => {
  test("renders all form sections", () => {
    render(<FormVertical />);

    expect(screen.getByText("Basic Layout")).toBeInTheDocument();
    expect(screen.getByText("Basic with Icons")).toBeInTheDocument();
    expect(
      screen.getByText("Multi Column with Form Separator")
    ).toBeInTheDocument();
    expect(screen.getByText("Collapsible Section")).toBeInTheDocument();
    expect(screen.getByText("Form with Tabs")).toBeInTheDocument();
  });

  test("renders breadcrumb with correct items", () => {
    render(<FormVertical />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Vertical Form")).toBeInTheDocument();
  });

  test("toggles Collapsible Section", () => {
    render(<FormVertical />);
    const collapsibleToggle = screen.getByText("Collapsible Section");
    fireEvent.click(collapsibleToggle);
    expect(screen.getByText("Collapsible Form Content")).toBeInTheDocument();
    fireEvent.click(collapsibleToggle);
    expect(
      screen.queryByText("Collapsible Form Content")
    ).not.toBeInTheDocument();
  });

  test("displays Form with Tabs correctly", () => {
    render(<FormVertical />);
    const tab1 = screen.getByText("Tab 1");
    fireEvent.click(tab1);
    expect(screen.getByText("Tab 1 Content")).toBeInTheDocument();

    const tab2 = screen.getByText("Tab 2");
    fireEvent.click(tab2);
    expect(screen.getByText("Tab 2 Content")).toBeInTheDocument();
  });
});
