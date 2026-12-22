import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./contactar.css";

export default function Contactar() {
  const { t } = useTranslation("home");
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) {
      newErrors.nombre = "contactForm.errorRequired";
    }
    if (!formData.telefono.trim()) {
      newErrors.telefono = "contactForm.errorRequired";
    }
    if (!formData.email.trim()) {
      newErrors.email = "contactForm.errorRequired";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "contactForm.errorEmail";
    }
    if (!formData.mensaje.trim()) {
      newErrors.mensaje = "contactForm.errorRequired";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const subject = `${t("contactForm.subject")} - ${formData.nombre}`;
    const body = [
      `${t("contactForm.name")}: ${formData.nombre}`,
      `${t("contactForm.phone")}: ${formData.telefono}`,
      `${t("contactForm.email")}: ${formData.email}`,
      "",
      `${t("contactForm.message")}:`,
      formData.mensaje,
    ].join("\n");

    window.location.href = `mailto:autoescolaxarau@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contactar-page page">
      <div className="container">
        <div className="contactar-wrapper">
          <h1 className="contactar-title">{t("contactForm.title")}</h1>
          <p className="contactar-subtitle">{t("contactForm.subtitle")}</p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="nombre" className="form-label">
                {t("contactForm.name")} <span className="required">*</span>
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                className={`form-input ${errors.nombre ? "error" : ""}`}
                value={formData.nombre}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.nombre}
                aria-describedby={errors.nombre ? "nombre-error" : undefined}
              />
              {errors.nombre && (
                <span id="nombre-error" className="form-error">
                  {t(errors.nombre)}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="telefono" className="form-label">
                {t("contactForm.phone")} <span className="required">*</span>
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                className={`form-input ${errors.telefono ? "error" : ""}`}
                value={formData.telefono}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.telefono}
                aria-describedby={
                  errors.telefono ? "telefono-error" : undefined
                }
              />
              {errors.telefono && (
                <span id="telefono-error" className="form-error">
                  {t(errors.telefono)}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                {t("contactForm.email")} <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${errors.email ? "error" : ""}`}
                value={formData.email}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <span id="email-error" className="form-error">
                  {t(errors.email)}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="mensaje" className="form-label">
                {t("contactForm.message")} <span className="required">*</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                className={`form-textarea ${errors.mensaje ? "error" : ""}`}
                value={formData.mensaje}
                onChange={handleChange}
                rows="6"
                required
                aria-required="true"
                aria-invalid={!!errors.mensaje}
                aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
              />
              {errors.mensaje && (
                <span id="mensaje-error" className="form-error">
                  {t(errors.mensaje)}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              {t("contactForm.submit")}
            </button>

            {submitted && (
              <div className="form-success" role="status" aria-live="polite">
                {t("contactForm.success")}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
