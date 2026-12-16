import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Help() {
  const navigate = useNavigate();

  return (
    <div className="page help-page">

      {/* HEADER */}
      <div className="page-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Customer Care</h3>
      </div>

      {/* CONTACT CARDS */}
      <div className="help-card">
        <h4>📞 Call Us</h4>
        <p>+91 9090 909 090</p>
        <p>+91 8080 808 080</p>
      </div>

      <div className="help-card">
        <h4>📧 Email Support</h4>
        <p>shopora@9090gmail.com</p>
      </div>

      <div className="help-card">
        <h4>🏢 Office Address</h4>
        <p>
          Shopora Pvt. Ltd.<br />
          2nd Floor, Infinity Tech Park,<br />
          Andheri East, Mumbai – 400069<br />
          Maharashtra, India
        </p>
      </div>

    </div>
  );
}
