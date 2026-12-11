import { useState } from "react";
import '../stylesheets/index.css';

const initial = { name: "", email: "", phone: "", level: "", password: "", confirm: "", terms: false };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (!/^[0-9]{10}$/.test(v.phone)) e.phone = "Enter a 10-digit phone number.";
  if (!v.level) e.level = "Choose your current level.";
  if (v.password.length < 8) e.password = "Use at least 8 characters.";
  else if (!/[0-9]/.test(v.password) || !/[A-Za-z]/.test(v.password)) e.password = "Use letters and numbers.";
  if (v.confirm !== v.password) e.confirm = "Passwords do not match.";
  if (!v.terms) e.terms = "Accept the terms to continue.";
  return e;
}

export default function RegistrationPage() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (ev) => {
    const { name, value, type, checked } = ev.target;
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // Replace with an API call when you have a backend.
      console.log("Registered:", { ...values, password: undefined, confirm: undefined });
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <section className="container page narrow">
        <h1>Account created</h1>
        <p className="lead">Welcome, {values.name.split(" ")[0]}. You can start your DevOps journey now.</p>
        <a href="/journey" className="btn">Open the journey</a>
      </section>
    );
  }

  const field = (name, label, type = "text", extra = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={values[name]} onChange={handleChange}
        aria-invalid={!!errors[name]} {...extra} />
      {errors[name] && <p className="error">{errors[name]}</p>}
    </div>
  );

  return (
    <section className="container page narrow">
      <h1>Create your account</h1>
      <p className="lead">Sign up to save your progress on the DevOps journey.</p>

      <form onSubmit={handleSubmit} noValidate>
        {field("name", "Full name", "text", { autoComplete: "name" })}
        {field("email", "Email", "email", { autoComplete: "email" })}
        {field("phone", "Phone number", "tel", { autoComplete: "tel", maxLength: 10 })}

        <div className="field">
          <label htmlFor="level">Current level</label>
          <select id="level" name="level" value={values.level} onChange={handleChange} aria-invalid={!!errors.level}>
            <option value="">Select one</option>
            <option>Complete beginner</option>
            <option>Know some Linux and Git</option>
            <option>Know containers or CI/CD</option>
            <option>Working in IT already</option>
          </select>
          {errors.level && <p className="error">{errors.level}</p>}
        </div>

        {field("password", "Password", "password", { autoComplete: "new-password" })}
        {field("confirm", "Confirm password", "password", { autoComplete: "new-password" })}

        <div className="field check">
          <label>
            <input type="checkbox" name="terms" checked={values.terms} onChange={handleChange} />
            I agree to the terms and privacy policy
          </label>
          {errors.terms && <p className="error">{errors.terms}</p>}
        </div>

        <button type="submit" className="btn">Create account</button>
      </form>
    </section>
  );
}