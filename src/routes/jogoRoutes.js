 const express = require('express');
const router = express.Router();


const bibliotecaJogos = [
    { id: 1, titulo: "Resident Evil 4", console: "PS2", ano: 2005 },
    { id: 2, titulo: "God of War II", console: "PS2", ano: 2007 },
    { id: 3, titulo: "The Last of Us", console: "PS3", ano: 2013 }
];


router.get('/api/jogos', (req, res) => {
    res.status(200).json(bibliotecaJogos);
});


router.get('/api/jogos/:id', (req, res) => {
    const jogo = bibliotecaJogos.find(j => j.id === parseInt(req.params.id));
    if (!jogo) return res.status(404).json({ mensagem: "Jogo não encontrado" });
    res.json(jogo);
});

module.exports = router;