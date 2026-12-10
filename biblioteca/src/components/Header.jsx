
export default function Header ({emprestimo}){
    return (
        <header className="flex item-center justify-between p-4 bg-red-800 border-b-4 border-gray-800 " >
            <div className="flex flex-col items-center">
                <h1 className="text-xl">BIBLIOTECA DIGITAL</h1>
                <span className="hidden text-sm sm:inline">Seja bem vindo!</span>
            </div>
            <div className="flex flex-col text-center">
                <span> Seus emprestimos: </span>
                <span>{emprestimo == 0 ? 'nenhum.' : emprestimo > 1 ? `${emprestimo} livros` : `${emprestimo} livro`}</span>
            </div>
        </header>
    )
}