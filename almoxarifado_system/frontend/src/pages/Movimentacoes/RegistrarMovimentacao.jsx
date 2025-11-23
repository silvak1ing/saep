import { useState, useEffect } from "react";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const RegistrarMovimentacao = () => {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [formData, setFormData] = useState({
    produtoId: "",
    tipo: "entrada",
    quantidade: 0,
    motivo: "",
    usuarioId: localStorage.getItem("id") || 1,
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodResponse = await fetch("http://localhost:5000/produtos");
        const usuResponse = await fetch("http://localhost:5000/usuarios");

        if (!prodResponse.ok || !usuResponse.ok) {
          throw new Error("Erro ao buscar dados");
        }

        const prodData = await prodResponse.json();
        const usuData = await usuResponse.json();

        setProdutos(prodData);
        setUsuarios(usuData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "quantidade" || name === "produtoId" || name === "usuarioId" ? parseInt(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.produtoId || formData.quantidade <= 0) {
      setError("Selecione um produto e informe uma quantidade válida");
      return;
    }

    try {
      // Buscar o produto para atualizar a quantidade
      const prodResponse = await fetch(`http://localhost:5000/produtos/${formData.produtoId}`);
      const produto = await prodResponse.json();

      let novaQuantidade = produto.quantidade;
      if (formData.tipo === "entrada") {
        novaQuantidade += formData.quantidade;
      } else {
        if (produto.quantidade < formData.quantidade) {
          setError("Quantidade em estoque insuficiente");
          return;
        }
        novaQuantidade -= formData.quantidade;
      }

      // Atualizar quantidade do produto
      await fetch(`http://localhost:5000/produtos/${formData.produtoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...produto, quantidade: novaQuantidade }),
      });

      // Registrar movimentação
      const movResponse = await fetch("http://localhost:5000/movimentacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          dataMovimentacao: new Date().toISOString(),
        }),
      });

      if (!movResponse.ok) throw new Error("Erro ao registrar movimentação");

      setSuccess(true);
      setFormData({
        produtoId: "",
        tipo: "entrada",
        quantidade: 0,
        motivo: "",
        usuarioId: localStorage.getItem("id") || 1,
      });

      setTimeout(() => {
        navigate("/movimentacoes/historico");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="text-center mt-5">Carregando...</div>;

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h2 className="mb-4">Registrar Movimentação</h2>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && (
            <Alert variant="success">Movimentação registrada com sucesso! Redirecionando...</Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Tipo de Movimentação *</Form.Label>
              <Form.Select name="tipo" value={formData.tipo} onChange={handleChange}>
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Produto *</Form.Label>
              <Form.Select
                name="produtoId"
                value={formData.produtoId}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um produto</option>
                {produtos.map((prod) => (
                  <option key={prod.id} value={prod.id}>
                    {prod.nome} (SKU: {prod.sku}) - Estoque: {prod.quantidade}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Quantidade *</Form.Label>
              <Form.Control
                type="number"
                name="quantidade"
                value={formData.quantidade}
                onChange={handleChange}
                min="1"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Motivo</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="motivo"
                value={formData.motivo}
                onChange={handleChange}
                placeholder="Ex: Compra fornecedor, Venda cliente, Devolução"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Responsável</Form.Label>
              <Form.Select name="usuarioId" value={formData.usuarioId} onChange={handleChange}>
                {usuarios.map((usu) => (
                  <option key={usu.id} value={usu.id}>
                    {usu.nome}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit">
                Registrar
              </Button>
              <Button variant="secondary" onClick={() => navigate("/movimentacoes/historico")}>
                Cancelar
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default RegistrarMovimentacao;
