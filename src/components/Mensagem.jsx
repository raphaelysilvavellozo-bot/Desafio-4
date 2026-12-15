import './Mensagem.css'

// Mostra mensagens de sucesso, erro ou aviso para o usuário
function Mensagem({ tipo = 'sucesso', texto, aoFechar }) {
  if (!texto) return null

  return (
    <div className={`mensagem mensagem-${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      <span>{texto}</span>
      {aoFechar && (
        <button type="button" className="mensagem-fechar" onClick={aoFechar} aria-label="Fechar mensagem">
          ×
        </button>
      )}
    </div>
  )
}

export default Mensagem
