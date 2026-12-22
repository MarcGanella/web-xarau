import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "./legal.css";

export default function LegalNotice() {
  const { t } = useTranslation("common");

  return (
    <div className="container legal-page">
      <h1>{t("footer.legal")}</h1>
      <p>{t("legal.pending")}</p>
      <Link to="/" className="legal-page__back">
        {t("legal.backHome")}
      </Link>
    </div>
  );
}
