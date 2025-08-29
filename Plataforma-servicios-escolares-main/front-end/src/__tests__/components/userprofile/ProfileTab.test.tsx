import { render, screen, fireEvent } from "@testing-library/react";
import ProfileTab from "../../../components/apps/userprofile/profile/ProfileTab";
import "@testing-library/jest-dom";

describe("ProfileTab Component", () => {
  const mockOnTabChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders all tabs with correct labels", () => {
    render(<ProfileTab onTabChange={mockOnTabChange} initialTab="1" />);

    expect(screen.getByText("Todos")).toBeInTheDocument();
    expect(screen.getByText("Completos")).toBeInTheDocument();
    expect(screen.getByText("Pendientes")).toBeInTheDocument();
    expect(screen.getByText("Prórrogas vigentes")).toBeInTheDocument();
    expect(screen.getByText("Prórrogas vencidas")).toBeInTheDocument();
  });

  test("selects the initial tab based on initialTab prop", () => {
    render(<ProfileTab onTabChange={mockOnTabChange} initialTab="3" />);

    const pendingTab = screen.getByRole("tab", { name: /Pendientes/i });
    expect(pendingTab).toHaveAttribute("aria-selected", "true");
  });

  test("calls onTabChange when a new tab is selected", () => {
    render(<ProfileTab onTabChange={mockOnTabChange} initialTab="1" />);

    const completosTab = screen.getByRole("tab", { name: /Completos/i });
    fireEvent.click(completosTab);

    expect(mockOnTabChange).toHaveBeenCalledWith("2");
  });

  test("updates selected tab when initialTab prop changes", () => {
    const { rerender } = render(
      <ProfileTab onTabChange={mockOnTabChange} initialTab="1" />
    );

    expect(screen.getByRole("tab", { name: /Todos/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    rerender(<ProfileTab onTabChange={mockOnTabChange} initialTab="4" />);
    expect(
      screen.getByRole("tab", { name: /Prórrogas vigentes/i })
    ).toHaveAttribute("aria-selected", "true");
  });
});
