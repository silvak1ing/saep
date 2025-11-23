import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Badge, Alert, Button } from "react-bootstrap";
import { FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const Alertas = () => {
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

  const produtosComEstoqueBaixo = produtos.filter(
    (p) => p.quantidade < p.quantidadeMinima
  );

  const produtosComAtencao = produtos.filter(
    (p) =>
      p.quantidade >= p.quantidadeMinima &&
      p.quantidade < p.quantidadeMinima * 1.5
  );

  const produtosComEstoqueOk = produtos.filter(
    (p) => p.quantidade >= p.quantidadeMinima * 1.5
  );

  if (loading) return <div className="text-center mt-5">Carregando...</div>;
  if (error) return <div className="text-center mt-5 text-danger">Erro: {error}</div>;

  return (
    <Container className="mt-5">
      <h2 className="mb-4">Sistema de Alertas de Estoque</h2>

      {/* Resumo */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="text-center bg-danger text-white">
            <Card.Body>
              <h5>Estoque Crítico</h5>
              <h2>{produtosComEstoqueBaixo.length}</h2>
              <p>Produtos abaixo do mínimo</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center bg-warning text-dark">
            <Card.Body>
              <h5>Atenção</h5>
              <h2>{produtosComAtencao.length}</h2>
              <p>Produtos em atenção</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center bg-success text-white">
            <Card.Body>
              <h5>Estoque OK</h5>
              <h2>{produtosComEstoqueOk.length}</h2>
              <p>Produtos com estoque adequado</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Alertas Críticos */}
      {produtosComEstoqueBaixo.length > 0 && (
        <div className="mb-4">
          <h4 className="text-danger mb-3">
            <FaExclamationTriangle className="me-2" />
            Produtos com Estoque Crítico
          </h4>
          <Row>
            {produtosComEstoqueBaixo.map((produto) => (
              <Col md={6} lg={4} key={produto.id} className="mb-3">
                <Card className="border-danger">
                  <Card.Body>
                    <Card.Title>{produto.nome}</Card.Title>
                    <Card.Text>
                      <strong>SKU:</strong> {produto.sku}
                      <br />
                      <strong>Quantidade Atual:</strong>{" "}
                      <span className="text-danger">{produto.quantidade}</span>
                      <br />
                      <strong>Mínima:</strong> {produto.quantidadeMinima}
                      <br />
                      <strong>Diferença:</strong>{" "}
                      <span className="text-danger">
                        -{produto.quantidadeMinima - produto.quantidade}
                      </span>
                    </Card.Text>
                    <Badge bg="danger">CRÍTICO</Badge>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {/* Alertas de Atenção */}
      {produtosComAtencao.length > 0 && (
        <div className="mb-4">
          <h4 className="text-warning mb-3">
            <FaExclamationTriangle className="me-2" />
            Produtos em Atenção
          </h4>
          <Row>
            {produtosComAtencao.map((produto) => (
              <Col md={6} lg={4} key={produto.id} className="mb-3">
                <Card className="border-warning">
                  <Card.Body>
                    <Card.Title>{produto.nome}</Card.Title>
                    <Card.Text>
                      <strong>SKU:</strong> {produto.sku}
                      <br />
                      <strong>Quantidade Atual:</strong>{" "}
                      <span className="text-warning">{produto.quantidade}</span>
                      <br />
                      <strong>Mínima:</strong> {produto.quantidadeMinima}
                      <br />
                      <strong>Acima do Mínimo:</strong>{" "}
                      <span className="text-warning">
                        +{produto.quantidade - produto.quantidadeMinima}
                      </span>
                    </Card.Text>
                    <Badge bg="warning">ATENÇÃO</Badge>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {/* Produtos com Estoque OK */}
      {produtosComEstoqueOk.length > 0 && (
        <div className="mb-4">
          <h4 className="text-success mb-3">
            <FaCheckCircle className="me-2" />
            Produtos com Estoque Adequado
          </h4>
          <Row>
            {produtosComEstoqueOk.map((produto) => (
              <Col md={6} lg={4} key={produto.id} className="mb-3">
                <Card className="border-success">
                  <Card.Body>
                    <Card.Title>{produto.nome}</Card.Title>
                    <Card.Text>
                      <strong>SKU:</strong> {produto.sku}
                      <br />
                      <strong>Quantidade Atual:</strong>{" "}
                      <span className="text-success">{produto.quantidade}</span>
                      <br />
                      <strong>Mínima:</strong> {produto.quantidadeMinima}
                    </Card.Text>
                    <Badge bg="success">OK</Badge>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {/* Se não houver alertas */}
      {produtosComEstoqueBaixo.length === 0 &&
        produtosComAtencao.length === 0 &&
        produtosComEstoqueOk.length === 0 && (
          <Alert variant="info">Nenhum produto cadastrado no sistema</Alert>
        )}

      {/* Botão para registrar movimentação */}
      {produtosComEstoqueBaixo.length > 0 && (
        <div className="mt-4 text-center">
          <Link to="/movimentacoes">
            <Button variant="primary" size="lg">
              Registrar Entrada de Produtos
            </Button>
          </Link>
        </div>
      )}
    </Container>
  );
};

export default Alertas;
