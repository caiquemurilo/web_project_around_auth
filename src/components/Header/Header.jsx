import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";
export default function Header({ isLoggedIn, email, onSignOut }) {
  const location = useLocation();
  return (
    <header className="header page__section">
      <img
        alt="Around The U.S. logo"
        className="logo header__logo"
        src={logo}
      />

      {/* Área direita do header muda conforme autenticação e rota atual */}
      <nav className="header__nav">
        {isLoggedIn ? (
          <>
            <p className="header__email">{email}</p>
            <button
              className="header__button"
              type="button"
              onClick={onSignOut}
            >
              Sair
            </button>
          </>
        ) : location.pathname === "/signin" ? (
          <Link to="/signup" className="header__link">
            Inscrever-se
          </Link>
        ) : (
          <Link to="/signin" className="header__link">
            Entrar
          </Link>
        )}
      </nav>
    </header>
  );
}
