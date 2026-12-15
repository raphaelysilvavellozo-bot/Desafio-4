import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { formatarMoeda, formatarNumero, formatarTexto } from '../utils/formatar'
import './Paginas.css'

function AreasContribuicao() {
  const [areas, setAreasContribuicao] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [mensagem, setMensagem] = useState(null)

  // Busca os registros no Supabase sempre que a página é aberta.
  useEffect(() => {
    async function buscarAreasContribuicao() {
      const { data, error } = await supabase
        .from('areas')
        .select('*')
        .order('nome')

      if (error) {
        setMensagem({ tipo: 'erro', texto: 'Erro ao consultar áreas de contribuição: ' + error.message })
      } else {
        setAreasContribuicao(data)
      }
      setCarregando(false)
    }

    buscarAreasContribuicao()
  }, [])

  return (
    <PaginaLayout>
      <div className="pagina-topo">
        <div>
          <h1>Áreas de contribuição</h1>
          <p>Zonas do município usadas no cálculo do IPTU.</p>
        </div>
      </div>

      <Mensagem tipo={mensagem?.tipo} texto={mensagem?.texto} aoFechar={() => setMensagem(null)} />

      <div className="tabela-container">
        <table className="tabela">
          <thead>
            <tr>
              <th>Área</th>
              <th>Tipo</th>
              <th>Valor venal do m²</th>
              <th>Alíquota (%)</th>
              <th>Descrição</th>
            </tr>
          </thead>
          <tbody>
            {carregando ? (
              <tr>
                <td colSpan="5" className="tabela-vazia">
                  Carregando áreas de contribuição...
                </td>
              </tr>
            ) : areas.length === 0 ? (
              <tr>
                <td colSpan="5" className="tabela-vazia">
                  Nenhuma área de contribuição cadastrada.
                </td>
              </tr>
            ) : (
              areas.map((area) => (
                <tr key={area.id}>
                  <td><strong>{formatarTexto(area.nome)}</strong></td>
                  <td><span className="etiqueta">{formatarTexto(area.tipo)}</span></td>
                  <td>{formatarMoeda(area.valor_m2)}</td>
                  <td>{formatarNumero(area.aliquota, 2, '%')}</td>
                  <td>{formatarTexto(area.descricao)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </PaginaLayout>
  )
}

export default AreasContribuicao
