"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type HTMLInputAutoCompleteAttribute,
  type HTMLInputTypeAttribute,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import { buttonClass, TelegramLink } from "@/components/buttons";
import { useLanding } from "@/components/landing-context";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics";
import {
  CONTACT_METHOD_LABELS,
  CONTACT_METHODS,
  NAME_MAX_LENGTH,
  validateLeadFields,
  type ContactMethod,
  type LeadCtaLocation,
  type LeadFieldErrors,
  type LeadRequest,
  type LeadResponse,
} from "@/lib/lead";
import { getUtm } from "@/lib/utm";

type Status = "idle" | "submitting" | "success";
type SubmitError = "not_configured" | "failed";

/** Подпись, пример и тип поля «Контакт» для каждого способа связи. */
const CONTACT_FIELD: Record<
  ContactMethod,
  {
    label: string;
    placeholder: string;
    type: HTMLInputTypeAttribute;
    inputMode: "text" | "tel" | "email";
    autoComplete: HTMLInputAutoCompleteAttribute;
  }
> = {
  telegram: {
    label: "Ваш Telegram",
    placeholder: "@username или t.me/username",
    type: "text",
    inputMode: "text",
    autoComplete: "off",
  },
  phone: {
    label: "Ваш телефон",
    placeholder: "+7 900 000-00-00",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
  },
  email: {
    label: "Ваш email",
    placeholder: "name@example.ru",
    type: "email",
    inputMode: "email",
    autoComplete: "email",
  },
};

const EMPTY_CONTACTS: Record<ContactMethod, string> = {
  telegram: "",
  phone: "",
  email: "",
};

const INPUT_CLASS =
  "mt-1.5 block h-12 w-full rounded-xl border border-line-strong bg-white px-4 text-base " +
  "text-ink placeholder:text-placeholder transition-colors hover:border-ink-muted " +
  "aria-invalid:border-danger aria-invalid:bg-danger-soft";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-danger">
      {message}
    </p>
  );
}

