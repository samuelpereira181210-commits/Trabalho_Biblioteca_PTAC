
export default function Header ({emprestimo}){
    return (
        <header className="flex item-center justify-between p-4 bg-red-800 text-amber-50 border-b-4 border-amber-400 " >
            <div className="flex flex-col items-start">
                <h1 className="text-lg text-amber-300 font-bold">BIBLIOTECA DIGITAL</h1>
                <span className="hidden text-sm text-red-100 sm:inline">Seja bem vindo!</span>
            </div>
            <div className="flex flex-col text-right text-sm sm:text-base">
                <span className="text-red-200"> Seus emprestimos: </span>
                <span className="font-bold text-amber-200">{emprestimo == 0 ? 'Nenhum' : emprestimo > 1 ? `${emprestimo} livros` : `${emprestimo} livro`}</span>
            </div>
        </header>
    )
}