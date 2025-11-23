// Importando o css da barra de navegação
import styles from "./BarraNavegacao.module.css";

// Importar os componentes do bootstrap
import { Nav, Navbar, NavDropdown, Image, Accordion } from "react-bootstrap";

// Importando os links do router
import { NavLink } from "react-router-dom";

// Importar as informações do contexto autenticação de usuário
import { AuthContext } from "../../contexts/UserContext.jsx";
import { useContext } from "react";

// Importanto os icones
import { FaBoxOpen } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { RiFunctionAddFill } from "react-icons/ri";
import { TbListSearch } from "react-icons/tb"; 

const BarraNavegacao = () => {
  // importar o nome de usuario logado e funcao logout
  const { usuarioNome, logout } = useContext(AuthContext);

  // Guarda o id do usuário atual
  const idAtual = localStorage.getItem("id");

  // Guarda a imagem do usuário atual
  const imagemAtual = localStorage.getItem("imagemPerfil");

  // Imagem padrão
  const semImagem =
    "https://www.shutterstock.com/image-photo/leipzig-germany-june-18-2024-600nw-2480563319.jpg";

  // Função para verificar se a imagem é válida
  const getImagemValida = () => {
    if (!imagemAtual || imagemAtual === "null" || imagemAtual === "") {
      return semImagem;
    }
    return imagemAtual;
  };

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-white bg-custom-blue min-vh-100 max-vh-100"
      style={{ width: "250px" , borderBottomRightRadius: "20px", borderTopRightRadius: "20px" }}
    >
      {/* Logo da empresa */}

      <Navbar.Brand
        as={NavLink}
        to="/home"
        className="text-white mb-3 "
        style={{ textAlign: "center" }}
      >
        
        <span className="fs-2 " style={{ color: "#00FFCC" }}>A </span>
        <span className="fs-2 ms-1 me-2">Almoxarifado</span>
      </Navbar.Brand>

      <hr className="border-white"  />

      {/* Opções de menu */}
      <Nav className="flex-column mb-auto bg-custom-blue" >

        {/* Criando o arcordeon */}
        <Accordion flush className="flex-column mb-auto bg-custom-blue " defaultActiveKey>
          {/* Páginas Produtos */}
          <Accordion.Item eventKey="0" className=" text-white bg-custom-blue mb-3">
            <Accordion.Header
              className={styles.accordionHeader}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "0.75rem 0.5rem",
              }}
            >
              <FaBoxOpen className="fs-4 mb-2"/>
              <span className="ms-2 fs-4 mb-2"> Produtos </span>
            </Accordion.Header>
            <Accordion.Body className={`p-0 bg-custom-blue ${styles.accordionBody}`}>
              <Nav className="flex-column">
                {/* Opção 1 */}
                <Nav.Link
                  as={NavLink}
                  to="/produtos"
                  className="text-white ps-4"
                >
                  <RiFunctionAddFill className="fs-4 mb-2"/>
                  <span className="ms-2 fs-5 fs-5"> Cadastrar  </span>
                </Nav.Link>
                {/* Opção 2 */}
                <Nav.Link
                  as={NavLink}
                  to="/produtos/consultar"
                  className="text-white ps-4"
                >
                  <TbListSearch className="fs-4 mb-2"/>
                  <span className="ms-2 fs-5 fs-5"> Consultar  </span>
                </Nav.Link>
              </Nav>
            </Accordion.Body>
          </Accordion.Item>
          {/* fim produtos */}

          {/* Páginas Movimentações */}
          <Accordion.Item eventKey="1" className=" text-white bg-custom-blue mb-3">
            <Accordion.Header
              className={styles.accordionHeader}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "0.75rem 0.5rem",
              }}
            >
              <FaHistory className="fs-4 mb-2"/>
              <span className="ms-2 fs-4 mb-2"> Movimentações </span>
            </Accordion.Header>
            <Accordion.Body className={`p-0 bg-custom-blue ${styles.accordionBody}`}>
              <Nav className="flex-column">
                {/* Opção 1 */}
                <Nav.Link
                  as={NavLink}
                  to="/movimentacoes"
                  className="text-white ps-4"
                >
                  <RiFunctionAddFill className="fs-4 mb-2"/>
                  <span className="ms-2 fs-5 fs-5"> Registrar  </span>
                </Nav.Link>
                {/* Opção 2 */}
                <Nav.Link
                  as={NavLink}
                  to="/movimentacoes/historico"
                  className="text-white ps-4"
                >
                  <TbListSearch className="fs-4 mb-2"/>
                  <span className="ms-2 fs-5 fs-5"> Histórico  </span>
                </Nav.Link>
              </Nav>
            </Accordion.Body>
          </Accordion.Item>
          {/* fim movimentações */}

          {/* Alertas */}
          <Accordion.Item eventKey="2" className="bg-custom-blue text-white mb-3">
            <Accordion.Header
              className={styles.accordionHeader}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "0.75rem 0.5rem",
              }}
            >
              <FaBell className="fs-4 mb-2"/>
              <span className="ms-2 fs-4 mb-2"> Alertas </span>
            </Accordion.Header>
            <Accordion.Body className={`p-0 bg-custom-blue ${styles.accordionBody}`}>
              <Nav className="flex-column">
                <Nav.Link
                  as={NavLink}
                  to="/alertas"
                  className="text-white ps-4"
                >
                  <FaBell className="fs-4 mb-2"/>
                  <span className="ms-2 fs-5 fs-5">
                    Ver Alertas
                  </span>
                </Nav.Link>
              </Nav>
            </Accordion.Body>
          </Accordion.Item>
          {/* fim alertas */}
        </Accordion>
      </Nav>

      {/* Visualizar foto e nome do perfil, e opções */}
      <Nav className=" dropdown pb-4">
        <NavDropdown
          title={
            <span className=" text-white align-items-center">
              <Image
                src={getImagemValida()}
                width={60}
                height={60}
                roundedCircle
                className="ms-5 mt-1 me-3"
                style={{ objectFit: "cover" }}
              />
              
            </span>
          }
          menuVariant="dark"
        >
          {/* Voltar pra tela de login */}
          <NavDropdown.Item as={NavLink} to="/login" onClick={logout}>
            Sair
          </NavDropdown.Item>
        </NavDropdown>
      </Nav>
    </div>
  );
};

export default BarraNavegacao;
