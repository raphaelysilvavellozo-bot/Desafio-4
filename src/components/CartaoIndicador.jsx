import './CartaoIndicador.css'

function CartaoIndicador({ titulo, valor, descricao }) {
  return (
    <div className="cartao-indicador">
      <h3>{titulo}</h3>
      <p className="cartao-valor">{valor}</p>
      {descricao && <p className="cartao-descricao">{descricao}</p>}
    </div>
  )
}

export default CartaoIndicador
