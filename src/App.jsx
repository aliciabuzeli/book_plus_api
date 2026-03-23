import {BrowserRouter,Route, Routes} from 'react-router-dom'
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Catalogo from "./components/Catalogo.jsx";
import CatalogoDeLivros from "./pages/CatalogoDeLivros.jsx";
import DetalhesDoLivro from "./pages/DetalhesDoLivro.jsx";
import Login from "./pages/Login.jsx";
import PaginaDeCadastro from "./pages/PaginaDeCadastro.jsx";
import PaginaNaoEncontrada from "./pages/PaginaNaoEncontrada.jsx";
// import {useState} from "react"

// export default function App() {
//
//     const [mensagem , setMensagem ] = useState("")
//
//     async function buscaLivro() {
//         var retorno = await fetch("https://apps-api-livros.ucxocw.easypanel.host/", {
//             method: "GET",
//             headers: {
//                 Accept: "application/json",
//                 "Content-Type": "application/json",
//             }
//         })
//
//         retorno = await retorno.json()
//
//         console.log(retorno);
//     }


    import {useEffect, useState} from "react";

    export default function App() {
        const [total, setTotal] = useState(0);
        const [livros, setLivros] = useState([]);

        async function buscarLivros() {
            let busca = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livro", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            busca = await busca.json()

            setLivros(busca.livros);
            setTotal(busca.total);

            console.log("Calopsita")
        }

        useEffect(function () {
            buscarLivros()
        }, [])

        return (
            <>

                <BrowserRouter>
                    <Header />

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/catalogo" element={<CatalogoDeLivros />} />
                        <Route path="/detalhes/:id" element={<DetalhesDoLivro />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/cadastro" element={<PaginaDeCadastro />} />
                        <Route path="*" element={<PaginaNaoEncontrada />} />
                    </Routes>

                </BrowserRouter>

                <div>
                    <h1>Listagem de Livros</h1>
                    <p>Total de livros {total}</p>

                    {livros.map(function (livro, index) {
                        return (
                                <div key={index}>
                                    <img key={index} src={livro.imagem} />
                                    <h2>{livro.titulo}</h2>
                                    <h3>{livro.autor}</h3>
                                    <p>{livro.categoria}</p>
                                </div>
                            )
                        })}
                </div>
            </>
        )
    }


   