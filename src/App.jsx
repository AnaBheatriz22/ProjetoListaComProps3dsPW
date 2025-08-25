import './App.css'
import Lista from './components/Lista'

function App() {
  return(
    <div className='App'>
      <h3>TOP FILMES COM PARTICIPAÇÃO DA ATRIZ ANNE HATHAWAY</h3>
      <img src='anne.jpeg' alt='Foto da atriz Anne Hathaway' width={600} height={320}/>
      <Lista/>
    </div>
  )
}

export default App
