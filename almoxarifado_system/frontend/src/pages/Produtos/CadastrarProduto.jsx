import { useState } from "react";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CadastrarProduto = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    sku: "",
    quantidade: 0,
    quantidadeMinima: 10,
    unidade: "caixa",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "quantidade" || name === "quantidadeMinima" ? parseInt(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.nome || !formData.sku) {
      setError("Nome e SKU são obrigatórios");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/produtos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          dataCriacao: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error("Erro ao cadastrar produto");

      setSuccess(true);
      setFormData({
        nome: "",
        descricao: "",
        sku: "",
        quantidade: 0,
        quantidadeMinima: 10,
        unidade: "caixa",
      });

      setTimeout(() => {
        navigate("/produtos/consultar");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h2 className="mb-4">Cadastrar Novo Produto</h2>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && (
            <Alert variant="success">Produto cadastrado com sucesso! Redirecionando...</Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nome do Produto *</Form.Label>
              <Form.Control
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: Parafuso M6"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descrição</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                placeholder="Descrição do produto"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>SKU *</Form.Label>
              <Form.Control
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="Ex: PAR-M6-001"
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Quantidade Inicial</Form.Label>
                  <Form.Control
                    type="number"
                    name="quantidade"
                    value={formData.quantidade}
                    onChange={handleChange}
                    min="0"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Quantidade Mínima</Form.Label>
                  <Form.Control
                    type="number"
                    name="quantidadeMinima"
                    value={formData.quantidadeMinima}
                    onChange={handleChange}
                    min="1"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Unidade</Form.Label>
              <Form.Select name="unidade" value={formData.unidade} onChange={handleChange}>
                <option value="caixa">Caixa</option>
                <option value="unidade">Unidade</option>
                <option value="kg">Kg</option>
                <option value="litro">Litro</option>
                <option value="metro">Metro</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit">
                Cadastrar
              </Button>
              <Button variant="secondary" onClick={() => navigate("/produtos/consultar")}>
                Cancelar
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default CadastrarProduto;
