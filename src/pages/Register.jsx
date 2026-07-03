import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleRegister = async () => {
    setName("");
    setEmail("");
    setPassword("");
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registered successfully!");
      navigate("/login");
    } catch (err) {
      alert("Registration failed!");
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create Account 🎉</h2>
        <p className="auth-subtitle">Join ShopEase today!</p>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input className="form-input" type="text" placeholder="Murali"
            value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="murali@gmail.com"
            value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••"
            value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="btn-primary" style={{ width: "100%", padding: "12px", marginTop: "8px" }}
          onClick={handleRegister}>
          Register
        </button>
        <div className="auth-footer">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </div>
      </div>
    </div>
  );
}

export default Register;