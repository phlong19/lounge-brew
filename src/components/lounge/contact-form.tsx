"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field, Form, Input, Label, Textarea } from "@/components/ui/form";
import { Typography } from "@/components/ui/typography";
import { venue } from "@/data/trixie-content";

type FieldName = "name" | "phone" | "email" | "message";
type ErrorKey = "nameRequired" | "phoneInvalid" | "emailInvalid" | "messageRequired";
type Errors = Partial<Record<FieldName, ErrorKey>>;

export function ContactForm() {
  const t = useTranslations("Contact");
  const [errors, setErrors] = useState<Errors>({});

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const values = {
      name: String(fields.get("name")).trim(),
      phone: String(fields.get("phone")).trim(),
      email: String(fields.get("email")).trim(),
      message: String(fields.get("message")).trim(),
    };
    const nextErrors: Errors = {};
    if (!values.name) nextErrors.name = "nameRequired";
    if (values.phone && (!/^\+?[0-9().\s-]+$/.test(values.phone) || !/^\d{7,15}$/.test(values.phone.replace(/\D/g, "")))) {
      nextErrors.phone = "phoneInvalid";
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "emailInvalid";
    if (!values.message) nextErrors.message = "messageRequired";

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`#contact-${firstError}`)?.focus();
      return;
    }

    const body = [
      ...(["name", "phone", "email"] as const)
        .filter(field => values[field])
        .map(field => `${t(field)}: ${values[field]}`),
      "",
      values.message,
    ].join("\r\n");
    window.location.href = `mailto:${venue.contactEmail}?subject=${encodeURIComponent(t("formTitle"))}&body=${encodeURIComponent(body)}`;
  }

  function feedback(field: FieldName) {
    const error = errors[field];
    return error ? (
      <Typography id={`contact-${field}-error`} variant="small" tone="danger" role="alert">
        {t(error)}
      </Typography>
    ) : null;
  }

  function validationProps(field: FieldName) {
    return {
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
      onChange: () => {
        if (errors[field]) setErrors(current => ({ ...current, [field]: undefined }));
      },
    };
  }

  return (
    <Form onSubmit={submitContact} noValidate>
      <Field>
        <Label htmlFor="contact-name" required>{t("name")}</Label>
        <Input id="contact-name" name="name" autoComplete="name" required maxLength={100} {...validationProps("name")} />
        {feedback("name")}
      </Field>
      <Field>
        <Label htmlFor="contact-phone" optionalLabel={t("optional")}>{t("phone")}</Label>
        <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} {...validationProps("phone")} />
        {feedback("phone")}
      </Field>
      <Field>
        <Label htmlFor="contact-email" optionalLabel={t("optional")}>{t("email")}</Label>
        <Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} {...validationProps("email")} />
        {feedback("email")}
      </Field>
      <Field>
        <Label htmlFor="contact-message" required>{t("message")}</Label>
        <Textarea id="contact-message" name="message" required maxLength={1500} {...validationProps("message")} />
        {feedback("message")}
      </Field>
      <Button type="submit" className="self-start">{t("send")}</Button>
    </Form>
  );
}
