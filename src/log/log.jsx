import { useRef, useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./Auth";

export default function Log() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const buttonRef = useRef(null);
  const buttonlogoutRef = useRef(null);
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  function handleButtonClick(e) {
    e.preventDefault();

    if (password !== "" && email !== "" && name !== "") {
      localStorage.setItem("name", name);
      localStorage.setItem("email", email);
      localStorage.setItem("password", password);
      setUser({ name, email });
      navigate("/Store");
    } else {
      alert("Please fill in all fields.");
    }
    if (e.key === "Enter") {
      buttonlogoutRef.current.focus();
    }
  }
  function logout() {
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    setUser(null);
    navigate("/");
  }

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      emailRef.current.focus();
    }
  }
  function handleKeyDownpass(e) {
    if (e.key === "Enter") {
      passwordRef.current.focus();
    }
  }
  function handleSubmit(e) {
    if (e.key === "Enter") {
      buttonRef.current.focus();
    }
  }

  return (
    <div className="log-container">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="login"
        className="log-image"
      />
      <input
        type="text"
        placeholder="Name"
        className="log-input"
        ref={nameRef}
        onKeyDown={handleKeyDown}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        className="log-input"
        ref={emailRef}
        onKeyDown={handleKeyDownpass}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="log-input"
        ref={passwordRef}
        onKeyDown={handleSubmit}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="log-list">
        <div className="log-checkbox">
          <input type="checkbox" className="log-input-checkbox" id="remember" />
          <label htmlFor="remember" className="log-item">
            Remember me
          </label>
        </div>

        <p className="log-itemlist">forget password ?</p>
      </div>

      <button
        className="log-button"
        ref={buttonRef}
        onClick={handleButtonClick}
      >
        Login
      </button>
      <button className="log-button" ref={buttonlogoutRef} onClick={logout}>
        logout
      </button>
    </div>
  );
}
