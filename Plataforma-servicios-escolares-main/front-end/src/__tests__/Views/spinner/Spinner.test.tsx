import { render, screen } from "@testing-library/react";
import Spinner from "../../../views/spinner/Spinner";

describe("Spinner Component", () => {
  test("renders the fallback spinner component", () => {
    render(<Spinner />);
    const spinnerElement = screen.getByRole("status");
    expect(spinnerElement).toBeInTheDocument();
  });

  test("applies correct CSS classes to create loading effects", () => {
    render(<Spinner />);

    const effect1 = document.querySelector(".effect-1");
    const effect2 = document.querySelector(".effect-2");
    const effect3 = document.querySelector(".effect-3");

    expect(effect1).toHaveClass("effects");
    expect(effect2).toHaveClass("effects");
    expect(effect3).toHaveClass("effects");
  });

  test("all effect elements are present within the spinner component", () => {
    render(<Spinner />);

    const effects = document.querySelectorAll(".effects");
    expect(effects.length).toBe(3);
  });
});
