import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { sendEmail } from "../../_mockApis/api/mail/emailService";
import SendEmailModal from "../../views/forms/SendEmailForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/mail/emailService");

describe("SendEmailModal Component", () => {
  const mockOnClose = jest.fn();
  const mockStudentEmail = "student@example.com";

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders the modal with fields and buttons", () => {
    render(
      <SendEmailModal
        open={true}
        onClose={mockOnClose}
        studentEmail={mockStudentEmail}
      />
    );

    expect(screen.getByLabelText("Asunto")).toBeInTheDocument();
    expect(screen.getByLabelText("Mensaje (HTML)")).toBeInTheDocument();
    expect(screen.getByText("Cancelar")).toBeInTheDocument();
    expect(screen.getByText("Enviar")).toBeInTheDocument();
  });

  test("updates subject and message fields correctly", () => {
    render(
      <SendEmailModal
        open={true}
        onClose={mockOnClose}
        studentEmail={mockStudentEmail}
      />
    );

    const subjectInput = screen.getByLabelText("Asunto");
    const messageInput = screen.getByLabelText("Mensaje (HTML)");

    fireEvent.change(subjectInput, { target: { value: "New Subject" } });
    fireEvent.change(messageInput, { target: { value: "<p>New message</p>" } });

    expect(subjectInput).toHaveValue("New Subject");
    expect(messageInput).toHaveValue("<p>New message</p>");
  });

  test("calls sendEmail with correct data and closes modal on success", async () => {
    (sendEmail as jest.Mock).mockResolvedValueOnce("Correo enviado con éxito");

    render(
      <SendEmailModal
        open={true}
        onClose={mockOnClose}
        studentEmail={mockStudentEmail}
      />
    );

    fireEvent.change(screen.getByLabelText("Asunto"), {
      target: { value: "Test Subject" },
    });
    fireEvent.change(screen.getByLabelText("Mensaje (HTML)"), {
      target: { value: "<p>Test Message</p>" },
    });

    fireEvent.click(screen.getByText("Enviar"));

    await waitFor(() =>
      expect(sendEmail).toHaveBeenCalledWith(
        {
          to: mockStudentEmail,
          subject: "Test Subject",
          html: "<p>Test Message</p>",
        },
        expect.any(String)
      )
    );
    expect(mockOnClose).toHaveBeenCalled();
  });

  test("displays error message if sending email fails", async () => {
    (sendEmail as jest.Mock).mockRejectedValueOnce("Error");

    render(
      <SendEmailModal
        open={true}
        onClose={mockOnClose}
        studentEmail={mockStudentEmail}
      />
    );

    fireEvent.change(screen.getByLabelText("Asunto"), {
      target: { value: "Test Subject" },
    });
    fireEvent.change(screen.getByLabelText("Mensaje (HTML)"), {
      target: { value: "<p>Test Message</p>" },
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
      <SendEmailModal
        open={true}
        onClose={mockOnClose}
        studentEmail={mockStudentEmail}
      />
    );

    fireEvent.click(screen.getByText("Enviar"));

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
