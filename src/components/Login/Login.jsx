import { useState } from "react";
import { Link } from "react-router-dom";

function Login({ onLogin }) {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!e.currentTarget.checkValidity()) return;

    const email = data.email.trim();
    if (!email || !data.password.trim()) return;

    onLogin({ email, password: data.password });
  };

  return (
    <section className="auth page__auth">
      <h2 className="auth__title">Entrar</h2>
      <form className="auth__form" onSubmit={handleSubmit}>
        <input
          className="auth__input"
          type="email"
          name="email"
          placeholder="E-mail"
          value={data.email}
          onChange={handleChange}
          required
        />
        <input
          className="auth__input"
          type="password"
          name="password"
          placeholder="Senha"
          value={data.password}
          onChange={handleChange}
          required
        />
        <button className="auth__submit-button" type="submit">
          Entrar
        </button>
      </form>
      <p className="auth__redirect">
        Ainda não é membro?{" "}
        <Link to="/signup" className="auth__link">
          Inscreva-se aqui!
        </Link>
      </p>
    </section>
  );
}

export default Login;
