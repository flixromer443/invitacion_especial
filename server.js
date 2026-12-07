
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'respuestas.json');

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/respuesta', (req, res) => {

    const { respuesta, etapa, plan } = req.body || {};

    const permitidas = ['si', 'no'];

    if (
        !permitidas.includes(respuesta) ||
        typeof etapa !== 'string'
    ) {
        return res.status(400).json({
            ok: false,
            error: 'Respuesta inválida'
        });
    }

    let respuestas = [];

    try {

        if (fs.existsSync(DATA_FILE)) {

            respuestas = JSON.parse(
                fs.readFileSync(DATA_FILE, 'utf8')
            );

            if (!Array.isArray(respuestas)) {
                respuestas = [];
            }
        }

    } catch (error) {

        return res.status(500).json({
            ok: false,
            error: 'No se pudo leer el archivo JSON'
        });

    }

    const registro = {
        respuesta,
        etapa,
        fecha: new Date().toISOString()
    };

    if (
        respuesta === 'si' &&
        plan &&
        typeof plan.fecha === 'string' &&
        typeof plan.hora === 'string'
    ) {

        registro.plan = {
            fecha: plan.fecha,
            hora: plan.hora
        };

    }

    respuestas.push(registro);

    try {

        fs.writeFileSync(
            DATA_FILE,
            JSON.stringify(respuestas, null, 2),
            'utf8'
        );

        res.json({
            ok: true
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            error: 'No se pudo guardar la respuesta'
        });

    }

});

app.listen(PORT, () => {

    console.log(
        `Invitación disponible en http://localhost:${PORT}`
    );

});
