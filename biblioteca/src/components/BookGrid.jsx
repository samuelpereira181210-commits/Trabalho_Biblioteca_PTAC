import BookCard from "./BookCard";

export default function BookGrid ({livros, emprestimosFeitos, funcEmprestar}){
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8 p-4 bg-amber-50/70 border-amber-200">
            {
                livros.map((livro) => (
                    <BookCard
                    key={livro.id}
                    livro={livro}
                    emprestimosFeitos={emprestimosFeitos.includes(livro)}
                    funcEmprestar={funcEmprestar}
                    ></BookCard>
                ))
            }
        </section>
    )
}