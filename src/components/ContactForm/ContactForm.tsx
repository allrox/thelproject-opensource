"use client";

import { useState } from "react";
import { z } from "zod";
import SectionTitle from "../SectionTitle/SectionTitle";

const schema = z.object({
  name: z.string().min(1, "Please enter your name."),
  email: z.string().email("Please enter a valid e-mail address."),
  phone: z
    .string()
    .min(10, "Please check your phone number.")
    .regex(/^\(\d{2}\)\s\d{5}-\d{4}$/, "Your phone number.")
    .optional(),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  // 👉 Função de máscara automática
  function formatPhone(value: string) {
    return value
      .replace(/\D/g, "")
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .slice(0, 15);
  }

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const newValue = name === "phone" ? formatPhone(value) : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = schema.safeParse(formData);

    if (!result.success) {
      const formatted = result.error.format();
      setErrors({
        name: formatted.name?._errors[0],
        email: formatted.email?._errors[0],
        phone: formatted.phone?._errors[0],
      });
      return;
    }

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Erro ao enviar o formulário");

      console.log("Enviado com sucesso!");
      setFormData({ name: "", email: "", phone: "" });
      setErrors({});
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Falha ao enviar o formulário. Tente novamente.");
    }
  };

  return (
    <section id="contact" className="py-20 px-6">
      <form
        onSubmit={handleSubmit}
        className="x-8 py-16 md:px-16 md:py-24 bg-[var(--bg-neutral-400)] rounded-xl max-w-md mx-auto mt-10 !space-y-4"
      >
        <SectionTitle
          as="h3"
          className="!text-2xl !font-bold !text-[var(--primary)] !mb-2"
        >
          Grab your special discount and save up to 50%!
        </SectionTitle>
        <p>
          Enjoy this unique opportunity to change your body with the
          legend&apos;s methods.
        </p>

        {submitted ? (
          <p className="text-green-500">Message sent!</p>
        ) : (
          <>
            <div className="mb-4">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded   border border-gray-300"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded   border border-gray-300"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-4">
              <input
                type="tel"
                name="phone"
                placeholder="(21) 99999-9999"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded   border border-gray-300"
              />
              {errors.phone && (
                <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <button
              type="submit"
              className="bg-[var(--primary)] !text-[var(--background)] font-bold px-6 py-3 rounded w-full"
            >
              Submit
            </button>
          </>
        )}
      </form>
    </section>
  );
}
