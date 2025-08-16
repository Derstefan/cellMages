import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT: number = 3000;

// Statische Dateien aus dem aktuellen Verzeichnis servieren
app.use(express.static(__dirname));

// CORS-Headers für alle Anfragen setzen
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Spezielle Behandlung für GLSL-Dateien
app.get('*.glsl', (req, res) => {
    res.type('text/plain');
    res.sendFile(path.join(__dirname, req.path));
});

// Hauptroute
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server läuft auf http://localhost:${PORT}`);
    console.log('Öffne deinen Browser und navigiere zu http://localhost:3000');
    console.log('Drücke Ctrl+C um den Server zu beenden');
});
