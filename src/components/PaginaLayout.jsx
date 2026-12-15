import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'

// Estrutura comum das páginas internas: cabeçalho + menu + conteúdo
function PaginaLayout({ children }) {
  return (
    <div className="pagina-layout">
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">{children}</main>
      </div>
    </div>
  )
}

export default PaginaLayout
