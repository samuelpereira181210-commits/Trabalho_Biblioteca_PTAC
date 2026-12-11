import { useState } from "react"

export default function ReservationPanel (){
    const [email, setEmail] = useState('')
    const [checagem, setChecagem] = useState('')
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
    function enviar(event){
        event.preventDefault()

       if (email.trim() === '' || !regex.test(email)) {
            setChecagem('erro')
            return
       }else{
        setChecagem('valido')
        setEmail('')
        return
       }
    }

    function corrigido(event){
        setEmail(event.target.value)
        if (checagem !== ''){
            setChecagem('')
        }
    }

    return (
        <div className="flex flex-col justify-center items-center p-6 sm:p-8 gap-4 bg-red-900 border-t-4 border-amber-400">
            <h1 className="text-xl sm:text-3xl font-bold text-amber-300">Mande o seu email e concorra a vários livros e mangas do site!</h1>
            <form onSubmit={enviar} noValidate>
                <div className="flex gap-2">
                    <input 
                    type="email"
                    value={email}
                    onChange={corrigido}
                    placeholder="Digite seu Email aqui!"
                    className="rounded bg-gray-100 text-gray-500 p-2" 
                />
                <button className="p-2 bg-yellow-400 rounded cursor-pointer">
                    Enviar
                </button>
                </div>
                {checagem == 'erro' && ( <p className="text-sm text-red-600">Insira um email válido!</p>)}
                {checagem == 'valido' && ( <p className="text-sm text-green-600">Enviado com sucesso!</p>)}
            </form>
        </div>
    )
}