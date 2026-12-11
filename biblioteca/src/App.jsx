import { useState } from 'react'
import './index.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationPanel from './components/ReservationForm'
import Footer from './components/Footer'
import { generos, livros } from './data/livros'

function App() {
  const [emprestimos, setEmprestimos] = useState([])
  const [buscaGenero, setBuscaGenero] = useState('todos')
  const livroBuscar = buscaGenero == 'todos' ? livros : livros.filter((L) => L.genero == buscaGenero)

  function emprestar(livro){
    if (emprestimos.includes(livro)){
      return console.log("esse livro já foi emprestado!")
    }else{
      setEmprestimos([...emprestimos, livro])
    }
  }

  function devolucao(idLivro){
    setEmprestimos((livro) => livro.filter((L) => idLivro !== L.id))
  }

  return (
    <>
     <Header emprestimo={emprestimos.length}></Header>
     <main className='bg-gray-300'>
      <FilterBar generos={generos} generoBuscar={buscaGenero} setBuscaGenero={setBuscaGenero}></FilterBar>
      <div className='grid grid-cols-1 md:grid-cols-[250px_1fr] items-start'>
        <LoanPanel emprestimosFeitos={emprestimos} devolucao={devolucao}></LoanPanel>
        <BookGrid livros={livroBuscar} emprestimosFeitos={emprestimos} funcEmprestar={emprestar}></BookGrid>
      </div>
      <ReservationPanel></ReservationPanel>
      <Footer></Footer>
     </main>
    </>
  )
}

export default App