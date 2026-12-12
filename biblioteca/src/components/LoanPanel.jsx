export default function LoanPanel ({emprestimosFeitos, devolucao}){
    
    return (
        <section className=" w-full md:sticky md:top-3 bg-white border-2 border-amber-300 border-t-4 rounded-lg p-3 sm:p-4">
            <div className="border-b border-amber-200 pb-2 mb-2.5">
                <h1 className="text-lg sm:text-xl font-bold text-red-950">Emprestimos ativos</h1>
            </div>
                {
                    emprestimosFeitos.length === 0 ? 
                    <span className="text-sm text-red-700">Nenhum Emprestimo feito</span> :
                    <ul className=" flex flex-col gap-2 text-sm">
                        {emprestimosFeitos.map((livro) => (
                        <li key={livro.id}
                            className="flex flex-row items-center justify-between gap-2 bg-gray-100 border border-2 border-black p-2.5 rounded-md font-semibold">
                            <span className="min-w-0 wrap-break-word">{livro.titulo}</span>
                            <button
                            onClick={() => devolucao(livro.id)}
                            className=""
                            >Devolver</button>
                        </li>
                    ))}
                    </ul>
                }
        </section>
    )
}