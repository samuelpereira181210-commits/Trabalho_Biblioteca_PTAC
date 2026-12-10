import { useState, useEffect } from "react";
import { eventBus } from "../lib/eventBus";

export default function ActivityPanel (){
    const [atividade, setAtividade] = useState([])

    useEffect(() => {
        const cancelamento = eventBus.subscribe('atividade', (mensagem) => {

            const objetoMensagem = {id: Date.now(), texto: mensagem}
            
            setAtividade((atividades) => [objetoMensagem, ...atividades].slice(0, 5))
        })

        return cancelamento

    }, [])

    return (
        <section className="flex flex-col items-center">
            <h1>Atividade recentes</h1>
            <div>
                {
                atividade.length === 0 ? 
                <span>Neunhuma atividade recente</span> :
                <ul>
                    {atividade.map((mensagem) =>
                        <li key={mensagem.id}>
                            {mensagem.texto}
                        </li>
                    )}
                </ul>
            }
            </div>
        </section>
    )
}