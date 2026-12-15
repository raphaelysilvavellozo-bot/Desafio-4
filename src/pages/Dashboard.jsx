import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import Botao from '../components/Botao'
import './Dashboard.css'

function Dashboard() {
  const navegar = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [totais, setTotais] = useState({})
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregarDados() {
      const { data } = await supabase.auth.getUser()
      setUsuario(data.user?.email || '')

      // Conta os registros de cada indicador direto no Supabase
      const consultas = {
        contribuintes: supabase.from('contribuintes').select('*', { count: 'exact', head: true }),
        areas: supabase.from('areas').select('*', { count: 'exact', head: true }),
        emAtraso: supabase.from('contribuintes').select('*', { count: 'exact', head: true }).eq('situacao', 'Em atraso'),
        isentos: supabase.from('contribuintes').select('*', { count: 'exact', head: true }).eq('situacao', 'Isento'),
      }

      const resultados = {}
      for (const [chave, consulta] of Object.entries(consultas)) {
        const { count } = await consulta
        resultados[chave] = count ?? 0
      }

      setTotais(resultados)
      setCarregando(false)
    }

    carregarDados()
  }, [])

  function valor(chave) {
    return carregando ? '...' : totais[chave]
  }

  return (
    <PaginaLayout>
      <div className="dashboard">
        <h1>Dashboard</h1>
        <p className="dashboard-boas-vindas">
          Bem-vindo(a){usuario && `, ${usuario}`}! Resumo da arrecadação do IPTU.
        </p>

        <div className="indicadores">
          <CartaoIndicador
            titulo="Contribuintes"
            valor={valor('contribuintes')}
            descricao="Total cadastrado"
          />
          <CartaoIndicador
            titulo="Áreas de contribuição"
            valor={valor('areas')}
            descricao="Zonas do município"
          />
          <CartaoIndicador
            titulo="Em atraso"
            valor={valor('emAtraso')}
            descricao="Contribuintes com débitos"
          />
          <CartaoIndicador
            titulo="Isentos"
            valor={valor('isentos')}
            descricao="Imóveis com isenção"
          />
        </div>

        <div className="atalhos">
          <h2>Atalhos</h2>
          <div className="atalhos-botoes">
            <Botao onClick={() => navegar('/contribuintes')}>Ver contribuintes</Botao>
            <Botao variante="secundario" onClick={() => navegar('/areas')}>Ver áreas de contribuição</Botao>
          </div>
        </div>
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
