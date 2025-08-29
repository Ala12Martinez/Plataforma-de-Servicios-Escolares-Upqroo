import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { sendEmail } from "../../_mockApis/api/mail/emailService";
import SendEmailSupportModal from "../../views/forms/SendEmailSupportForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/mail/emailService");

describe("SendEmailSupportModal Component", () => {
  const mockOnClose = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders the modal with fields and buttons", () => {
    render(
      <SendEmailSupportModal
        open={true}
        onClose={mockOnClose}
        studentEmail={""}
      />
    );

    expect(screen.getByLabelText("Asunto")).toBeInTheDocument();
    expect(screen.getByLabelText("Mensaje (HTML)")).toBeInTheDocument();
    expect(screen.getByText("Cancelar")).toBeInTheDocument();
    expect(screen.getByText("Enviar")).toBeInTheDocument();
  });

  test("sets the default email address", () => {
    render(
      <SendEmailSupportModal
        open={true}
        onClose={mockOnClose}
        studentEmail={""}
      />
    );

    expect(
      screen.getByDisplayValue("202100149@upqroo.edu.mx")
    ).toBeInTheDocument();
  });

  test("updates subject and message fields correctly", () => {
    render(
      <SendEmailSupportModal
        open={true}
        onClose={mockOnClose}
        studentEmail={""}
      />
    );

    fireEvent.change(screen.getByLabelText("Asunto"), {
      target: { value: "Test Subject" },
    });
    fireEvent.change(screen.getByLabelText("Mensaje (HTML)"), {
      target: { value: "<p>Test Message</p>" },
    });

    expect(screen.getByLabelText("Asunto")).toHaveValue("Test Subject");
    expect(screen.getByLabelText("Mensaje (HTML)")).toHaveValue(
      "<p>Test Message</p>"
    );
  });

  test("calls sendEmail with correct data and closes modal on success", async () => {
    (sendEmail as jest.Mock).mockResolvedValueOnce("Correo enviado con éxito");

    render(
      <SendEmailSupportModal
        open={true}
        onClose={mockOnClose}
        studentEmail={""}
      />
    );

    fireEvent.change(screen.getByLabelText("Asunto"), {
      target: { value: "Support Request" },
    });
    fireEvent.change(screen.getByLabelText("Mensaje (HTML)"), {
      target: { value: "<p>Help needed</p>" },
    });

    fireEvent.click(screen.getByText("Enviar"));

    await waitFor(() =>
      expect(sendEmail).toHaveBeenCalledWith(
        {
          to: "202100149@upqroo.edu.mx",
          subject: "Support Request",
          html: "<p>Help needed</p>",
        },
        expect.any(String)
      )
    );
    expect(mockOnClose).toHaveBeenCalled();
  });

  test("displays error message if sending email fails", async () => {
    (sendEmail as jest.Mock).mockRejectedValueOnce("Error");

    render(
      <SendEmailSupportModal
        open={true}
        onClose={mockOnClose}
        studentEmail={""}
      />
    );

    fireEvent.change(screen.getByLabelText("Asunto"), {
      target: { value: "Support Request" },
    });
    fireEvent.change(screen.getByLabelText("Mensaje (HTML)"), {
      target: { value: "<p>Help needed</p>" },
    });

    fireEvent.click(screen.getByText("Enviar"));

    await waitFor(() =>
      expect(
        screen.getByText("Error al enviar el correo. Intenta de nuevo.")
      ).toBeInTheDocument()
    );
  });

  test("shows loading spinner when sending email", async () => {
    render(
      <SendEmailSupportModal
        open={true}
        onClose={mockOnClose}
        studentEmail={""}
      />
    );

    fireEvent.click(screen.getByText("Enviar"));

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
