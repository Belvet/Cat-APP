const express = require("express");
const axios = require("axios");
const app = express();
// Servir archivos estáticos desde la carpeta public
app.use(express.static("public"));
const PORT = process.env.PORT || 3000;

/**
 * Endpoint API: /api/dolar
 * Trae la cotización del dólar (USD) respecto al peso argentino (ARS)
 * usando un servicio público sin API key.
 */
app.get("/api/dolar", async (req, res) => {
  try {
    // API de prueba: catfact.ninja
    const url = "https://catfact.ninja/fact";
    const { data } = await axios.get(url, { timeout: 8000 });
    console.log("Respuesta de la API catfact:", data);

    res.json({
      fact: data.fact,
      length: data.length,
      source: "catfact.ninja"
    });
  } catch (err) {
    console.error("Error consultando la API de prueba:", err.message);
    res.status(500).json({ error: "Fallo al obtener el dato de prueba" });
  }
});

/**
 * Página simple para ver el valor en el navegador:
 * http://localhost:3000/
 */
// ...el endpoint / se elimina porque ahora se sirve index.html desde public

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
