export function consultar(livro){
        return new Promise((resolve) => {
            setTimeout(() => {
               resolve(livro.disponivel)
            }, 1000)

        })
    }