"use client";

import { useEffect, useId, useRef, useState } from "react";
import {useForm} from "react-hook-form";
import {useMutation} from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import {DateInput} from "@/components/ui/date-input";
import {formatDate} from "@/lib/dates";
import { Button } from "@/components/ui/button";
import { Field, Form, Input, Label, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { Grid, Inline, Stack, Surface } from "@/components/ui/layout";
import { AppLink } from "@/components/ui/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Typography } from "@/components/ui/typography";
import { reservationStyles } from "@/lib/ui/home-styles";
import { isUpcomingChoice, validateReservation, type ReservationErrors, type ReservationField, type ReservationValues } from "@/lib/reservations/validation";

export type EventChoice = { id: string; label: string; date: string; time: string; startsAt?: string };
const initialValues: ReservationValues = { event:"",name:"",phone:"",email:"",date:"",time:"",guests:"2",notes:"" };
const order: ReservationField[] = ["event","name","phone","email","date","time","guests","notes"];

export function ReservationForm({ today, events = [], initialEventId, onSave, reviewDetails = [] }: { today: string; events?: EventChoice[]; initialEventId?: string; onSave?:(values:ReservationValues,key:string)=>Promise<void>; reviewDetails?: {label:string;value:string}[] }) {
  const t = useTranslations("Reservation");
  const prefix = useId();
  const [clock, setClock] = useState<Date | null>(null);
  const availableEvents = clock ? events.filter(event => isUpcomingChoice(event, clock)) : events;
  const [ready, setReady] = useState(false);
  const choice = events.find(event => event.id === initialEventId);
  const form=useForm<ReservationValues>({defaultValues:{...initialValues,...(choice?{event:choice.id,date:choice.date,time:choice.time}:initialEventId?{event:initialEventId}:{})}});
  const values=form.watch();
  const setValues=(update:(current:ReservationValues)=>ReservationValues)=>{const next=update(form.getValues());order.forEach(field=>form.setValue(field,next[field],{shouldDirty:true}));};
  const requestKey=useRef<string|null>(null);
  const [website,setWebsite]=useState("");
  const [received,setReceived]=useState(false);
  const mutation=useMutation({retry:false,gcTime:0,mutationFn:async(input:ReservationValues)=>{
    requestKey.current??=crypto.randomUUID();
    if(onSave){await onSave(input,requestKey.current);return;}
    const response=await fetch("/api/reservations",{signal:AbortSignal.timeout(20000),method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...input,idempotencyKey:requestKey.current,website})});
    const body=await response.json();
    if(!response.ok||body.received!==true)throw new Error(body.error||"submitUnavailable");
  },onSuccess:()=>{form.reset(initialValues);setReceived(true);requestKey.current=null;queueMicrotask(()=>mutation.reset());}});
  async function send(){const next=validate();setErrors(next);if(Object.keys(next).length){setReviewed(false);return;}try{await mutation.mutateAsync(form.getValues());}catch{/* Keep values and key for a safe retry. */}}
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [reviewed, setReviewed] = useState(false);
  const summary = useRef<HTMLElement | null>(null);
  const review = useRef<HTMLParagraphElement | null>(null);
  useEffect(() => { setReady(true); setClock(new Date()); const timer = window.setInterval(() => setClock(new Date()), 1000); return () => window.clearInterval(timer); }, []);
  const id = (field: ReservationField) => `${prefix}-${field}`;
  const validate = () => validateReservation(values, new Date(), events);
  function change(field: ReservationField, value: string) {
    form.setValue(field,value,{shouldDirty:true});
    if (errors[field]) setErrors(current => ({ ...current, [field]: undefined }));
  }
  function selectEvent(value: string) {
    const choice = availableEvents.find(event => event.id === value);
    setValues(current => ({ ...current,event:choice?.id ?? "",...(choice ? {date:choice.date,time:choice.time} : {}) }));
    setErrors(current => ({ ...current,event:undefined,date:undefined,time:undefined }));
  }
  function submit() {
    const next = validate();setErrors(next);
    if (Object.keys(next).length) requestAnimationFrame(() => summary.current?.focus());
    else { setReviewed(true);requestAnimationFrame(() => review.current?.focus()); }
  }
  const message = (field: ReservationField) => errors[field] ? <Typography id={`${id(field)}-error`} variant="small" tone="danger">{t(errors[field]!)}</Typography> : null;
  const invalid = order.filter(field => errors[field]);
  const summaryValue = (field: ReservationField) => field === "event" ? events.find(event => event.id === values.event)?.label ?? t("generalVisit") : field==="date"?formatDate(values.date)||t("notProvided"):values[field].trim() || t("notProvided");
  return <Surface id="reservation" tone="paper">
    <Stack gap="lg">
      {received ? <Stack role="status"><Inline className={reservationStyles.receiptHeading}><Icon name="success" aria-hidden="true" className={reservationStyles.receiptIcon} /><Typography variant="subheading">{t("receivedTitle")}</Typography></Inline><Typography>{t("receivedMessage")}</Typography></Stack> : reviewed ? <Stack gap="lg">
        <Typography ref={review} tabIndex={-1} variant="lead" className="sr-only outline-none">{t("reviewTitle")}</Typography>
        <Grid className="gap-3 sm:grid-cols-2">{order.filter(field => field !== "notes").map(field => <Stack key={field} gap="xs"><Typography variant="small" tone="muted">{t(field)}</Typography><Typography className="break-words">{summaryValue(field)}</Typography></Stack>)}{reviewDetails.map(({label,value})=><Stack key={label} gap="xs"><Typography variant="small" tone="muted">{label}</Typography><Typography>{value}</Typography></Stack>)}</Grid>
        {values.notes.trim() ? <Stack gap="xs"><Typography variant="small" tone="muted">{t("notes")}</Typography><Typography className="whitespace-pre-wrap break-words">{values.notes.trim()}</Typography></Stack> : null}
        {mutation.isError?<Typography role="alert" tone="danger">{onSave?mutation.error.message:t(["rateLimited","requestChanged","visitChanged","inputInvalid"].includes(mutation.error.message)?mutation.error.message:"submitUnavailable")}</Typography>:null}
        <Stack className="sm:flex-row sm:justify-between"><Button variant="outline" disabled={mutation.isPending} className="w-fit" onClick={() => {requestKey.current=null;mutation.reset();setReviewed(false);requestAnimationFrame(() => document.getElementById(id("event"))?.focus());}}>{t("edit")}</Button><Button disabled={mutation.isPending} className="ml-auto w-fit" onClick={()=>void send()}>{mutation.isPending?t("submitting"):onSave?"Lưu đặt bàn":t("submit")}</Button></Stack>
      </Stack> : <Form className="gap-3 [&_[data-source-field]]:gap-1.5" noValidate onSubmit={form.handleSubmit(submit)} aria-label={t("title")}>
        <Field className="hidden" aria-hidden="true"><Label htmlFor={`${prefix}-website`}>Website</Label><Input id={`${prefix}-website`} name="website" tabIndex={-1} autoComplete="off" value={website} onChange={event=>setWebsite(event.target.value)} /></Field>
        {invalid.length ? <Surface ref={summary} role="alert" tabIndex={-1} aria-labelledby={`${prefix}-error-title`} className="bg-red-50 p-4 text-red-900 outline-none focus-visible:outline-2"><Typography id={`${prefix}-error-title`} variant="caption">{t("errorTitle")}</Typography><Stack gap="xs" className="mt-2">{invalid.map(field => <AppLink key={field} href={`#${id(field)}`} className="text-sm underline" onClick={event => {event.preventDefault();document.getElementById(id(field))?.focus();}}>{t(errors[field]!)}</AppLink>)}</Stack></Surface> : null}
        <Field data-source-field="event"><Label htmlFor={id("event")} optionalLabel={t("optional")}>{t("event")}</Label><Select name="event" value={values.event || "general"} onValueChange={selectEvent}><SelectTrigger id={id("event")} aria-invalid={!!errors.event} aria-describedby={errors.event ? `${id("event")}-error` : undefined} className="min-w-0 [&>span]:truncate"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="general">{t("generalVisit")}</SelectItem>{availableEvents.map(event => <SelectItem key={event.id} value={event.id}>{event.label}</SelectItem>)}</SelectContent></Select>{message("event")}</Field>
        <Grid className="gap-3 sm:grid-cols-2">
          <Field data-source-field="name"><Label htmlFor={id("name")} required>{onSave?"Tên khách hàng":t("name")}</Label><Input id={id("name")} name="name" autoComplete="name" required maxLength={120} value={values.name} onChange={event => change("name",event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id("name")}-error` : undefined} />{message("name")}</Field>
          <Field data-source-field="phone"><Label htmlFor={id("phone")} required>{t("phone")}</Label><Input id={id("phone")} name="phone" type="tel" autoComplete="tel" required maxLength={30} value={values.phone} onChange={event => change("phone",event.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id("phone")}-error` : undefined} />{message("phone")}</Field>
        </Grid>

        <Grid className="grid-cols-[minmax(0,1fr)_100px] gap-3">
        <Field data-source-field="email"><Label htmlFor={id("email")} optionalLabel={t("optional")}>{t("email")}</Label><Input id={id("email")} name="email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={event => change("email",event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id("email")}-error` : undefined} />{message("email")}</Field>
        <Field data-source-field="guests"><Label htmlFor={id("guests")} required>{t("guests")}</Label><Input id={id("guests")} name="guests" type="number" inputMode="numeric" required min={1} step={1} value={values.guests} onChange={event => change("guests",event.target.value)} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? `${id("guests")}-error` : undefined} />{message("guests")}</Field>
        </Grid>
        <Grid className="grid-cols-2 gap-3">
          <Field data-source-field="date"><Label htmlFor={id("date")} required>{t("date")}</Label><DateInput openOnInputClick id={id("date")} name="date" required min={today} value={values.date} onValueChange={value => change("date",value)} aria-invalid={!!errors.date} aria-describedby={errors.date ? `${id("date")}-error` : undefined} className="block min-w-0" />{message("date")}</Field>
          <Field data-source-field="time"><Label htmlFor={id("time")} required>{t("time")}</Label><Input id={id("time")} name="time" type="time" required min="07:00" max="23:00" step={900} value={values.time} onChange={event => change("time",event.target.value)} aria-invalid={!!errors.time} aria-describedby={errors.time ? `${id("time")}-error` : `${prefix}-hours`} className="block min-w-0" />{message("time")}<Typography id={`${prefix}-hours`} variant="small" tone="muted">07:00–23:00</Typography></Field>
        </Grid>

        <Field data-source-field="notes"><Label htmlFor={id("notes")} optionalLabel={t("optional")}>{t("notes")}</Label><Textarea id={id("notes")} name="notes" rows={2} maxLength={1000} value={values.notes} onChange={event => change("notes",event.target.value)} aria-invalid={!!errors.notes} aria-describedby={errors.notes ? `${id("notes")}-error` : undefined} className="min-h-16" />{message("notes")}</Field>
        <Button type="submit" disabled={!ready} className="ml-auto w-fit">{t("review")}<Icon name="arrowRight" /></Button>
      </Form>}
    </Stack>
  </Surface>;
}
