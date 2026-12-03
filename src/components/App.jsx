import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";

import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { api } from "../utils/api";
import CurrentUserContext from "../contexts/CurrentUserContext";
function App() {
  const [currentUser, setCurrentUser] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [popup, setPopup] = useState(null);
  const [cards, setCards] = useState([]);

  const [email, setEmail] = useState("user@example.com");

  // Controla visibilidade (isOpen) e tipo de feedback (isSuccess) do modal InfoTooltip
  const [infoTooltip, setInfoTooltip] = useState({
    isOpen: false,
    isSuccess: false,
  });

  useEffect(() => {
    api.getInitialCards().then((data) => {
      setCards(data);
    });
  }, []);

  useEffect(() => {
    (async () => {
      await api.getUserInfo().then((data) => {
        setCurrentUser(data);
      });
    })();
  }, []);

  async function handleAddPlaceSubmit(newCardData) {
    await api
      .createCard(newCardData)
      .then((newCard) => {
        // Atualiza o estado com uma cópia estendida, colocando o novo cartão no início
        setCards([newCard, ...cards]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  async function handleCardLike(card) {
    const isLiked = card.isLiked;
    await api
      .changeLikeCardStatus(card._id, !isLiked)
      .then((newCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? newCard : currentCard,
          ),
        );
      })
      .catch((error) => console.error(error));
  }

  async function handleCardDelete(card) {
    await api
      .deleteCard(card)
      .then(() => {
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id),
        );
      })
      .catch((error) => console.error(error));
  }

  const handleUpdateUser = (data) => {
    (async () => {
      await api
        .setUserInfo(data)
        .then((newData) => {
          setCurrentUser(newData);
          handleClosePopup();
        })
        .catch((error) => console.error(error));
    })();
  };

  function handleOpenPopup(popup) {
    setPopup(popup);
  }
  function handleClosePopup() {
    setPopup(null);
  }

  function handleCloseInfoTooltip() {
    setInfoTooltip((prev) => ({ ...prev, isOpen: false }));
  }

  function handleUpdateAvatar(data) {
    (async () => {
      await api
        .setUserAvatar(data)
        .then((newData) => {
          setCurrentUser(newData);
          handleClosePopup();
        })
        .catch((error) => console.error(error));
    })();
  }

  function handleRegister({ email, password }) {
    console.log("Registro enviado:", { email, password });
    setInfoTooltip({ isOpen: true, isSuccess: true });
  }

  function handleLogin({ email, password }) {
    console.log("Login enviado:", { email, password });
    setInfoTooltip({ isOpen: true, isSuccess: false });
  }

  function handleSignOut() {
    console.log("Logout acionado");
    setIsLoggedIn(false);
    setEmail("");
  }

  return (
    <CurrentUserContext.Provider
      value={{ currentUser, isLoggedIn, handleUpdateUser, handleUpdateAvatar }}
    >
      <div className="page__content">
        <Header
          isLoggedIn={isLoggedIn}
          email={email}
          onSignOut={handleSignOut}
        />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Main
                  popup={popup}
                  onOpenPopup={handleOpenPopup}
                  onClosePopup={handleClosePopup}
                  cards={cards}
                  onCardLike={handleCardLike}
                  onCardDelete={handleCardDelete}
                  onAddPlaceSubmit={handleAddPlaceSubmit}
                />
                <Footer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signin"
            element={
              <ProtectedRoute anonymousOnly>
                <Login onLogin={handleLogin} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <ProtectedRoute anonymousOnly>
                <Register onRegister={handleRegister} />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <Navigate to="/signin" replace />
              )
            }
          />
        </Routes>

        {/* Fica fora das <Routes> para poder abrir sobre qualquer página (ex: /signup e /signin) */}
        <InfoTooltip
          isOpen={infoTooltip.isOpen}
          isSuccess={infoTooltip.isSuccess}
          onClose={handleCloseInfoTooltip}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
