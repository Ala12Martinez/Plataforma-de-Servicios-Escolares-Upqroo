import { render, screen } from "@testing-library/react";
import SellingProducts from "../../../components/dashboards/modern/SellingProducts";
import "@testing-library/jest-dom";
// Mock image to prevent file loading issues in tests
jest.mock(
  "../../../assets/images/backgrounds/piggy.png",
  () => "mocked-piggy-image.png"
);

describe("SellingProducts Component", () => {
  test("renders the main title and subtitle", () => {
    render(<SellingProducts />);
    expect(screen.getByText("Best selling products")).toBeInTheDocument();
    expect(screen.getByText("Overview 2023")).toBeInTheDocument();
  });

  test("displays product details correctly", () => {
    render(<SellingProducts />);

    // Check for each product's name, price, and percentage
    expect(screen.getByText("MaterialPro")).toBeInTheDocument();
    expect(screen.getByText("$23,568")).toBeInTheDocument();
    expect(screen.getByText("55%")).toBeInTheDocument();

    expect(screen.getByText("Flexy Admin")).toBeInTheDocument();
    expect(screen.getAllByText("$23,568")[1]).toBeInTheDocument(); // Second instance
    expect(screen.getByText("20%")).toBeInTheDocument();
  });

  test("renders the product image", () => {
    render(<SellingProducts />);
    const image = screen.getByRole("img", { name: /mocked-piggy-image.png/i });
    expect(image).toHaveAttribute("src", "mocked-piggy-image.png");
    expect(image).toHaveAttribute("width", "300px");
  });
});