export function LeadFormDialog({
  open,
  onClose,
  ctaLocation,
}: {
  open: boolean;
  onClose: () => void;
  ctaLocation: LeadCtaLocation;
}) {
  const { demoScenario, demoSwitched } = useLanding();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const pendingRef = useRef(false);
  const backdropPressRef = useRef(false);

  const titleId = useId();
  const nameId = useId();
  const nameErrorId = useId();
  const contactId = useId();
  const contactErrorId = useId();
  const consentId = useId();
  const consentErrorId = useId();
  const consentRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [method, setMethod] = useState<ContactMethod>("telegram");
  // Значение хранится отдельно для каждого способа: при переключении
  // туда-обратно уже введённый контакт не теряется.
  const [contacts, setContacts] = useState(EMPTY_CONTACTS);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<SubmitError | null>(null);

  const contactField = CONTACT_FIELD[method];
  const submitting = status === "submitting";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      // showModal() удерживает фокус внутри окна и закрывает его по Escape.
      dialog.showModal();
      nameRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function handleDialogClose() {
    if (status === "success") {
      // Заявка ушла — следующая откроется с чистой формой.
      setName("");
      setMethod("telegram");
      setContacts(EMPTY_CONTACTS);
      setConsent(false);
      setErrors({});
      setStatus("idle");
    }
    // Введённые данные остаются, а сообщение о сбое при новом открытии не нужно.
    setSubmitError(null);
    onClose();
  }

  // Модальный <dialog> закрывается по Escape сам; обработчик дублирует это
  // явно, чтобы поведение не зависело от того, где внутри окна стоит фокус.
  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.currentTarget.close();
    }
  }

  // Закрываем по клику на затемнение, но не когда нажатие началось внутри окна
  // (например, при выделении текста мышью).
  function handleMouseDown(event: MouseEvent<HTMLDialogElement>) {
    backdropPressRef.current = event.target === event.currentTarget;
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (backdropPressRef.current && event.target === event.currentTarget) {
      event.currentTarget.close();
    }
    backdropPressRef.current = false;
  }

  function focusFirstInvalid(fieldErrors: LeadFieldErrors) {
    if (fieldErrors.name) nameRef.current?.focus();
    else if (fieldErrors.contact) contactRef.current?.focus();
    else if (fieldErrors.consent) consentRef.current?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;

    const validation = validateLeadFields({
      name,
      contactMethod: method,
      contact: contacts[method],
      consent,
    });
    if (!validation.ok) {
      setErrors(validation.errors);
      focusFirstInvalid(validation.errors);
      return;
    }

    pendingRef.current = true;
    setErrors({});
    setSubmitError(null);
    setStatus("submitting");

    const payload: LeadRequest = {
      ...validation.values,
      consent: true,
      demoScenario,
      demoSwitched,
      ctaLocation,
      utm: getUtm(),
    };

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | LeadResponse
        | null;

      // Подтверждаем отправку только после явного ответа сервера.
      if (response.ok && result?.ok === true) {
        setStatus("success");
        track({
          name: "lead_submit_success",
          params: {
            cta_location: ctaLocation,
            demo_scenario: demoScenario,
            demo_switched: demoSwitched,
            contact_method: validation.values.contactMethod,
          },
        });
        return;
      }

      setStatus("idle");
      if (result && !result.ok && result.code === "validation" && result.errors) {
        setErrors(result.errors);
        focusFirstInvalid(result.errors);
      } else if (result && !result.ok && result.code === "not_configured") {
        setSubmitError("not_configured");
      } else {
        setSubmitError("failed");
      }
    } catch {
      setStatus("idle");
      setSubmitError("failed");
    } finally {
      pendingRef.current = false;
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleDialogClose}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      className="lead-dialog m-auto max-h-[calc(100dvh-1rem)] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/55 max-sm:mb-0 max-sm:max-w-none max-sm:rounded-b-none"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Закрыть форму"
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="size-5"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {status === "success" ? (
          <div className="py-4 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-7"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </div>
            <h2
              id={titleId}
              ref={successRef}
              tabIndex={-1}
              className="mt-5 text-2xl font-semibold tracking-tight outline-none"
            >
              Заявка отправлена
            </h2>
            <p className="mt-2 text-ink-muted">
              Свяжемся с вами выбранным способом.
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={buttonClass("outline", "md", "mt-7 w-full")}
            >
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <h2
              id={titleId}
              className="pr-10 text-2xl font-semibold tracking-tight"
            >
              Оставить заявку
            </h2>
            <p className="mt-2 text-ink-muted">
              Оставьте контакт — обсудим приложение для вашего бизнеса. Все
              поля обязательные.
            </p>

            <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor={nameId} className="text-sm font-medium">
                  Имя
                </label>
                <input
                  id={nameId}
                  ref={nameRef}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={NAME_MAX_LENGTH}
                  readOnly={submitting}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setErrors((current) => ({ ...current, name: undefined }));
                  }}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? nameErrorId : undefined}
                  className={INPUT_CLASS}
                />
                <FieldError id={nameErrorId} message={errors.name} />
              </div>

              <fieldset>
                <legend className="text-sm font-medium">
                  Удобный способ связи
                </legend>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {CONTACT_METHODS.map((option) => (
                    <label
                      key={option}
                      className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-line-strong text-sm font-medium transition-colors hover:border-ink-muted has-checked:border-brand has-checked:bg-brand-soft has-checked:text-brand-strong has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
                    >
                      <input
                        type="radio"
                        name="contactMethod"
                        value={option}
                        checked={method === option}
                        disabled={submitting}
                        required
                        onChange={() => {
                          setMethod(option);
                          setErrors((current) => ({
                            ...current,
                            contactMethod: undefined,
                            contact: undefined,
                          }));
                        }}
                        className="sr-only"
                      />
                      {CONTACT_METHOD_LABELS[option]}
                    </label>
                  ))}
                </div>
                {errors.contactMethod && (
                  <p className="mt-1.5 text-sm text-danger">
                    {errors.contactMethod}
                  </p>
                )}
              </fieldset>

              <div>
                <label htmlFor={contactId} className="text-sm font-medium">
                  {contactField.label}
                </label>
                <input
                  id={contactId}
                  ref={contactRef}
                  name="contact"
                  type={contactField.type}
                  inputMode={contactField.inputMode}
                  autoComplete={contactField.autoComplete}
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder={contactField.placeholder}
                  required
                  maxLength={254}
                  readOnly={submitting}
                  value={contacts[method]}
                  onChange={(event) => {
                    const value = event.target.value;
                    setContacts((current) => ({ ...current, [method]: value }));
                    setErrors((current) => ({ ...current, contact: undefined }));
                  }}
                  aria-invalid={errors.contact ? true : undefined}
                  aria-describedby={errors.contact ? contactErrorId : undefined}
                  className={INPUT_CLASS}
                />
                <FieldError id={contactErrorId} message={errors.contact} />
              </div>

              <div>
                <label
                  htmlFor={consentId}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                >
                  <input
                    id={consentId}
                    ref={consentRef}
                    name="consent"
                    type="checkbox"
                    checked={consent}
                    disabled={submitting}
                    required
                    onChange={(event) => {
                      setConsent(event.target.checked);
                      setErrors((current) => ({
                        ...current,
                        consent: undefined,
                      }));
                    }}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? consentErrorId : undefined}
                    className="mt-1 size-4 shrink-0 rounded border-line-strong text-brand"
                  />
                  <span>
                    Я соглашаюсь с{" "}
                    <a
                      href={siteConfig.privacyPolicyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-ink"
                    >
                      политикой обработки персональных данных
                    </a>
                    .
                  </span>
                </label>
                <FieldError id={consentErrorId} message={errors.consent} />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl bg-danger-soft px-4 py-3 text-sm text-ink"
                >
                  <p className="font-medium text-danger">
                    {submitError === "not_configured"
                      ? "Заявка не отправлена: приём заявок через форму пока не настроен."
                      : "Не удалось отправить заявку."}
                  </p>
                  <p className="mt-1">
                    Введённые данные сохранены — попробуйте отправить ещё раз
                    {submitError === "not_configured" ? " позже" : ""}
                    {siteConfig.telegramUrl ? (
                      <>
                        {" "}
                        или{" "}
                        <TelegramLink location="lead_form" variant="text">
                          напишите нам в Telegram
                        </TelegramLink>
                        .
                      </>
                    ) : (
                      "."
                    )}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={buttonClass(
                  "primary",
                  "md",
                  "w-full disabled:cursor-progress disabled:opacity-70",
                )}
              >
                {submitting ? "Отправляем…" : "Отправить заявку"}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
