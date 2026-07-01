"use client";

import { useState } from "react";
import type { BookingFormValues } from "@/types/forms";

const initialValues: BookingFormValues = {
  name: "",
  whatsapp: "",
  rentalDate: "",
  destination: "",
  car: "Belum tahu",
  website: "",
};

const fields = [
  { name: "name", label: "Nama", type: "text", autoComplete: "name" },
  { name: "whatsapp", label: "Nomor WhatsApp", type: "tel", autoComplete: "tel" },
  { name: "rentalDate", label: "Tanggal sewa", type: "date", autoComplete: "off" },
  { name: "destination", label: "Tujuan perjalanan", type: "text", autoComplete: "off" },
] as const;

export function AvailabilityForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors(result.errors ?? {});
        throw new Error(result.message ?? "Form belum dapat dikirim.");
      }
      window.location.assign(result.whatsappUrl);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Form belum dapat dikirim.");
      return;
    }
    setStatus("idle");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-2.5">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="sr-only" htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required
              value={values[field.name]}
              onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
              placeholder={field.label}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              className="h-[64px] w-full min-w-0 border border-transparent bg-white px-5 text-[16px] outline-none placeholder:text-[var(--muted)] focus:border-[var(--text)] md:h-[52px] md:text-[14px]"
            />
            {errors[field.name] && <p id={`${field.name}-error`} className="mt-1 text-[12px] text-[var(--accent)]">{errors[field.name]}</p>}
          </div>
        ))}
        <div>
          <label className="sr-only" htmlFor="car">Pilih mobil</label>
          <select
            id="car"
            name="car"
            value={values.car}
            onChange={(event) => setValues((current) => ({ ...current, car: event.target.value }))}
            className="h-[64px] w-full min-w-0 appearance-none border border-transparent bg-white px-5 text-[16px] outline-none focus:border-[var(--text)] md:h-[52px] md:text-[14px]"
          >
            <option value="Avanza">Avanza</option>
            <option value="Innova">Innova</option>
            <option value="Hiace">Hiace</option>
            <option value="Alphard">Alphard</option>
            <option value="Belum tahu">Belum tahu, bantu rekomendasikan</option>
          </select>
        </div>
        <input
          type="text"
          name="website"
          value={values.website}
          onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-4 flex h-[60px] w-full items-center justify-between border border-[var(--text)] bg-white px-5 text-left text-[16px] text-[var(--text)] transition-colors hover:bg-[var(--text)] hover:text-white disabled:cursor-wait disabled:opacity-60 md:mt-2.5 md:h-[52px] md:bg-[var(--text)] md:text-[14px] md:text-white md:hover:bg-transparent md:hover:text-[var(--text)]"
      >
        <span>{status === "loading" ? "Mengirim…" : "Submit"}</span><span aria-hidden="true">→</span>
      </button>
      <p className="mt-4 text-[13px] leading-[1.45] text-[var(--muted)] md:text-[12px]">Detail perjalanan tidak langsung menjadi pesanan. Admin akan menghubungi kamu untuk konfirmasi.</p>
      {message && <p role="alert" className="mt-3 text-[12px] text-[var(--accent)]">{message}</p>}
    </form>
  );
}
