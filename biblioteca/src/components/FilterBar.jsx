import { eventBus } from "../lib/eventBus"

export default function FilterBar ({generos, generoBuscar ,setBuscaGenero }){

    return (
        <div className="flex-wrap items-center bg-gray-800 text-amber-50 mb-2.5 p-1.5 md:">
            {generos.map((genero) => (
                <button key={genero}
                aria-pressed={genero === generoBuscar}
                className={`px-3 py-1 wrap-break-word ${ generoBuscar === genero ? 'bg-gray-800' : 'hover:bg-gray-700 text-gray-500'}`}
                onClick={() => {setBuscaGenero(genero), eventBus.emitir('atividade', `buscou livros de ${genero}`)}}
                >
                    {genero}</button>
            ))}
        </div>
    )   
}