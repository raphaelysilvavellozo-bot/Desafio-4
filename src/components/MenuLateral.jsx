import { NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from './Botao'
import './MenuLateral.css'

function MenuLateral() {
  const navegar = useNavigate()

  async function sair() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      alert('Erro ao sair do sistema!')
      return
    }
    navegar('/')
  }
  return (
    <aside className="menu-lateral">
      <h2>Menu</h2>
      <ul>
          <li>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/areas">Áreas de contribuição</NavLink>
          </li>
          <li>
            <NavLink to="/contribuintes">Contribuintes</NavLink>
          </li>
      </ul>
      <Botao variante="secundario" onClick={sair}>
        Sair
      </Botao>
    </aside>
  )
}

export default MenuLateral
