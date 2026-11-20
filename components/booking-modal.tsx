"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Check, Clock3, Scissors, X } from "lucide-react"
import { useEffect, useState, type FormEvent } from "react"
import { barbers, services } from "@/lib/barber-data"

type BookingModalProps = {
  open: boolean
  onClose: () => void
  initialService?: string
  initialBarber?: string
}

const timeSlots = ["09:00", "10:00", "11:30", "13:00", "14:30", "16:00", "17:30"]
const stepLabels = ["Corte e barba", "Barbeiro", "Data e hora", "Seus dados"]

function getAvailableDates() {
  const dates: { value: string; weekday: string; day: string; month: string }[] = []
  const date = new Date()
  date.setDate(date.getDate() + 1)

  while (dates.length < 5) {
    if (date.getDay() !== 0) {
      dates.push({
        value: date.toISOString().slice(0, 10),
        weekday: new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(date).replace(".", ""),
        day: new Intl.DateTimeFormat("pt-BR", { day: "2-digit" }).format(date),
        month: new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(date).replace(".", ""),
      })
    }
    date.setDate(date.getDate() + 1)
  }

  return dates
}

const availableDates = getAvailableDates()

export function BookingModal({ open, onClose, initialService, initialBarber }: BookingModalProps) {
  const [step, setStep] = useState(0)
  const [service, setService] = useState(initialService ?? "")
  const [addOns, setAddOns] = useState<string[]>([])
  const [barber, setBarber] = useState(initialBarber ?? "")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (!open) return
    const requestedService = services.find((item) => item.id === initialService)
    setStep(0)
    setService(requestedService?.isAddOn ? "" : requestedService?.id ?? "")
    setAddOns(requestedService?.isAddOn ? [requestedService.id] : [])
    setBarber(initialBarber ?? "")
    setDate("")
    setTime("")
    setName("")
    setPhone("")
    setConfirmed(false)
  }, [open, initialService, initialBarber])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  const selectedService = services.find((item) => item.id === service)
  const selectedAddOns = services.filter((item) => addOns.includes(item.id) && item.isAddOn)
  const selectedBarber = barbers.find((item) => item.id === barber)
  const totalPrice = (selectedService?.priceValue ?? 0) + selectedAddOns.reduce((total, item) => total + item.priceValue, 0)
  const canContinue = [Boolean(service), Boolean(barber), Boolean(date && time), true][step]

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setConfirmed(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            tabIndex={-1}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#171715] p-5 text-[#f6f3ed] shadow-2xl sm:rounded-3xl sm:p-8"
            initial={{ y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                  <span className="size-1.5 rounded-full bg-amber-400" /> Agendamento demonstrativo
                </p>
                <h2 id="booking-title" className="font-display text-3xl tracking-tight sm:text-4xl">
                  {confirmed ? "Horário reservado." : "Seu próximo corte."}
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  {confirmed
                    ? "Este é um protótipo: nenhum dado foi enviado ou armazenado."
                    : "Escolha como quer cuidar do seu estilo."}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                aria-label="Fechar agendamento"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {!confirmed && (
              <div className="mt-7 flex items-center gap-2" aria-label={`Etapa ${step + 1} de 4: ${stepLabels[step]}`}>
                {stepLabels.map((label, index) => (
                  <div key={label} className="flex min-w-0 flex-1 items-center gap-2">
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        index <= step ? "bg-amber-500 text-[#17120b]" : "bg-white/10 text-white/45"
                      }`}
                    >
                      {index < step ? <Check size={14} aria-hidden="true" /> : index + 1}
                    </span>
                    <span className={`hidden truncate text-xs sm:block ${index === step ? "text-white" : "text-white/35"}`}>
                      {label}
                    </span>
                    {index < stepLabels.length - 1 && <span className="h-px min-w-2 flex-1 bg-white/10" />}
                  </div>
                ))}
              </div>
            )}

            {confirmed ? (
              <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-6 text-center">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-amber-400 text-[#1b160e]">
                  <Check size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">Tudo certo, {name.split(" ")[0]}.</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-white/60">
                  {selectedService?.name} com {selectedBarber?.name}{selectedAddOns.length > 0 ? `, mais ${selectedAddOns.map((item) => item.name).join(", ")}` : ""} · {date && new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long" }).format(new Date(`${date}T12:00:00`))} às {time}. Total demonstrativo: {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(totalPrice)}.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-500 px-6 text-sm font-semibold text-[#1b160e] transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  Fechar demonstração
                </button>
              </div>
            ) : (
              <form className="mt-7" onSubmit={step === 3 ? submitDetails : (event) => event.preventDefault()}>
                {step === 0 && (
                  <div className="flex flex-col gap-6">
                    <fieldset>
                      <legend className="mb-3 text-sm font-medium text-white/75">Escolha o tipo de corte</legend>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {services.filter((item) => !item.isAddOn).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={service === item.id}
                            onClick={() => setService(item.id)}
                            className={`rounded-xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                              service === item.id ? "border-amber-400/70 bg-amber-400/10" : "border-white/10 bg-white/[0.025] hover:border-white/25"
                            }`}
                          >
                            <span className="flex items-start justify-between gap-3">
                              <span className="font-medium">{item.name}</span>
                              <span className="text-sm font-semibold text-amber-300">{item.price}</span>
                            </span>
                            <span className="mt-2 flex items-center gap-1.5 text-xs text-white/45">
                              <Clock3 size={13} aria-hidden="true" /> {item.duration}
                            </span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className="mb-3 text-sm font-medium text-white/75">Cuidados de barba <span className="font-normal text-white/40">(opcionais)</span></legend>
                      <div className="flex flex-col gap-2">
                        {services.filter((item) => item.isAddOn).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={addOns.includes(item.id)}
                            onClick={() => setAddOns((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])}
                            className={`flex min-h-14 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                              addOns.includes(item.id) ? "border-amber-400/70 bg-amber-400/10" : "border-white/10 bg-white/[0.025] hover:border-white/25"
                            }`}
                          >
                            <span>
                              <span className="block text-sm font-medium">{item.name}</span>
                              <span className="mt-1 block text-xs text-white/45">{item.description}</span>
                            </span>
                            <span className="shrink-0 text-sm font-semibold text-amber-300">+ {item.price}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                {step === 1 && (
                  <fieldset>
                    <legend className="mb-3 text-sm font-medium text-white/75">Com quem você quer cortar?</legend>
                    <div className="grid gap-2">
                      {barbers.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={barber === item.id}
                          onClick={() => setBarber(item.id)}
                          className={`flex items-center gap-3 rounded-xl border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                            barber === item.id ? "border-amber-400/70 bg-amber-400/10" : "border-white/10 bg-white/[0.025] hover:border-white/25"
                          }`}
                        >
                          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#292824] text-amber-300">
                            <Scissors size={17} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 font-medium">{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <div className="flex flex-col gap-6">
                    <fieldset>
                      <legend className="mb-3 text-sm font-medium text-white/75">Escolha o melhor dia</legend>
                      <div className="grid grid-cols-5 gap-2">
                        {availableDates.map((item) => (
                          <button
                            key={item.value}
                            type="button"
                            aria-pressed={date === item.value}
                            onClick={() => setDate(item.value)}
                            className={`flex min-h-20 flex-col items-center justify-center rounded-xl border px-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                              date === item.value ? "border-amber-400/70 bg-amber-400/10" : "border-white/10 bg-white/[0.025] hover:border-white/25"
                            }`}
                          >
                            <span className="text-[10px] uppercase tracking-wider text-white/45">{item.weekday}</span>
                            <span className="mt-1 text-xl font-semibold">{item.day}</span>
                            <span className="text-[10px] text-white/45">{item.month}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className="mb-3 text-sm font-medium text-white/75">E o horário?</legend>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={time === slot}
                            onClick={() => setTime(slot)}
                            className={`min-h-10 rounded-lg border px-2 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                              time === slot ? "border-amber-400/70 bg-amber-400/10 text-amber-200" : "border-white/10 bg-white/[0.025] text-white/65 hover:border-white/25"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                {step === 3 && (
                  <div className="flex flex-col gap-4">
                    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-sm text-white/65">
                      <p className="font-medium text-white">Corte: {selectedService?.name}</p>
                      {selectedAddOns.length > 0 && <p className="mt-1">Adicionais: {selectedAddOns.map((item) => item.name).join(", ")}</p>}
                      <p className="mt-1">{selectedBarber?.name} · {date && new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long" }).format(new Date(`${date}T12:00:00`))} às {time}</p>
                      <p className="mt-2 font-semibold text-amber-300">Total demonstrativo: {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(totalPrice)}</p>
                    </div>
                    <label className="flex flex-col gap-2 text-sm text-white/75">
                      Seu nome
                      <input
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Como podemos te chamar?"
                        className="min-h-12 rounded-xl border border-white/10 bg-[#10100f] px-4 text-base text-white outline-none placeholder:text-white/30 focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-sm text-white/75">
                      Celular com DDD
                      <input
                        autoComplete="tel"
                        type="tel"
                        inputMode="tel"
                        required
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="(11) 99999-9999"
                        className="min-h-12 rounded-xl border border-white/10 bg-[#10100f] px-4 text-base text-white outline-none placeholder:text-white/30 focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20"
                      />
                    </label>
                  </div>
                )}

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep((current) => current - 1)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-white/65 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                    >
                      <ArrowLeft size={16} aria-hidden="true" /> Voltar
                    </button>
                  ) : <span />}
                  {step < 3 ? (
                    <button
                      type="button"
                      disabled={!canContinue}
                      onClick={() => setStep((current) => current + 1)}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-500 px-5 text-sm font-semibold text-[#1b160e] transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                    >
                      Continuar <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-500 px-5 text-sm font-semibold text-[#1b160e] transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                    >
                      Confirmar horário <Check size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
