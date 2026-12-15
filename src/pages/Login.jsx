import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import Mensagem from '../components/Mensagem'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [entrando, setEntrando] = useState(false)
  const navegar = useNavigate()

  async function entrar(evento) {
    evento.preventDefault()
    setErro('')

    if (email.trim() === '' || senha === '') {
      setErro('Preencha o e-mail e a senha.')
      return
    }

    setEntrando(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    })
    setEntrando(false)

    if (error) {
      setErro('E-mail ou senha incorretos!')
      return
    }

    navegar('/dashboard')
  }

  return (
    <div className="pagina-login">
      <form className="formulario-login" onSubmit={entrar} noValidate>
        <img src="/icone.svg" alt="" className="login-icone" />
        <h1>Prefeitura - Gestão de IPTU</h1>
        <h2>Entrar no sistema</h2>

        <Mensagem tipo="erro" texto={erro} />

        <CampoTexto
          label="E-mail"
          tipo="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          placeholder="seu@email.com"
          autoComplete="email"
        />

        <CampoTexto
          label="Senha"
          tipo="password"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          placeholder="Digite sua senha"
          autoComplete="current-password"
        />

        <Botao type="submit" desabilitado={entrando}>
          {entrando ? 'Entrando...' : 'Entrar'}
        </Botao>

        <p className="login-dica">Usuário de teste criado no Supabase: teste@teste.com</p>
      </form>
    </div>
  )
}

export default Login
