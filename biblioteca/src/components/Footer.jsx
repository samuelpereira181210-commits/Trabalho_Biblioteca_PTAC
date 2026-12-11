import { useState } from "react"
import ActivityPanel from "./ActivityPanel"

export default function Footer (){
    const [painel, setPainel] = useState(false)

    return (
        <footer className="flex items-center justify-between gap-4 p-4 bg-red-950 text-amber-50 border-t-4 border-amber-400">
            <h1 className="text-2xl font-mono">Projeto Biblioteca</h1>
            <ActivityPanel></ActivityPanel>
        </footer>
    )
}