import { useState, useEffect } from "react";
import { Table, Button, Container, Row, Col, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const VerProdutos = () => {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProdutos = async () => {
      try {
        const response = await fetch("http://localhost:5000/produtos");
        if (!response.ok) throw new Error("Erro ao buscar produtos");
        const data = await response.json();
        setProdutos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProdutos();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja deletar este produto?")) {
      try {
        const response = await fetch(`http://localhost:5000/produtos/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Erro ao deletar produto");
        setProdutos(produtos.filter((p) => p.id !== id));
      } catch (err) {
        alert("Erro ao deletar: " + err.message);
      }
    }
  };

  const getStatusBadge = (quantidade, minima) => {
    if (quantidade < minima) {
      return <Badge bg="danger">Estoque Baixo</Badge>;
    } else if (quantidade < minima * 1.5) {
      return <Badge bg="warning">Atenção</Badge>;
    }
    return <Badge bg="success">OK</Badge>;
  };

  if (loading) return <div className="text-center mt-5">Carregando...</div>;
  if (error) return <div className="text-center mt-5 text-danger">Erro: {error}</div>;

  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h2>Produtos</h2>
        </Col>
        <Col className="text-end">
          <Link to="/produtos">
            <Button variant="primary">Novo Produto</Button>
          </Link>
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Quantidade</th>
            <th>Mínima</th>
            <th>Unidade</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td>{produto.sku}</td>
              <td>{produto.nome}</td>
              <td>{produto.descricao}</td>
              <td>{produto.quantidade}</td>
              <td>{produto.quantidadeMinima}</td>
              <td>{produto.unidade}</td>
              <td>{getStatusBadge(produto.quantidade, produto.quantidadeMinima)}</td>
              <td>
                <Link to={`/produtos/editar/${produto.id}`}>
                  <Button variant="info" size="sm" className="me-2">
                    <FaEdit /> Editar
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(produto.id)}
                >
                  <FaTrash /> Deletar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {produtos.length === 0 && (
        <div className="text-center mt-5">
          <p>Nenhum produto cadastrado</p>
        </div>
      )}
    </Container>
  );
};

export default VerProdutos;
