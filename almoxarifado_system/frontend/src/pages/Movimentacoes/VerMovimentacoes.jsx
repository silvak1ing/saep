import { useState, useEffect } from "react";
import { Table, Container, Row, Col, Badge, Form } from "react-bootstrap";

const VerMovimentacoes = () => {
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroProduto, setFiltroProduto] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const movResponse = await fetch("http://localhost:5000/movimentacoes");
        const prodResponse = await fetch("http://localhost:5000/produtos");
        const usuResponse = await fetch("http://localhost:5000/usuarios");

        if (!movResponse.ok || !prodResponse.ok || !usuResponse.ok) {
          throw new Error("Erro ao buscar dados");
        }

        const movData = await movResponse.json();
        const prodData = await prodResponse.json();
        const usuData = await usuResponse.json();

        setMovimentacoes(movData);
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

  const getNomeProduto = (produtoId) => {
    const produto = produtos.find((p) => p.id === produtoId);
    return produto ? produto.nome : "Desconhecido";
  };

  const getNomeUsuario = (usuarioId) => {
    const usuario = usuarios.find((u) => u.id === usuarioId);
    return usuario ? usuario.nome : "Desconhecido";
  };

  const getTipoBadge = (tipo) => {
    return tipo === "entrada" ? (
      <Badge bg="success">Entrada</Badge>
    ) : (
      <Badge bg="danger">Saída</Badge>
    );
  };

  const formatarData = (data) => {
    return new Date(data).toLocaleString("pt-BR");
  };

  const movimentacoesFiltradasFiltradas = movimentacoes.filter((mov) => {
    const passaTipo = !filtroTipo || mov.tipo === filtroTipo;
    const passaProduto = !filtroProduto || mov.produtoId === parseInt(filtroProduto);
    return passaTipo && passaProduto;
  });

  if (loading) return <div className="text-center mt-5">Carregando...</div>;
  if (error) return <div className="text-center mt-5 text-danger">Erro: {error}</div>;

  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h2>Histórico de Movimentações</h2>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filtrar por Tipo</Form.Label>
            <Form.Select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
              <option value="">Todos</option>
              <option value="entrada">Entrada</option>
              <option value="saida">Saída</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filtrar por Produto</Form.Label>
            <Form.Select
              value={filtroProduto}
              onChange={(e) => setFiltroProduto(e.target.value)}
            >
              <option value="">Todos</option>
              {produtos.map((prod) => (
                <option key={prod.id} value={prod.id}>
                  {prod.nome}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Data/Hora</th>
            <th>Produto</th>
            <th>Tipo</th>
            <th>Quantidade</th>
            <th>Motivo</th>
            <th>Responsável</th>
          </tr>
        </thead>
        <tbody>
          {movimentacoesFiltradasFiltradas.map((mov) => (
            <tr key={mov.id}>
              <td>{formatarData(mov.dataMovimentacao)}</td>
              <td>{getNomeProduto(mov.produtoId)}</td>
              <td>{getTipoBadge(mov.tipo)}</td>
              <td>{mov.quantidade}</td>
              <td>{mov.motivo || "-"}</td>
              <td>{getNomeUsuario(mov.usuarioId)}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {movimentacoesFiltradasFiltradas.length === 0 && (
        <div className="text-center mt-5">
          <p>Nenhuma movimentação encontrada</p>
        </div>
      )}
    </Container>
  );
};

export default VerMovimentacoes;
