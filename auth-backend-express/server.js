const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simular Login (Para que tu frontend reciba el Token)
app.post('/auth/login', (req, res) => {
    console.log('Login recibido');
    res.json({ access_token: "TOKEN_DE_PRUEBA_JORGE_LUIS_2026" });
});

// Simular Perfil (Para que se vean datos en la pantalla de Perfil)
app.get('/auth/profile', (req, res) => {
    res.json({ id: 1, email: "jorge@correo.com", nombre: "Jorge Luis" });
});

app.use(cors()); // Esto permite que el puerto 5174 hable con el 3000

app.listen(3000, () => {
    console.log('🚀 Backend simulado en http://localhost:3000');
});