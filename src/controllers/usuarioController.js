
exports.cadastrarUsuario = (req, res) => {
  
    const { nome, email, cpf } = req.body;

    console.log("--- Novo Cadastro Recebido ---");
    console.log(`Nome: ${nome}`);
    console.log(`Email: ${email}`);
    console.log(`CPF: ${cpf}`);

    
    res.status(201).json({
        mensagem: "Usuário cadastrado com sucesso no Legado Gaming!",
        dadosRecebidos: { nome, email }
    });
};