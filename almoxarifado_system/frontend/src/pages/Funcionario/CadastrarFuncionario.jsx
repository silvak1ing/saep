import { useState } from "react";
import { Container, Form, Button, Row, Col, Alert, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CadastrarFuncionario = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    confsenha: "",
    cargo: "",
    numero: "",
    cpf: "",
    imagemUrl: null,
  });
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar tamanho da imagem (máximo 2MB)
      if (file.size > 2 * 1024 * 1024) {
        setError("Imagem muito grande. Máximo 2MB.");
        return;
      }

      // Converter imagem para base64
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          imagemUrl: reader.result,
        });
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validações
    if (!formData.nome || !formData.email || !formData.senha || !formData.cargo) {
      setError("Nome, email, senha e cargo são obrigatórios");
      return;
    }

    if (formData.senha !== formData.confsenha) {
      setError("As senhas não conferem");
      return;
    }

    if (formData.senha.length < 3) {
      setError("A senha deve ter no mínimo 3 caracteres");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          senha: formData.senha,
          cargo: formData.cargo,
          numero: formData.numero,
          cpf: formData.cpf,
          imagemUrl: formData.imagemUrl || "https://www.shutterstock.com/image-photo/leipzig-germany-june-18-2024-600nw-2480563319.jpg",
          role: "operador",
        }),
      });

      if (!response.ok) throw new Error("Erro ao cadastrar funcionário");

      setSuccess(true);
      setFormData({
        nome: "",
        email: "",
        senha: "",
        confsenha: "",
        cargo: "",
        numero: "",
        cpf: "",
        imagemUrl: null,
      });
      setPreview(null);

      setTimeout(() => {
        navigate("/funcionario/consultar");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h2 className="mb-4">Cadastrar Novo Funcionário</h2>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && (
            <Alert variant="success">Funcionário cadastrado com sucesso! Redirecionando...</Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {/* Preview da Imagem */}
            <div className="text-center mb-4">
              {preview ? (
                <Image
                  src={preview}
                  roundedCircle
                  width={150}
                  height={150}
                  style={{ objectFit: "cover", border: "3px solid #007bff" }}
                />
              ) : (
                <div
                  style={{
                    width: "150px",
                    height: "150px",
                    margin: "0 auto",
                    backgroundColor: "#e9ecef",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "3px dashed #007bff",
                  }}
                >
                  <span className="text-muted">Sem imagem</span>
                </div>
              )}
            </div>

            {/* Upload de Imagem */}
            <Form.Group className="mb-3">
              <Form.Label>Foto de Perfil</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <Form.Text className="text-muted">
                Máximo 2MB. Formatos: JPG, PNG, GIF
              </Form.Text>
            </Form.Group>

            {/* Nome */}
            <Form.Group className="mb-3">
              <Form.Label>Nome Completo *</Form.Label>
              <Form.Control
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: João Silva"
                required
              />
            </Form.Group>

            {/* Email */}
            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Ex: joao@almoxarifado.com"
                required
              />
            </Form.Group>

            {/* CPF */}
            <Form.Group className="mb-3">
              <Form.Label>CPF</Form.Label>
              <Form.Control
                type="text"
                name="cpf"
                value={formData.cpf}
                onChange={handleChange}
                placeholder="Ex: 123.456.789-00"
              />
            </Form.Group>

            {/* Telefone */}
            <Form.Group className="mb-3">
              <Form.Label>Telefone</Form.Label>
              <Form.Control
                type="tel"
                name="numero"
                value={formData.numero}
                onChange={handleChange}
                placeholder="Ex: (27) 99999-9999"
              />
            </Form.Group>

            {/* Cargo */}
            <Form.Group className="mb-3">
              <Form.Label>Cargo *</Form.Label>
              <Form.Select name="cargo" value={formData.cargo} onChange={handleChange} required>
                <option value="">Selecione um cargo</option>
                <option value="Operador">Operador</option>
                <option value="Supervisor">Supervisor</option>
                <option value="Gerente">Gerente</option>
                <option value="Administrador">Administrador</option>
              </Form.Select>
            </Form.Group>

            {/* Senha */}
            <Form.Group className="mb-3">
              <Form.Label>Senha *</Form.Label>
              <Form.Control
                type="password"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
                placeholder="Mínimo 3 caracteres"
                required
              />
            </Form.Group>

            {/* Confirmar Senha */}
            <Form.Group className="mb-3">
              <Form.Label>Confirmar Senha *</Form.Label>
              <Form.Control
                type="password"
                name="confsenha"
                value={formData.confsenha}
                onChange={handleChange}
                placeholder="Confirme a senha"
                required
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit">
                Cadastrar
              </Button>
              <Button variant="secondary" onClick={() => navigate("/funcionario/consultar")}>
                Cancelar
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default CadastrarFuncionario;
