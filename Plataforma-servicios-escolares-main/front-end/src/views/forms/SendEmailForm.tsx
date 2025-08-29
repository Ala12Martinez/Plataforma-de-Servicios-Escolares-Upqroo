import React, { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { sendEmail } from "../../_mockApis/api/mail/emailService";

interface SendEmailModalProps {
  open: boolean;
  onClose: () => void;
  studentEmail: string;
}

const SendEmailModal: React.FC<SendEmailModalProps> = ({
  open,
  onClose,
  studentEmail,
}) => {
  const [to, setTo] = useState(studentEmail);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState(
    "<p>Escribe aquí tu mensaje en HTML</p>"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    setTo(studentEmail);
  }, [studentEmail]);

  const handleSendEmail = async () => {
    setLoading(true);
    setError("");

    try {
      await sendEmail({ to, subject, html: message }, token!);
      setSubject("");
      setMessage("<p>Escribe aquí tu mensaje en HTML</p>");
      onClose();
      alert("Correo enviado con éxito");
    } catch (error) {
      setError("Error al enviar el correo. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="send-email-modal">
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
        }}
      >
        <Typography variant="h6" component="h2" gutterBottom>
          Enviar Correo
        </Typography>

        <TextField
          fullWidth
          label="Asunto"
          value={subject}
          onChange={e => setSubject(e.target.value)}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Mensaje (HTML)"
          multiline
          rows={4}
          value={message}
          onChange={e => setMessage(e.target.value)}
          margin="normal"
          helperText="Puedes usar etiquetas HTML para formatear el mensaje"
        />

        {error && (
          <Typography color="error" variant="body2" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        <Box mt={3} display="flex" justifyContent="flex-end">
          <Button onClick={onClose} sx={{ mr: 2 }}>
            Cancelar
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSendEmail}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Enviar"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default SendEmailModal;
