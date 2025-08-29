import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Students from "../../views/apps/user-profile/Students";
import "@testing-library/jest-dom";

// Mocking child components
jest.mock(
  "../../components/apps/userprofile/profile/ProfileBanner",
  () => props => <div data-testid="profile-banner" {...props}></div>
);

jest.mock(
  "../../components/apps/userprofile/followers/FollowerCard",
  () => props => <div data-testid="follower-card" {...props}></div>
);

describe("Students Component", () => {
  const renderComponent = (initialUrl = "/students?filter=3") => {
    window.history.pushState({}, "Test page", initialUrl);
    return render(
      <BrowserRouter>
        <Students />
      </BrowserRouter>
    );
  };

  test("renders ProfileBanner and FollowerCard with correct initial filter", () => {
    renderComponent("/students?filter=3");

    // ProfileBanner should receive the correct prop
    expect(screen.getByTestId("profile-banner")).toHaveAttribute(
      "situation",
      "3"
    );

    // FollowerCard should also receive the correct prop
    expect(screen.getByTestId("follower-card")).toHaveAttribute(
      "situation",
      "3"
    );
  });

  test("updates situation state when tab changes", () => {
    renderComponent();

    const profileBanner = screen.getByTestId("profile-banner");

    // Simulate the tab change event to change the situation
    fireEvent(profileBanner, new CustomEvent("onTabChange", { detail: "2" }));

    // Check if FollowerCard received the updated prop
    expect(screen.getByTestId("follower-card")).toHaveAttribute(
      "situation",
      "2"
    );
  });

  test("defaults to situation '1' if no URL parameter is provided", () => {
    renderComponent("/students");

    // ProfileBanner should have default situation of '1'
    expect(screen.getByTestId("profile-banner")).toHaveAttribute(
      "situation",
      "1"
    );

    // FollowerCard should also have default situation of '1'
    expect(screen.getByTestId("follower-card")).toHaveAttribute(
      "situation",
      "1"
    );
  });
});
