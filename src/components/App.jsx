import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";

import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { api } from "../utils/api";
import * as auth from "../utils/auth";
import { setToken, getToken, removeToken } from "../utils/token";
import CurrentUserContext from "../contexts/CurrentUserContext";

function App() {
  const [currentUser, setCurrentUser] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [popup, setPopup] = useState(null);
  const [cards, setCards] = useState([]);

  const [email, setEmail] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Controla visibilidade (isOpen) e tipo de feedback (isSuccess) do modal InfoTooltip
  const [infoTooltip, setInfoTooltip] = useState({
    isOpen: false,
    isSuccess: false,
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const jwt = getToken();
    if (!jwt) {
      setIsCheckingAuth(false);
      return;
    }

    auth
      .checkToken(jwt)
      .then((res) => {
        setIsLoggedIn(true);
        setEmail(res.data.email);
      })
      .catch((err) => {
        console.error(err);
        removeToken();
      })
      .finally(() => {
        setIsCheckingAuth(false);
      });
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;
    api
      .getInitialCards()
      .then((data) => {
        setCards(data);
      })
      .catch((error) => console.error(error));
  }, [isLoggedIn]);

  useEffect(() => {
    if (!isLoggedIn) return;
    (async () => {
      await api
        .getUserInfo()
        .then((data) => {
          setCurrentUser(data);
        })
        .catch((error) => console.error(error));
    })();
  }, [isLoggedIn]);

  function handleRegister({ email, password }) {
    auth
      .register(email, password)
      .then(() => {
        setInfoTooltip({ isOpen: true, isSuccess: true });
        navigate("/signin");
      })
      .catch((err) => {
        console.error(err);
        setInfoTooltip({ isOpen: true, isSuccess: false });
      });
  }

  function handleLogin({ email, password }) {
    if (!email || !password) {
      return;
    }
    auth
      .authorize(email, password)
      .then((userData) => {
        if (userData.token) {
          setToken(userData.token);
          setIsLoggedIn(true);
          setEmail(email);
          // Redireciona para a página anterior ou para a página inicial (para quando o projeto tiver mais páginas)
          const redirectPath = location.state?.from?.pathname || "/";
          navigate(redirectPath);
        }
      })
      .catch((err) => {
        console.error(err);
        setInfoTooltip({ isOpen: true, isSuccess: false });
      });
  }

  function handleSignOut() {
    removeToken();
    setIsLoggedIn(false);
    setEmail("");
    setCurrentUser({});
    setCards([]);
    navigate("/signin");
  }

  async function handleAddPlaceSubmit(newCardData) {
    await api
      .createCard(newCardData)
      .then((newCard) => {
        // Atualiza o estado com uma cópia estendida, colocando o novo cartão no início
        setCards((prevCards) => [newCard, ...prevCards]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  async function handleCardLike(card) {
    const isLiked = card.isLiked;
    await api
      .changeLikeCardStatus(card._id, !isLiked)
      .then((newCard) => {
        setCards((prevCards) =>
          prevCards.map((currentCard) =>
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
        setCards((prevCards) =>
          prevCards.filter((currentCard) => currentCard._id !== card._id),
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

  if (isCheckingAuth) {
    return <div className="page__content" />;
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
