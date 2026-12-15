import './Cabecalho.css'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-marca">
        <img src="/icone.svg" alt="" className="cabecalho-icone" />
        <div>
          <h1>Prefeitura - Gestão de IPTU</h1>
          <p>Cadastro de contribuintes do imposto territorial</p>
        </div>
      </div>
    </header>
  )
}

export default Cabecalho
