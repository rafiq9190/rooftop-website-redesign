"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useForm, type FieldErrors, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactTimes, estimateSchema, insuranceOptions, MAX_PHOTO_BYTES, MAX_PHOTOS, PHOTO_TYPES,
  problemOptions, propertyTypes, stepFields, stepLabels, urgencyOptions, type EstimateInput,
} from "@/lib/estimate-schema";
import { CheckIcon, UploadIcon } from "@/components/ui/icons";

const DRAFT_KEY = "jconn-estimate-draft-v1";
type Draft = { step: number; values: Partial<EstimateInput> };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string } | { kind: "done"; reference: string; name: string };

export function EstimateWizard({ initialProblem, serviceAreaNames, phone, phoneHref }: {
  initialProblem?: string; serviceAreaNames: string[]; phone: string; phoneHref: string;
}) {
  const [step, setStep] = useState(0);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [restored, setRestored] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const form = useForm<EstimateInput>({
    resolver: zodResolver(estimateSchema),
    mode: "onTouched",
    shouldFocusError: true,
    defaultValues: { problem: problemOptions.some((p) => p.id === initialProblem) ? initialProblem : undefined, contactTime: "Any time", details: "", company: "" },
  });
  const { register, handleSubmit, trigger, watch, reset, getValues, setFocus, getFieldState, formState: { errors } } = form;

  // Restore draft once (client only)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw) as Draft;
        reset({ ...getValues(), ...d.values, ...(initialProblem ? { problem: initialProblem } : {}), consent: undefined as never });
        setStep(Math.min(Math.max(d.step ?? 0, 0), 5));
        setRestored(true);
      }
    } catch { /* storage unavailable: carry on without a draft */ }
  }, [getValues, initialProblem, reset]);

  // Save draft on every change (photos and consent are never stored)
  useEffect(() => {
    const sub = watch((values) => {
      try {
        const { consent: _c, company: _h, ...rest } = values as EstimateInput;
        void _c; void _h;
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, values: rest } satisfies Draft));
      } catch { /* ignore */ }
    });
    return () => sub.unsubscribe();
  }, [watch, step]);

  // Move focus to the step heading when the step changes (not on first load)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    headingRef.current?.focus();
  }, [step, status.kind]);

  const previews = useMemo(() => photos.map((f) => ({ name: f.name, url: URL.createObjectURL(f) })), [photos]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  const city = watch("city") ?? "";
  const inArea = city.trim().length > 1 && serviceAreaNames.some((n) => n.toLowerCase() === city.trim().toLowerCase());

  const next = async () => {
    const ok = await trigger(stepFields[step]);
    if (ok) { setStep((s) => Math.min(s + 1, 5)); return; }
    const firstInvalid = stepFields[step].find((f) => getFieldState(f).invalid);
    if (firstInvalid) setFocus(firstInvalid);
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const addPhotos = (list: FileList | null) => {
    if (!list) return;
    setPhotoError(null);
    const incoming = Array.from(list);
    const bad = incoming.find((f) => !PHOTO_TYPES.includes(f.type) || f.size > MAX_PHOTO_BYTES);
    if (bad) setPhotoError(`"${bad.name}" can't be added. Use JPG, PNG, WebP or HEIC files up to 10 MB.`);
    const good = incoming.filter((f) => PHOTO_TYPES.includes(f.type) && f.size <= MAX_PHOTO_BYTES);
    const merged = [...photos, ...good].slice(0, MAX_PHOTOS);
    if (photos.length + good.length > MAX_PHOTOS) setPhotoError(`You can add up to ${MAX_PHOTOS} photos.`);
    setPhotos(merged);
  };

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ kind: "sending" });
    try {
      const body = new FormData();
      body.set("payload", JSON.stringify(values));
      photos.forEach((p) => body.append("photos", p));
      const res = await fetch("/api/estimate", { method: "POST", body });
      const json = (await res.json().catch(() => ({}))) as { reference?: string; error?: string };
      if (!res.ok || !json.reference) throw new Error(json.error ?? "We couldn't send your request.");
      try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      setStatus({ kind: "done", reference: json.reference, name: values.name.split(" ")[0] });
    } catch (e) {
      setStatus({ kind: "error", message: e instanceof Error ? e.message : "Something went wrong." });
    }
  }, (errs) => {
    // A field from an earlier step is invalid: jump back to it
    const firstBad = stepFields.findIndex((fields) => fields.some((f) => errs[f]));
    if (firstBad >= 0 && firstBad !== step) setStep(firstBad);
  });

  const startOver = () => {
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
    reset({ contactTime: "Any time", details: "", company: "" });
    setPhotos([]); setStep(0); setStatus({ kind: "idle" }); setRestored(false);
  };

  if (status.kind === "done") {
    return (
      <div className="mx-auto flex max-w-[720px] flex-col gap-5 py-6">
        <span className="flex size-16 items-center justify-center rounded-full bg-chartreuse-400"><CheckIcon size={32} /></span>
        <h1 ref={headingRef} tabIndex={-1} className="text-[32px] font-extrabold leading-tight outline-none md:text-[40px]">Thanks, {status.name}. Your request is in.</h1>
        <p className="text-lg md:text-[19px]">Reference <strong>{status.reference}</strong>. During business hours ({"Mon–Fri 7:30–5"}) the office would call you to set up an inspection.</p>
        <div className="flex flex-col gap-2 rounded-[16px] border border-line bg-white px-6 py-5">
          <strong>What happens next</strong>
          <ol className="list-decimal pl-5">
            <li>A call to confirm details and book a visit</li>
            <li>On-site inspection and photos</li>
            <li>A written estimate, with no obligation</li>
          </ol>
        </div>
        <p role="note" className="rounded-xl bg-[#FBEDE4] px-4 py-3 text-[15px] font-semibold text-[#8A3A14]">
          Demonstration only: this request was stored by Rivora&apos;s isolated demo backend and was not sent to J-Conn. To reach J-Conn, call {phone}.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-navy">Back to home</Link>
          <button type="button" onClick={startOver} className="btn-outline">Start a new request</button>
        </div>
      </div>
    );
  }

  const pct = Math.round((step / 6) * 100);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)_300px] lg:gap-12">
      {/* Progress */}
      <aside aria-label="Progress" className="flex flex-col gap-2 lg:border-r lg:border-line lg:pr-8">
        <p className="font-display text-[13px] font-bold tracking-[0.08em] text-slate-600">STEP {step + 1} OF 6</p>
        <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Form progress">
          <div className="h-full rounded-full bg-navy-900 transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
        <ol className="hidden flex-col gap-1 lg:flex">
          {stepLabels.map((l, i) => {
            const done = i < step, cur = i === step;
            return (
              <li key={l} aria-current={cur ? "step" : undefined} className={`flex min-h-11 items-center gap-3 font-display text-base ${cur ? "font-extrabold" : "font-semibold"} ${cur || done ? "text-navy-900" : "text-slate-600"}`}>
                <span className={`flex size-[30px] shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${done ? "bg-chartreuse-400" : cur ? "bg-navy-900 text-white" : "border-2 border-stone bg-white"}`}>{done ? "✓" : i + 1}</span>
                {l}
              </li>
            );
          })}
        </ol>
        {restored && <p className="mt-3 text-sm text-slate-600">We restored your saved draft. <button type="button" onClick={startOver} className="underline">Start over</button></p>}
      </aside>

      {/* Step content */}
      <div className="flex min-w-0 flex-col gap-6">
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("company")} />

        {step === 0 && (
          <Step title="What kind of property is it?" headingRef={headingRef}>
            <Choices name="Property type" options={propertyTypes.map((p) => ({ value: p, label: p }))} reg={register("propertyType")} error={errors.propertyType?.message} cols="sm:grid-cols-2" big />
          </Step>
        )}

        {step === 1 && (
          <Step title="What's happening with your roof?" headingRef={headingRef}>
            <Choices name="Roofing problem" options={problemOptions.map((p) => ({ value: p.id, label: p.label }))} reg={register("problem")} error={errors.problem?.message} cols="grid-cols-2 xl:grid-cols-3" />
            <Choices name="How urgent is it?" options={urgencyOptions.map((u) => ({ value: u, label: u }))} reg={register("urgency")} error={errors.urgency?.message} cols="sm:grid-cols-3" showLegend />
          </Step>
        )}

        {step === 2 && (
          <Step title="Where is the property?" headingRef={headingRef}>
            <Field label="Street address" error={errors.street?.message}>
              {(p) => <input {...p} {...register("street")} autoComplete="street-address" className="field-input" />}
            </Field>
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
              <Field label="City" error={errors.city?.message}>
                {(p) => <input {...p} {...register("city")} autoComplete="address-level2" list="area-list" className="field-input" />}
              </Field>
              <Field label="ZIP code" error={errors.zip?.message}>
                {(p) => <input {...p} {...register("zip")} autoComplete="postal-code" inputMode="numeric" maxLength={5} className="field-input" />}
              </Field>
            </div>
            <datalist id="area-list">{serviceAreaNames.map((n) => <option key={n} value={n} />)}</datalist>
            <div aria-live="polite">
              {inArea && <p className="rounded-xl bg-success-tint px-4 py-3 font-bold text-success">✓ {city.trim()} is in J-Conn&apos;s service area.</p>}
              {!inArea && city.trim().length > 2 && <p className="rounded-xl bg-white px-4 py-3">We&apos;ll confirm coverage for {city.trim()} when we call.</p>}
            </div>
          </Step>
        )}

        {step === 3 && (
          <Step title="Tell us a bit more" headingRef={headingRef}>
            <Field label="What have you noticed?" hint="Optional. For example, where the stain is or when it started." error={errors.details?.message}>
              {(p) => <textarea {...p} {...register("details")} rows={4} className="field-input h-auto py-3" />}
            </Field>
            <div className="flex flex-col gap-2">
              <span className="field-label" id="photos-label">Photos of the damage <span className="font-normal text-slate-600">(optional)</span></span>
              <label className="flex cursor-pointer flex-col items-start justify-between gap-3 rounded-[14px] border-2 border-dashed border-slate-400 bg-white p-5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-navy-900 sm:flex-row sm:items-center">
                <span className="flex flex-col"><strong>Add up to {MAX_PHOTOS} photos</strong><span className="text-[15px] text-slate-600">JPG, PNG, WebP or HEIC · 10 MB each</span></span>
                <span className="btn-outline min-h-12 px-4 text-[15px]"><UploadIcon /> Choose photos</span>
                <input type="file" accept={PHOTO_TYPES.join(",")} multiple className="sr-only" aria-labelledby="photos-label" onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
              </label>
              {photoError && <p role="alert" className="text-[15px] font-semibold text-danger">{photoError}</p>}
              {previews.length > 0 && (
                <ul className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-6">
                  {previews.map((p, i) => (
                    <li key={p.url} className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                      <img src={p.url} alt={`Selected photo ${i + 1}: ${p.name}`} className="aspect-square w-full rounded-lg object-cover" />
                      <button type="button" onClick={() => setPhotos((ph) => ph.filter((_, j) => j !== i))} className="absolute -top-2 -right-2 flex size-8 items-center justify-center rounded-full bg-navy-900 text-white" aria-label={`Remove ${p.name}`}>×</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Choices name="Is this part of an insurance claim?" options={insuranceOptions.map((o) => ({ value: o, label: o }))} reg={register("insurance")} cols="grid-cols-3" showLegend pill />
          </Step>
        )}

        {step === 4 && (
          <Step title="How should we reach you?" headingRef={headingRef}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name?.message}>{(p) => <input {...p} {...register("name")} autoComplete="name" className="field-input" />}</Field>
              <Field label="Phone" error={errors.phone?.message}>{(p) => <input {...p} {...register("phone")} type="tel" autoComplete="tel" className="field-input" />}</Field>
              <Field label="Email" error={errors.email?.message}>{(p) => <input {...p} {...register("email")} type="email" autoComplete="email" className="field-input" />}</Field>
              <Field label="Best time to call" error={errors.contactTime?.message}>
                {(p) => <select {...p} {...register("contactTime")} className="field-input">{contactTimes.map((t) => <option key={t}>{t}</option>)}</select>}
              </Field>
            </div>
          </Step>
        )}

        {step === 5 && (
          <Step title="Review and send" headingRef={headingRef}>
            <Review values={getValues()} photos={photos.length} onEdit={setStep} />
            <label className="flex items-start gap-3 text-base text-slate-600">
              <input type="checkbox" {...register("consent")} className="mt-0.5 size-[22px] shrink-0 accent-navy-900" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-err" : undefined} />
              I agree to be contacted about this estimate request by phone or email.
            </label>
            {errors.consent && <p id="consent-err" className="-mt-3 text-[15px] font-semibold text-danger">{errors.consent.message}</p>}
            {status.kind === "error" && (
              <p role="alert" className="rounded-xl bg-danger-tint px-4 py-3 font-semibold text-danger">
                {status.message} Please try again, or call <a href={phoneHref} className="text-danger">{phone}</a>.
              </p>
            )}
          </Step>
        )}

        <ErrorSummary errors={errors} fields={stepFields[step]} />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {step > 0 && <button type="button" onClick={back} className="btn-outline min-h-[54px]">← Back</button>}
          {step < 5 && <button type="button" onClick={next} className="btn-primary min-h-[54px] px-7 text-[17px]">Continue →</button>}
          {step === 5 && (
            <button type="submit" disabled={status.kind === "sending"} aria-busy={status.kind === "sending"} className="btn-primary min-h-[54px] px-7 text-[17px] disabled:cursor-wait disabled:opacity-70">
              {status.kind === "sending" ? "Sending…" : "Send my estimate request"}
            </button>
          )}
          <span className="text-[15px] text-slate-600">Free · no obligation</span>
        </div>
      </div>

      {/* Reassurance */}
      <aside className="flex flex-col gap-4">
        <div className="on-dark flex flex-col gap-2.5 rounded-[18px] bg-navy-900 p-6 text-white">
          <span className="font-numeral text-[30px] font-bold leading-none text-chartreuse-400">Since 1979</span>
          <span className="text-base text-mist">Family-owned, with a real shop and showroom on Elm Forest Road.</span>
          <span className="text-[15px] text-mist">✓ Owens Corning Preferred<br />✓ BBB Accredited, A+</span>
        </div>
        <p className="rounded-[18px] border border-line p-5 text-[15px] text-slate-600">
          Your answers are saved on this device until you send them. Prefer to talk? Call <a href={phoneHref} className="font-bold text-navy-900">{phone}</a>.
        </p>
      </aside>
    </form>
  );
}

function Step({ title, headingRef, children }: { title: string; headingRef: React.RefObject<HTMLHeadingElement | null>; children: React.ReactNode }) {
  return (
    <>
      <h1 ref={headingRef} tabIndex={-1} className="text-[28px] font-extrabold leading-tight outline-none md:text-[36px]">{title}</h1>
      {children}
    </>
  );
}

function Field({ label, hint, error, children }: {
  label: string; hint?: string; error?: string;
  children: (p: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="field-label">{label}</label>
      {hint && <span id={`${id}-hint`} className="text-[15px] text-slate-600">{hint}</span>}
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {error && <span id={`${id}-err`} className="text-[15px] font-semibold text-danger">{error}</span>}
    </div>
  );
}

function Choices({ name, options, reg, error, cols, big, pill, showLegend }: {
  name: string; options: { value: string; label: string }[]; reg: UseFormRegisterReturn; error?: string;
  cols: string; big?: boolean; pill?: boolean; showLegend?: boolean;
}) {
  return (
    <fieldset className="flex flex-col gap-3" aria-invalid={!!error}>
      <legend className={showLegend ? "mb-3 font-display text-[17px] font-bold" : "sr-only"}>{name}</legend>
      <div className={`grid gap-3 ${cols}`}>
        {options.map((o) => (
          <label key={o.value}
            className={`flex cursor-pointer items-center border-2 border-stone bg-white px-4 font-display font-bold transition-colors duration-200 hover:border-navy-900 has-checked:border-navy-900 has-checked:bg-navy-900 has-checked:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy-900 ${big ? "min-h-[72px] text-lg" : "min-h-14 text-base"} ${pill ? "justify-center rounded-full" : "rounded-[12px]"}`}>
            <input type="radio" value={o.value} {...reg} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
      {error && <p className="text-[15px] font-semibold text-danger">{error}</p>}
    </fieldset>
  );
}

function ErrorSummary({ errors, fields }: { errors: FieldErrors<EstimateInput>; fields: (keyof EstimateInput)[] }) {
  const msgs = fields.map((f) => errors[f]?.message).filter(Boolean) as string[];
  if (msgs.length < 2) return null;
  return (
    <div role="alert" className="rounded-xl bg-danger-tint px-4 py-3 text-danger">
      <strong>Please fix {msgs.length} things before continuing:</strong>
      <ul className="list-disc pl-5">{msgs.map((m) => <li key={m}>{m}</li>)}</ul>
    </div>
  );
}

function Review({ values, photos, onEdit }: { values: Partial<EstimateInput>; photos: number; onEdit: (s: number) => void }) {
  const problem = problemOptions.find((p) => p.id === values.problem)?.label;
  const rows: [string, string | undefined, number][] = [
    ["Property", values.propertyType, 0],
    ["Problem", [problem, values.urgency].filter(Boolean).join(" · "), 1],
    ["Location", [values.street, values.city, values.zip && `TX ${values.zip}`].filter(Boolean).join(", "), 2],
    ["Details", [values.details || "None added", `${photos} photo${photos === 1 ? "" : "s"}`, values.insurance && `Insurance claim: ${values.insurance}`].filter(Boolean).join(" · "), 3],
    ["Contact", [values.name, values.phone, values.email, values.contactTime].filter(Boolean).join(" · "), 4],
  ];
  return (
    <dl className="rounded-[16px] border border-line bg-white px-6 py-2">
      {rows.map(([k, v, s]) => (
        <div key={k} className="flex flex-col gap-1 border-b border-sand py-3.5 last:border-0 sm:flex-row sm:justify-between sm:gap-6">
          <dt className="text-slate-600">{k}</dt>
          <dd className="flex items-start gap-4 font-bold sm:text-right">
            <span>{v || "—"}</span>
            <button type="button" onClick={() => onEdit(s)} className="shrink-0 text-[15px] font-semibold underline underline-offset-4" aria-label={`Edit ${k.toLowerCase()}`}>Edit</button>
          </dd>
        </div>
      ))}
    </dl>
  );
}
