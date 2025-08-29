import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProfileStudent from "../../views/apps/user-profile/Gallery";
jest.mock("../../components/container/PageContainer", () => ({ children }) => (
  <div data-testid="PageContainer">{children}</div>
));

jest.mock("../../views/apps/user-profile/ProfileBannerStudent", () => () => (
  <div data-testid="ProfileBanner" />
));

jest.mock("../../components/apps/userprofile/gallery/GalleryCard", () => () => (
  <div data-testid="GalleryCard" />
));

describe("profileStudent Component", () => {
  test("renders PageContainer, ProfileBanner, and GalleryCard", () => {
    render(<ProfileStudent />);

    expect(screen.getByTestId("PageContainer")).toBeInTheDocument();
    expect(screen.getByTestId("ProfileBanner")).toBeInTheDocument();
    expect(screen.getByTestId("GalleryCard")).toBeInTheDocument();
  });

  test("PageContainer has correct title and description", () => {
    render(<ProfileStudent />);

    expect(screen.getByTestId("PageContainer")).toHaveTextContent(
      "Perfil del alumno"
    );
    expect(screen.getByTestId("PageContainer")).toHaveTextContent(
      "perfil de alumno"
    );
  });
});
