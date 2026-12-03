import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";
import menuIcon from "../../images/menu-icon.svg";
import closeIcon from "../../images/close.svg";

export default function Header({ isLoggedIn, email, onSignOut }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleToggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function handleSignOutClick() {
    setIsMenuOpen(false);
    onSignOut();
  }

  return (
    <header className="header page__section">
      {/* Menu mobile: aparece acima da logo apenas quando aberto no mobile */}
      {isLoggedIn && isMenuOpen && (
        <div className="header__mobile-menu">
          <p className="header__email">{email}</p>
          <button
            className="header__button"
            type="button"
            onClick={handleSignOutClick}
          >
            Sair
          </button>
        </div>
      )}

      <div className="header__bar">
        <img
          alt="Around The U.S. logo"
          className="logo header__logo"
          src={logo}
        />

        {/* Desktop (ou rotas /signin e /signup no mobile) */}
        <nav
          className={`header__nav ${isLoggedIn ? "header__nav_type_logged" : ""}`}
        >
          {isLoggedIn ? (
            <>
              <p className="header__email">{email}</p>
              <button
                className="header__button"
                type="button"
                onClick={handleSignOutClick}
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

        {/* Botão hambúrguer / X: só aparece no mobile quando logado */}
        {isLoggedIn && (
          <button
            className="header__menu-button"
            type="button"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={handleToggleMenu}
          >
            <img
              className="header__menu-icon"
              src={isMenuOpen ? closeIcon : menuIcon}
              alt={isMenuOpen ? "Fechar" : "Menu"}
            />
          </button>
        )}
      </div>
    </header>
  );
}
