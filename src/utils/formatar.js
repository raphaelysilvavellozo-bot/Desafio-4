// Funções auxiliares para exibir valores na tela

export function formatarMoeda(valor) {
  if (valor === null || valor === undefined || valor === '') return '—'
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function formatarNumero(valor, casas = 0, sufixo = '') {
  if (valor === null || valor === undefined || valor === '') return '—'
  const texto = Number(valor).toLocaleString('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })
  return sufixo ? texto + ' ' + sufixo : texto
}

export function formatarData(valor) {
  if (!valor) return '—'
  const [ano, mes, dia] = String(valor).substring(0, 10).split('-')
  return `${dia}/${mes}/${ano}`
}

export function formatarTexto(valor) {
  if (valor === null || valor === undefined || String(valor).trim() === '') return '—'
  return valor
}
