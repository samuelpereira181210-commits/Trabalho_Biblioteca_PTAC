export default function LoanPanel ({emprestimosFeitos, devolucao}){
    
    return (
        <section className=" w-full md:sticky md:top-1.5 bg-gray-200 rounded">
            <div className="text-xl font-semibold">
                <h1>Emprestimos ativos</h1>
            </div>
                {
                    emprestimosFeitos.length === 0 ? 
                    <span className="text-sm/7">Nenhum emprestimo feito.</span> :
                    <ul className="text-sm/7">
                        {emprestimosFeitos.map((livro) => (
                        <li key={livro.id}
                            className="flex flex-row items-center justify-between gap-2 bg-gray-100 p-2 rounded-b-sm font-semibold">
                            <span className="min-w-0 wrap-break-word">{livro.titulo}</span>
                            <button
                            onClick={() => devolucao(livro.id)}
                            className=""
                            >devolver</button>
                        </li>
                    ))}
                    </ul>
                }
        </section>
    )
}