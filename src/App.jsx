import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AreasContribuicao from './pages/AreasContribuicao'
import Contribuintes from './pages/Contribuintes'
import './App.css'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  // Verifica se existe um usuário logado e acompanha login/logout
  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p className="carregando-app">Carregando...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={sessao ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/login" element={sessao ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />
        <Route
          path="/areas"
          element={
            <RotaProtegida sessao={sessao}>
              <AreasContribuicao />
            </RotaProtegida>
          }
        />
        <Route
          path="/contribuintes"
          element={
            <RotaProtegida sessao={sessao}>
              <Contribuintes />
            </RotaProtegida>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
