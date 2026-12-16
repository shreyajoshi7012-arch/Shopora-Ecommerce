import "../App.css";

export default function Signup() {
  return (
    <div className="auth">
      <h2>Create Shopora Account</h2>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Signup</button>
    </div>
  );
}
