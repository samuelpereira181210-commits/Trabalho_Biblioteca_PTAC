import { useState } from "react"
import { consultar } from "../lib/consulta"

export default function BookCard ({livro, emprestimosFeitos, funcEmprestar}){
    const { titulo, autor, genero, paginas, disponivel, capa} = livro
    const botaoDesabilitado = !disponivel || emprestimosFeitos
    const botaoEmprestimo = emprestimosFeitos ? 'Já foi emprestado.' : disponivel ? 'Emprestar' : 'indisponível no momento.'
    const [consulta, setConsulta ] = useState(null)
    
    async function consultaDisponivel() {
        setConsulta('load')
        const resultado = await consultar(livro)
        setConsulta(resultado && !emprestimosFeitos)
    }


    return (
        <article className="flex flex-col sm:flex-row items-center gap-4  rounded-lg bg-white border-4 border-amber-300 border-t-4 p-4 shadow-sm hover:shadow-md hover:amber-400">
            <div className="flex items-center justify-center">
                {capa ? (
                    <img src={capa} alt={titulo} className="w-full h-full object-cover" />
                ) : (
                    <span className="text-lg font-bold text-red-900/50">Sem capa</span>
                )}
            </div>
            <div className="flex flex-col items-start text-left gap-1 w-full">
                <h2 className="text-ase sm:text-lg font-semibold">{titulo}</h2>
                <span className="text-xs sm:text-sm">Autor: {autor}</span>
                <span className="text-xs sm:text-sm">Gênero: {genero}</span>
                <span className="text-xs sm:text-sm">Número de paginas: {paginas}</span>
            <div className="flex flex-col gap w-full mt-auto pt2">    
                <button
                onClick={() => funcEmprestar(livro)}
                disabled={botaoDesabilitado}
                className="mt-2.5 bg-gray-600 rounded-2xl px-4 py-2 text-white hover:bg-gray-400 focus:outline-2outline-gray-600 disabled:cursor-not-allowed"
                >{botaoEmprestimo}</button>
                <button
                onClick={() => consultaDisponivel()}
                className="mt-2.5 bg-gray-600 rounded-2xl px-4 py-2 text-white hover:bg-gray-400"
                >
                {consulta === 'load' ? 'Carregando...' : 'Consultar disponibilidade'}
                </button>
                {consulta == true && <p className="text-sm text-green-400">*Disponível para Empréstimo</p>}
                {consulta == false && <p className="text-sm text-red-400">*Indisponível no Momento</p>}
            </div>
            </div>
        </article>
    )
}