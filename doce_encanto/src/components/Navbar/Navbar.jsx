import { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/img/logos/LogoHorizontal.png';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <img src={logo} alt="Doce Encanto" className="logo" />

      {/* Botão hambúrguer */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu de navegação */}
      <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <li><a href="#">Home</a></li>
        <li><a href="#">Quem Somos?</a></li>
        <li><a href="#">Cardápio</a></li>
        <li><a href="#">Eventos</a></li>
        <li><a href="#">Carrinho</a></li>
        <li><a href="#">Feedback</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
