import './Botao.css'

// Botão reutilizável. variante: primario | secundario | perigo
function Botao({ children, type = 'button', onClick, variante = 'primario', desabilitado = false }) {
  return (
    <button
      type={type}
      className={`botao botao-${variante}`}
      onClick={onClick}
      disabled={desabilitado}
    >
      {children}
    </button>
  )
}

export default Botao
