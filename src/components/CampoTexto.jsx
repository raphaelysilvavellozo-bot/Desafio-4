import './CampoTexto.css'

// Campo de formulário reutilizável: input, textarea ou select
function CampoTexto({
  label,
  tipo = 'text',
  value,
  onChange,
  placeholder,
  erro,
  opcoes = [],
  obrigatorio = false,
  ...resto
}) {
  const id = 'campo-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  let campo
  if (tipo === 'textarea') {
    campo = (
      <textarea id={id} value={value} onChange={onChange} placeholder={placeholder} rows={4} {...resto} />
    )
  } else if (tipo === 'select') {
    campo = (
      <select id={id} value={value} onChange={onChange} {...resto}>
        <option value="">Selecione...</option>
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.texto}
          </option>
        ))}
      </select>
    )
  } else {
    campo = (
      <input id={id} type={tipo} value={value} onChange={onChange} placeholder={placeholder} {...resto} />
    )
  }

  return (
    <div className={'campo-texto' + (erro ? ' campo-com-erro' : '')}>
      <label htmlFor={id}>
        {label}
        {obrigatorio && <span className="campo-obrigatorio"> *</span>}
      </label>
      {campo}
      {erro && <span className="campo-erro">{erro}</span>}
    </div>
  )
}

export default CampoTexto
