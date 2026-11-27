const usuarioController = {
  criarUsuario: (req, res) => {
    const { nome, idade } = req.body;

    if (!nome || !idade) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'todos os campos (nome e idade) são obrigatórios.',
      });
    }

    const novoUsuario = {
      nome: String(nome).toUpperCase(),
      idade: Number(idade),
      criadoEm: new Date().toISOString(),
    };

    return res.status(201).json({ sucesso: true, usuario: novoUsuario });
  },
};

module.exports = usuarioController;
