import { render, screen } from "@testing-library/react";
import BlankCard from "../../../components/shared/BlankCard";
import ProfileTab from "../../../components/apps/userprofile/profile/ProfileTab";
import ProfileBanner from "../../../components/apps/userprofile/profile/ProfileBanner";
import "@testing-library/jest-dom";

jest.mock("../../../components/apps/userprofile/profile/ProfileTab", () =>
  jest.fn(() => <div>Mocked ProfileTab</div>)
);
jest.mock("../../../components/shared/BlankCard", () =>
  jest.fn(({ children }) => <div>{children}</div>)
);

describe("ProfileBanner Component", () => {
  const mockOnTabChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders BlankCard and ProfileTab components", () => {
    render(<ProfileBanner onTabChange={mockOnTabChange} situation="initial" />);

    expect(screen.getByText("Mocked ProfileTab")).toBeInTheDocument();
    expect(BlankCard).toHaveBeenCalled();
    expect(ProfileTab).toHaveBeenCalledWith(
      { onTabChange: mockOnTabChange, initialTab: "initial" },
      {}
    );
  });

  test("calls onTabChange when tab changes", () => {
    const { rerender } = render(
      <ProfileBanner onTabChange={mockOnTabChange} situation="initial" />
    );

    const newSituation = "updated";
    rerender(
      <ProfileBanner onTabChange={mockOnTabChange} situation={newSituation} />
    );

    expect(ProfileTab).toHaveBeenCalledWith(
      { onTabChange: mockOnTabChange, initialTab: newSituation },
      {}
    );
  });
});
