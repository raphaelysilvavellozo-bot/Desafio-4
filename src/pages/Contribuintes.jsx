import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { formatarMoeda, formatarTexto } from '../utils/formatar'
import './Paginas.css'

function Contribuintes() {
  const [contribuintes, setContribuintes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [mensagem, setMensagem] = useState(null)

  // Busca os registros no Supabase sempre que a página é aberta.
  useEffect(() => {
    async function buscarContribuintes() {
      const { data, error } = await supabase
        .from('contribuintes')
        .select('*, areas(nome)')
        .order('nome')

      if (error) {
        setMensagem({ tipo: 'erro', texto: 'Erro ao consultar contribuintes: ' + error.message })
      } else {
        setContribuintes(data)
      }
      setCarregando(false)
    }

    buscarContribuintes()
  }, [])

  return (
    <PaginaLayout>
      <div className="pagina-topo">
        <div>
          <h1>Contribuintes</h1>
          <p>Proprietários de imóveis cadastrados para cobrança do IPTU.</p>
        </div>
      </div>

      <Mensagem tipo={mensagem?.tipo} texto={mensagem?.texto} aoFechar={() => setMensagem(null)} />

      <div className="tabela-container">
        <table className="tabela">
          <thead>
            <tr>
              <th>Inscrição imobiliária</th>
              <th>Nome</th>
              <th>CPF/CNPJ</th>
              <th>Endereço do imóvel</th>
              <th>Área</th>
              <th>IPTU anual</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            {carregando ? (
              <tr>
                <td colSpan="7" className="tabela-vazia">
                  Carregando contribuintes...
                </td>
              </tr>
            ) : contribuintes.length === 0 ? (
              <tr>
                <td colSpan="7" className="tabela-vazia">
                  Nenhum contribuinte cadastrado.
                </td>
              </tr>
            ) : (
              contribuintes.map((contribuinte) => (
                <tr key={contribuinte.id}>
                  <td>{formatarTexto(contribuinte.inscricao)}</td>
                  <td><strong>{formatarTexto(contribuinte.nome)}</strong></td>
                  <td>{formatarTexto(contribuinte.cpf_cnpj)}</td>
                  <td>{formatarTexto(contribuinte.endereco)}</td>
                  <td>{contribuinte.areas?.nome || '—'}</td>
                  <td>{formatarMoeda(contribuinte.valor_iptu)}</td>
                  <td><span className="etiqueta">{formatarTexto(contribuinte.situacao)}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </PaginaLayout>
  )
}

export default Contribuintes
