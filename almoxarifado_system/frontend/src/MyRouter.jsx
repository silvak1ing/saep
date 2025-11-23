import { Children } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import PaginaErro from "./pages/PaginaErro";
import Login from "./pages/Login";
import Home from "./pages/Home";
import RotasProtegidas from "./pages/RotasProtegidas";

// Importação Produtos
import VerProdutos from "./pages/Produtos/VerProdutos"
import CadastrarProduto from "./pages/Produtos/CadastrarProduto"
import EditarProduto from "./pages/Produtos/EditarProduto"

// Importação Movimentações
import RegistrarMovimentacao from "./pages/Movimentacoes/RegistrarMovimentacao"
import VerMovimentacoes from "./pages/Movimentacoes/VerMovimentacoes"

// Importação Alertas
import Alertas from "./pages/Alertas/Alertas"

const router = createBrowserRouter([
  {
        path:"/",
        element: <App />,
        errorElement: <PaginaErro />,
        children: [
            {
                index: true,
                element: <Login />
            },
            {
                path:"login",
                element: <Login />
            }
        ]
    },
    {
        path: "/",
        element: <RotasProtegidas />,
        errorElement: <PaginaErro />,
        children:[
            {
                path: "home",
                element: <Home />
            },
            // Criando rota de Produtos
            {
                path: "produtos",
                children:[
                    {
                        index: true,
                        element: <CadastrarProduto />
                    },
                    {
                        path: "consultar",
                        element: <VerProdutos />
                    },
                    {
                        path: "editar/:id",
                        element: <EditarProduto />
                    }
                ]
            },
            // Criando rota de Movimentações
            {
                path: "movimentacoes",
                children:[
                    {
                        index: true,
                        element: <RegistrarMovimentacao />
                    },
                    {
                        path: "historico",
                        element: <VerMovimentacoes />
                    }
                ]
            },
            // Criando rota de Alertas
            {
                path: "alertas",
                element: <Alertas />
            }
        ]
    }
 ])
export default router;
