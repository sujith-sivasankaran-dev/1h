import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowRight, Check, AlertCircle } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const goals = ["Strength", "Fat loss", "Muscle", "Conditioning", "Competition"];

export default function JoinForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "Strength",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const onChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Tell us your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError("Enter a valid email.");
    if (form.phone.trim().length < 4) return setError("Enter a valid phone number.");

    setStatus("loading");
    try {
      await axios.post(`${API}/leads`, form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", goal: "Strength", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err?.response?.data?.detail || "Something broke. Try again.");
    }
  };

  return (
    <section id="join" className="bg-[#0a0a0a] relative" data-testid="join-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left — imagery + pitch */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative overflow-hidden min-h-[420px] lg:min-h-full"
        >
          <img
            src="https://images.pexels.com/photos/13106627/pexels-photo-13106627.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Lifting heavy"
            className="absolute inset-0 w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-black/80" />
          <div className="relative z-10 h-full p-8 md:p-16 flex flex-col justify-between">
            <div className="text-[11px] tracking-[0.35em] uppercase text-white/70">
              / 05 · Join us
            </div>
            <div>
              <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]">
                Your first <br />
                <span className="text-[#e50914]">rep</span> starts here.
              </h2>
              <p className="text-white/70 mt-6 max-w-md text-base md:text-lg">
                Drop your details. A coach will reach out within 24 hours to set up
                your free trial session.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right — form */}
        <div className="relative bg-[#0c0c0c] px-6 md:px-16 py-16 lg:py-24 flex items-center">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl mx-auto space-y-8"
            data-testid="join-form"
          >
            <div>
              <div className="text-[11px] tracking-[0.35em] uppercase text-[#e50914] mb-3">
                Free trial session
              </div>
              <h3 className="font-display text-4xl md:text-5xl uppercase text-white leading-tight">
                Claim your slot.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Name</span>
                <input
                  type="text"
                  className="under-input mt-2"
                  placeholder="First Last"
                  value={form.name}
                  onChange={onChange("name")}
                  data-testid="join-input-name"
                  required
                />
              </label>
              <label className="block">
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Email</span>
                <input
                  type="email"
                  className="under-input mt-2"
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={onChange("email")}
                  data-testid="join-input-email"
                  required
                />
              </label>
              <label className="block">
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Phone</span>
                <input
                  type="tel"
                  className="under-input mt-2"
                  placeholder="+1 555 000 0000"
                  value={form.phone}
                  onChange={onChange("phone")}
                  data-testid="join-input-phone"
                  required
                />
              </label>
              <label className="block">
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Primary goal</span>
                <select
                  className="under-input mt-2 appearance-none"
                  value={form.goal}
                  onChange={onChange("goal")}
                  data-testid="join-input-goal"
                >
                  {goals.map((g) => (
                    <option key={g} value={g} style={{ background: "#0c0c0c" }}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
                Anything we should know? (optional)
              </span>
              <textarea
                rows={3}
                className="under-input mt-2 resize-none"
                placeholder="Injuries, experience level, preferred times…"
                value={form.message}
                onChange={onChange("message")}
                data-testid="join-input-message"
              />
            </label>

            {error && (
              <div className="flex items-center gap-2 text-[#e50914] text-sm" data-testid="join-error">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={status === "loading"}
              className="group w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#e50914] hover:bg-[#c91414] disabled:opacity-60 text-white text-[12px] tracking-[0.3em] uppercase font-bold px-8 py-5 transition-colors"
              data-testid="join-form-submit-button"
            >
              {status === "loading" ? (
                <>Submitting…</>
              ) : status === "success" ? (
                <>
                  <Check size={16} /> We got you
                </>
              ) : (
                <>
                  Send it
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </motion.button>

            {status === "success" && (
              <div
                className="text-white/70 text-sm border-l-2 border-[#e50914] pl-4"
                data-testid="join-success"
              >
                Request received. A coach will be in touch within 24 hours to book your trial.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
