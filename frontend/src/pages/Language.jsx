import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext"; // ✅ CONTEXT
import "../App.css";

export default function Language() {
  const navigate = useNavigate();

  const { language, setLanguage } = useLanguage(); // ✅ GLOBAL STATE

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "Hindi" },
    { code: "mr", label: "Marathi" },
    { code: "ta", label: "Tamil" },
    { code: "te", label: "Telugu" },
    { code: "kn", label: "Kannada" },
    { code: "ml", label: "Malayalam" },
    { code: "bn", label: "Bengali" }
  ];

  const saveLanguage = (code) => {
    setLanguage(code); // ✅ updates whole website
    localStorage.setItem("appLanguage", code); // ✅ persist
  };

  return (
    <div className="language-page">

      {/* HEADER (UNCHANGED LOOK) */}
      <div className="language-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Choose Language</h3>
      </div>

      {/* LANGUAGE LIST (UNCHANGED UI) */}
      <div className="language-list">
        {languages.map((lang) => (
          <div
            key={lang.code}
            className={`language-item ${
              language === lang.code ? "active" : ""
            }`}
            onClick={() => saveLanguage(lang.code)}
          >
            <span>{lang.label}</span>
            {language === lang.code && (
              <span className="check">✔</span>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
