import { eventBus } from "../lib/eventBus"

export default function FilterBar ({generos, generoBuscar ,setBuscaGenero }){

    return (
        <div className="flex-wrap items-center gap-2 bg-red-900 text-amber-50 mb-4 p-2.5 sm:px-4">
            {generos.map((genero) => (
                <button key={genero}
                aria-pressed={genero === generoBuscar}
                className={`px-3 py-1 wrap-break-word ${ generoBuscar === genero ? 'bg-amber-400' : 'hover:bg-red-700 text-red-400'}`}
                onClick={() => {setBuscaGenero(genero), eventBus.emitir('atividade', `buscou livros de ${genero}`)}}
                >
                    {genero}</button>
            ))}
        </div>
    )   
}