import "../App.css";

export default function Login() {
  return (
    <div className="auth">
      <h2>Login to Shopora</h2>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Login</button>
    </div>
  );
}
