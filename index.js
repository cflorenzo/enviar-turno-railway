import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/api/enviarTurno", async (req, res) => {
  const { nombre, email, telefono, fecha, hora, mensaje } = req.body;

  if (!nombre || !email || !telefono || !fecha || !hora || !mensaje) {
    return res.status(400).json({ error: "Faltan datos obligatorios." });
  }

  try {
    const result = await resend.emails.send({
      from: "Luisina Aquino <onboarding@resend.dev>",
      to: [email, "psicologa.luisina@gmail.com"],
      subject: "Nuevo turno solicitado ✔️",
      text: `Hola ${nombre}!\n\nGracias por solicitar un turno para el ${fecha} a las ${hora}.\n\nMensaje del paciente:\n"${mensaje}"\n\nTeléfono de contacto: ${telefono}`,
    });

    res.status(200).json({ success: true, id: result?.id });
  } catch (err) {
    console.error("Error al enviar email:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});