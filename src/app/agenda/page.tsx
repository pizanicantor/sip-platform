"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Billing =
  | { type: "Particular" }
  | { type: "Convênio"; convenio: "Unimed" | "Bradesco" | "Sulamerica" | "AMIL" | "COPASS" };

type Slot = {
  start: string;
  end: string;
  patient: string;
  phone: string;
  billing: Billing;
  reason:
    | "Mioma"
    | "Pólipo"
    | "Endometriose"
    | "Estética"
    | "DIU/Implanon"
    | "Ginecologia geral"
    | "Infertilidade";
  status?: "confirmada" | "nao_confirmada" | "nao_compareceu";
};

const WEEKDAYS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

const SCHEDULE: Record<number, Slot[]> = {
  3: [
    {
      start: "09:00",
      end: "09:40",
      patient: "Ana Silva",
      phone: "(11) 99999-1111",
      billing: { type: "Particular" },
      reason: "Endometriose",
      status: "confirmada",
    },
    {
      start: "14:30",
      end: "15:10",
      patient: "Mariana Costa",
      phone: "(11) 98888-2222",
      billing: { type: "Convênio", convenio: "Unimed" },
      reason: "Mioma",
      status: "nao_confirmada",
    },
  ],
  7: [
    {
      start: "08:15",
      end: "08:55",
      patient: "Beatriz Lima",
      phone: "(11) 97777-3333",
      billing: { type: "Convênio", convenio: "Bradesco" },
      reason: "Ginecologia geral",
      status: "nao_confirmada",
    },
  ],
  12: [
    {
      start: "10:00",
      end: "10:30",
      patient: "Renata Alves",
      phone: "(11) 96666-4444",
      billing: { type: "Particular" },
      reason: "Estética",
      status: "nao_compareceu",
    },
    {
      start: "16:00",
      end: "16:50",
      patient: "Camila Ribeiro",
      phone: "(11) 95555-8888",
      billing: { type: "Convênio", convenio: "Sulamerica" },
      reason: "Pólipo",
      status: "confirmada",
    },
  ],
  18: [
    {
      start: "11:30",
      end: "12:10",
      patient: "Larissa Melo",
      phone: "(11) 94444-1212",
      billing: { type: "Convênio", convenio: "AMIL" },
      reason: "Infertilidade",
      status: "nao_confirmada",
    },
  ],
  22: [
    {
      start: "09:40",
      end: "10:20",
      patient: "Patrícia Nunes",
      phone: "(11) 93333-4545",
      billing: { type: "Convênio", convenio: "COPASS" },
      reason: "DIU/Implanon",
      status: "nao_confirmada",
    },
  ],
  26: [
    {
      start: "15:10",
      end: "15:50",
      patient: "Juliana Mendes",
      phone: "(11) 92222-6767",
      billing: { type: "Particular" },
      reason: "Ginecologia geral",
      status: "confirmada",
    },
  ],
  28: [
    {
      start: "08:20",
      end: "09:00",
      patient: "Isabela Guedes",
      phone: "(11) 91111-2323",
      billing: { type: "Convênio", convenio: "Unimed" },
      reason: "Mioma",
      status: "confirmada",
    },
    {
      start: "10:10",
      end: "10:50",
      patient: "Paula Ramos",
      phone: "(11) 94444-3434",
      billing: { type: "Particular" },
      reason: "Estética",
      status: "nao_confirmada",
    },
    {
      start: "14:40",
      end: "15:20",
      patient: "Viviane Lopes",
      phone: "(11) 98888-5656",
      billing: { type: "Convênio", convenio: "Bradesco" },
      reason: "Endometriose",
      status: "nao_compareceu",
    },
  ],
};

function monthKey(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(":").map((v) => parseInt(v, 10));
  const total = h * 60 + m + minutes;
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

function slotCardClass(slot: Slot) {
  if (slot.status === "confirmada") return "border-green-500/30 bg-green-500/10";
  if (slot.status === "nao_confirmada" || slot.status === "nao_compareceu") {
    return "border-red-500/30 bg-red-500/10";
  }
  return "border-slate-200 bg-white";
}

function BillingBadge({ billing }: { billing: Billing }) {
  if (billing.type === "Particular") {
    return (
      <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-extrabold text-slate-800">
        Particular
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-extrabold text-blue-900">
      Convênio • {billing.convenio}
    </span>
  );
}

function toSlug(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function toWhatsapp(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("55") ? digits : `55${digits}`;
  return `https://wa.me/${withCountry}`;
}

export default function AgendaPage() {
  const searchParams = useSearchParams();
  const initialView = searchParams.get("view");
  const today = new Date();
  const minSelectable = new Date(2025, 11, 1);
  const minSelectableDate = today > minSelectable ? today : minSelectable;
  const maxSelectableYear = 2028;
  const currentMonthKey = monthKey(today.getFullYear(), today.getMonth());
  const [view, setView] = React.useState<"hoje" | "semana" | "mes">(
    initialView === "hoje" || initialView === "semana" || initialView === "mes"
      ? initialView
      : "mes"
  );
  const [schedule, setSchedule] = React.useState<Record<string, Record<number, Slot[]>>>(() => ({
    [currentMonthKey]: SCHEDULE,
  }));
  const [expandedDay, setExpandedDay] = React.useState<number | null>(null);
  const [blockedDays, setBlockedDays] = React.useState<Set<number>>(new Set());
  const [localStatus, setLocalStatus] = React.useState<Record<string, Slot["status"]>>({});
  const [reschedule, setReschedule] = React.useState<{
    day: number;
    slot: Slot;
    monthKey: string;
    targetDate?: { year: number; month: number; day: number };
    targetTime?: { start: string; end: string };
  } | null>(null);
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthLabel = today.toLocaleString("pt-BR", { month: "long" });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = (firstDay + 6) % 7;

  const cells = Array.from({ length: startOffset + daysInMonth }, (_, i) => {
    const day = i - startOffset + 1;
    return day > 0 ? day : null;
  });

  React.useEffect(() => {
    if (initialView === "hoje" || initialView === "semana" || initialView === "mes") {
      setView(initialView);
    }
  }, [initialView]);

  function getSlotsForDate(d: Date) {
    const key = monthKey(d.getFullYear(), d.getMonth());
    return schedule[key]?.[d.getDate()] ?? [];
  }

  function clampTargetDate(d: Date) {
    if (d < minSelectableDate) return new Date(minSelectableDate);
    if (d.getFullYear() > maxSelectableYear) return new Date(maxSelectableYear, 11, 31);
    return d;
  }

  const weekStart = new Date(today);
  const weekShift = (weekStart.getDay() + 6) % 7;
  weekStart.setDate(weekStart.getDate() - weekShift);
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold text-slate-900">Agenda</div>
          <div className="text-sm text-slate-500">Calendário mensal com agenda de pacientes</div>
        </div>
        <div className="text-sm font-extrabold text-slate-600">
          {monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)} • {year}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "hoje", label: "Hoje" },
          { id: "semana", label: "Semana" },
          { id: "mes", label: "Mês" },
        ].map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id as "hoje" | "semana" | "mes")}
            className={[
              "px-4 py-2 rounded-xl border font-extrabold text-sm",
              view === v.id
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-900 border-slate-200 hover:bg-slate-50",
            ].join(" ")}
          >
            {v.label}
          </button>
        ))}
      </div>

      {view === "hoje" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-extrabold text-slate-900">
              Hoje • {today.getDate()} {monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)}
            </div>
            <button
              type="button"
              onClick={() => setExpandedDay(today.getDate())}
              className="text-[11px] font-extrabold text-slate-500 hover:text-slate-700"
            >
              Ver agenda
            </button>
          </div>

                <div className="mt-3 space-y-2">
            {getSlotsForDate(today).map((slot) => {
              const statusKey = `today-${slot.start}-${slot.patient}`;
              const status = localStatus[statusKey] ?? slot.status;
              return (
                <div
                  key={`today-${slot.start}-${slot.patient}`}
                  className={[
                    "rounded-xl border p-3 transition",
                    slotCardClass({ ...slot, status }),
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/pacientes/${toSlug(slot.patient)}`}
                      className="text-xs font-extrabold text-slate-900 hover:underline"
                    >
                      {slot.patient}
                    </Link>
                    <div className="text-[11px] font-extrabold text-slate-500">
                      {slot.start}–{slot.end}
                    </div>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="text-[11px] text-slate-600">{slot.phone}</div>
                    <a
                      href={toWhatsapp(slot.phone)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-extrabold text-green-700 hover:text-green-800"
                    >
                      WhatsApp
                    </a>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <BillingBadge billing={slot.billing} />
                    <span className="text-[11px] font-semibold text-slate-600">{slot.reason}</span>
                  </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLocalStatus((prev) => ({
                          ...prev,
                          [statusKey]: "confirmada",
                        }))
                      }
                      className={[
                        "rounded-full border px-2 py-1 text-[10px] font-extrabold",
                        status === "confirmada"
                          ? "border-green-600/40 bg-green-600/20 text-green-800"
                          : "border-green-600/30 bg-green-600/10 text-green-800 hover:bg-green-600/20",
                      ].join(" ")}
                    >
                      Confirmou presença
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLocalStatus((prev) => ({
                          ...prev,
                          [statusKey]: "nao_confirmada",
                        }))
                      }
                      className={[
                        "rounded-full border px-2 py-1 text-[10px] font-extrabold",
                        status === "nao_confirmada"
                          ? "border-red-600/40 bg-red-600/20 text-red-800"
                          : "border-red-600/30 bg-red-600/10 text-red-800 hover:bg-red-600/20",
                      ].join(" ")}
                    >
                      Não confirmou presença
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        (() => {
                          const desired = new Date(today.getFullYear(), today.getMonth(), today.getDate());
                          const clamped = clampTargetDate(desired);
                          setReschedule({
                            day: today.getDate(),
                            slot,
                            monthKey: currentMonthKey,
                            targetDate: {
                              year: clamped.getFullYear(),
                              month: clamped.getMonth(),
                              day: clamped.getDate(),
                            },
                          });
                        })()
                      }
                      className="rounded-full border border-slate-300 bg-white px-2 py-1 text-[10px] font-extrabold text-slate-700 hover:bg-slate-50"
                    >
                      Reagendar consulta
                    </button>
                  </div>
                </div>
              );
            })}

            {getSlotsForDate(today).length === 0 && (
              <div className="text-xs text-slate-400">Sem agendamentos</div>
            )}
          </div>
        </div>
      )}

      {view === "semana" && (
        <div className="grid gap-3 [grid-template-columns:repeat(7,minmax(0,1fr))]">
          {weekDates.map((d) => {
            const dayNum = d.getDate();
            const slots = getSlotsForDate(d);
            const isSameMonth = d.getMonth() === month && d.getFullYear() === year;
            const dayIndex = (d.getDay() + 6) % 7;
            const isWeekend = dayIndex === 5 || dayIndex === 6;
            const isBlocked = isSameMonth ? blockedDays.has(dayNum) : false;
            return (
              <div
                key={`week-${d.toDateString()}`}
                className={[
                  "min-h-[180px] border border-slate-200 rounded-2xl p-3",
                  isBlocked
                    ? "bg-orange-100"
                    : isWeekend
                    ? "bg-slate-50"
                    : "bg-white",
                ].join(" ")}
              >
                <div className="flex flex-col gap-1">
                  <div className="text-xs font-extrabold text-slate-700">
                    {WEEKDAYS[dayIndex]} {dayNum}
                  </div>
                  {isSameMonth && (
                    <button
                      type="button"
                      onClick={() => setExpandedDay(dayNum)}
                      className="text-[10px] font-extrabold text-slate-500 hover:text-slate-700 text-left"
                    >
                      Ver agenda
                    </button>
                  )}
                </div>

                <div className="mt-3 space-y-2">
                  {slots.slice(0, 3).map((slot) => (
                    <Link
                      key={`week-${dayNum}-${slot.start}-${slot.patient}`}
                      href={`/pacientes/${toSlug(slot.patient)}`}
                      className={[
                        "block rounded-xl border p-2 transition hover:border-slate-300",
                        slotCardClass(slot),
                      ].join(" ")}
                    >
                      <div className="text-[9px] font-extrabold text-slate-900 leading-tight">
                        {slot.patient}
                      </div>
                      <div className="text-[9px] font-extrabold text-slate-500">
                        {slot.start}–{slot.end}
                      </div>
                    </Link>
                  ))}
                  {slots.length === 0 && (
                    <div className="text-[10px] text-slate-400">Sem agendamentos</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === "mes" && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold text-slate-600">
            {WEEKDAYS.map((d) => (
              <div key={d} className="px-3 py-2">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 auto-rows-fr">
            {cells.map((day, idx) => {
            const slots = day ? schedule[currentMonthKey]?.[day] ?? [] : [];
              const isExpanded = day === expandedDay;
              const visibleSlots = slots.slice(0, 2);
              const isToday = day === today.getDate();
              const dayOfWeek = day ? (startOffset + day - 1) % 7 : null;
              const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
              const isBlocked = day ? blockedDays.has(day) : false;
              return (
                <div
                  key={`${day ?? "empty"}-${idx}`}
                  className={[
                    "min-h-[140px] border-b border-r border-slate-200 p-2",
                    isBlocked
                      ? "bg-orange-100"
                      : isWeekend
                      ? "bg-slate-50"
                      : "bg-white",
                  ].join(" ")}
                >
                  {day && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className={`text-xs font-extrabold ${
                            isToday ? "text-blue-700" : "text-slate-700"
                          }`}
                        >
                          {day}
                        </div>
                        <button
                          type="button"
                          onClick={() => setExpandedDay(day)}
                          className="text-[10px] font-extrabold text-slate-500 hover:text-slate-700"
                        >
                          Ver agenda
                        </button>
                      </div>
                      {isToday && (
                        <span className="text-[10px] font-extrabold text-blue-700">Hoje</span>
                      )}
                    </div>
                  )}

                  {day && (
                    <div className="mt-2 space-y-2">
                      {visibleSlots.map((slot) => (
                        <Link
                          key={`${day}-${slot.start}-${slot.patient}`}
                          href={`/pacientes/${toSlug(slot.patient)}`}
                          className={[
                            "block rounded-xl border p-2 shadow-sm transition hover:border-slate-300",
                            slotCardClass(slot),
                          ].join(" ")}
                        >
                          <div className="text-[9px] font-extrabold text-slate-900 leading-tight">
                            {slot.patient}
                          </div>
                          <div className="text-[9px] font-extrabold text-slate-500">
                            {slot.start}–{slot.end}
                          </div>
                        </Link>
                      ))}

                      {slots.length === 0 && (
                        <div className="text-[10px] text-slate-400">Sem agendamentos</div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {expandedDay !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setExpandedDay(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold text-slate-900">
                  {expandedDay} • {monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)} {year}
                </div>
                <div className="text-xs text-slate-500">Atendimentos do dia</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (expandedDay === null) return;
                    setBlockedDays((prev) => {
                      const next = new Set(prev);
                      if (next.has(expandedDay)) {
                        next.delete(expandedDay);
                      } else {
                        next.add(expandedDay);
                      }
                      return next;
                    });
                  }}
                  className="text-[11px] font-extrabold text-orange-700 hover:text-orange-800"
                >
                  {expandedDay !== null && blockedDays.has(expandedDay)
                    ? "Desbloquear agenda"
                    : "Bloquear agenda"}
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedDay(null)}
                  className="text-xs font-extrabold text-slate-500 hover:text-slate-700"
                >
                  Fechar
                </button>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              {(schedule[currentMonthKey]?.[expandedDay] ?? []).map((slot) => {
                const statusKey = `${expandedDay}-${slot.start}-${slot.patient}`;
                const status = localStatus[statusKey] ?? slot.status;
                return (
                <Link
                  key={`modal-${expandedDay}-${slot.start}-${slot.patient}`}
                  href={`/pacientes/${toSlug(slot.patient)}`}
                  className={[
                    "block rounded-xl border p-3 transition hover:border-slate-300",
                    slotCardClass({ ...slot, status }),
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-extrabold text-slate-900">{slot.patient}</div>
                    <div className="text-[11px] font-extrabold text-slate-500">
                      {slot.start}–{slot.end}
                    </div>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="text-[11px] text-slate-600">{slot.phone}</div>
                    <a
                      href={toWhatsapp(slot.phone)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-extrabold text-green-700 hover:text-green-800"
                    >
                      WhatsApp
                    </a>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <BillingBadge billing={slot.billing} />
                    <span className="text-[11px] font-semibold text-slate-600">{slot.reason}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setLocalStatus((prev) => ({
                          ...prev,
                          [statusKey]: "confirmada",
                        }));
                      }}
                      className={[
                        "rounded-full border px-2 py-1 text-[10px] font-extrabold",
                        status === "confirmada"
                          ? "border-green-600/40 bg-green-600/20 text-green-800"
                          : "border-green-600/30 bg-green-600/10 text-green-800 hover:bg-green-600/20",
                      ].join(" ")}
                    >
                      Confirmou presença
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setLocalStatus((prev) => ({
                          ...prev,
                          [statusKey]: "nao_confirmada",
                        }));
                      }}
                      className={[
                        "rounded-full border px-2 py-1 text-[10px] font-extrabold",
                        status === "nao_confirmada"
                          ? "border-red-600/40 bg-red-600/20 text-red-800"
                          : "border-red-600/30 bg-red-600/10 text-red-800 hover:bg-red-600/20",
                      ].join(" ")}
                    >
                      Não confirmou presença
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        const desired = new Date(year, month, expandedDay);
                        const clamped = clampTargetDate(desired);
                        setReschedule({
                          day: expandedDay,
                          slot,
                          monthKey: currentMonthKey,
                          targetDate: {
                            year: clamped.getFullYear(),
                            month: clamped.getMonth(),
                            day: clamped.getDate(),
                          },
                        });
                      }}
                      className="rounded-full border border-slate-300 bg-white px-2 py-1 text-[10px] font-extrabold text-slate-700 hover:bg-slate-50"
                    >
                      Reagendar consulta
                    </button>
                  </div>
                </Link>
              );
              })}

              {(schedule[currentMonthKey]?.[expandedDay] ?? []).length === 0 && (
                <div className="text-xs text-slate-400">Sem agendamentos</div>
              )}
            </div>
          </div>
        </div>
      )}

      {reschedule && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setReschedule(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold text-slate-900">Reagendar consulta</div>
                <div className="text-xs text-slate-500">{reschedule.slot.patient}</div>
              </div>
              <button
                type="button"
                onClick={() => setReschedule(null)}
                className="text-xs font-extrabold text-slate-500 hover:text-slate-700"
              >
                Fechar
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <div className="text-[11px] font-extrabold text-slate-500">Ano</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(() => {
                    const startYear = minSelectableDate.getFullYear();
                    const years = Array.from(
                      { length: maxSelectableYear - startYear + 1 },
                      (_, i) => startYear + i
                    );
                    return years.map((y) => {
                      const selected = reschedule.targetDate?.year === y;
                      return (
                        <button
                          key={`resched-year-${y}`}
                          type="button"
                          onClick={() =>
                            setReschedule((prev) => {
                              if (!prev) return prev;
                              const desired = new Date(
                                y,
                                prev.targetDate?.month ?? month,
                                prev.targetDate?.day ?? prev.day
                              );
                              const clamped = clampTargetDate(desired);
                              return {
                                ...prev,
                                targetDate: {
                                  year: clamped.getFullYear(),
                                  month: clamped.getMonth(),
                                  day: clamped.getDate(),
                                },
                                targetTime: undefined,
                              };
                            })
                          }
                          className={[
                            "rounded-xl border px-2 py-2 text-[11px] font-extrabold",
                            selected
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                          ].join(" ")}
                        >
                          {y}
                        </button>
                      );
                    });
                  })()}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-extrabold text-slate-500">Mês</div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(() => {
                    const selYear = reschedule.targetDate?.year ?? minSelectableDate.getFullYear();
                    const startMonth =
                      selYear === minSelectableDate.getFullYear() ? minSelectableDate.getMonth() : 0;
                    return Array.from({ length: 12 - startMonth }, (_, i) => startMonth + i).map((m) => {
                      const label = new Date(selYear, m, 1).toLocaleString("pt-BR", { month: "short" });
                      const selected = reschedule.targetDate?.month === m;
                      return (
                        <button
                          key={`resched-month-${m}`}
                          type="button"
                          onClick={() =>
                            setReschedule((prev) => {
                              if (!prev) return prev;
                              const desired = new Date(
                                prev.targetDate?.year ?? selYear,
                                m,
                                prev.targetDate?.day ?? prev.day
                              );
                              const clamped = clampTargetDate(desired);
                              return {
                                ...prev,
                                targetDate: {
                                  year: clamped.getFullYear(),
                                  month: clamped.getMonth(),
                                  day: clamped.getDate(),
                                },
                                targetTime: undefined,
                              };
                            })
                          }
                          className={[
                            "rounded-xl border px-2 py-2 text-[11px] font-extrabold uppercase",
                            selected
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                          ].join(" ")}
                        >
                          {label}
                        </button>
                      );
                    });
                  })()}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-extrabold text-slate-500">Dia</div>
                <div className="mt-2 grid grid-cols-7 gap-2">
                  {(() => {
                    const selYear = reschedule.targetDate?.year ?? minSelectableDate.getFullYear();
                    const selMonth = reschedule.targetDate?.month ?? minSelectableDate.getMonth();
                    const days = new Date(selYear, selMonth + 1, 0).getDate();
                    const minDay =
                      selYear === minSelectableDate.getFullYear() &&
                      selMonth === minSelectableDate.getMonth()
                        ? minSelectableDate.getDate()
                        : 1;
                    return Array.from({ length: days - minDay + 1 }, (_, i) => minDay + i).map(
                      (dayNum) => {
                        const selected = reschedule.targetDate?.day === dayNum;
                        return (
                          <button
                            key={`resched-day-${selYear}-${selMonth}-${dayNum}`}
                            type="button"
                            onClick={() =>
                              setReschedule((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      targetDate: {
                                        year: selYear,
                                        month: selMonth,
                                        day: dayNum,
                                      },
                                      targetTime: undefined,
                                    }
                                  : prev
                              )
                            }
                            className={[
                              "rounded-lg border px-2 py-1 text-[11px] font-extrabold",
                              selected
                                ? "border-slate-900 bg-slate-900 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                            ].join(" ")}
                          >
                            {dayNum}
                          </button>
                        );
                      }
                    );
                  })()}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-extrabold text-slate-500">Horário</div>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {Array.from({ length: 14 }, (_, i) => {
                    const startHour = 7 + i;
                    const start = `${String(startHour).padStart(2, "0")}:00`;
                    const end = addMinutes(start, 40);
                    return { start, end };
                  }).map((t) => {
                    const target = reschedule.targetDate;
                    const targetKey = target ? monthKey(target.year, target.month) : null;
                    const targetDay = target?.day;
                    const dayList =
                      targetKey && targetDay ? schedule[targetKey]?.[targetDay] ?? [] : [];
                    const isOccupied = dayList.some((s) => s.start === t.start);
                    const selected =
                      reschedule.targetTime?.start === t.start &&
                      reschedule.targetTime?.end === t.end;
                    return (
                      <button
                        key={`resched-time-${t.start}`}
                        type="button"
                        onClick={() => {
                          if (!reschedule.targetDate || isOccupied) return;
                          setReschedule((prev) =>
                            prev ? { ...prev, targetTime: { start: t.start, end: t.end } } : prev
                          );
                        }}
                        className={[
                          "rounded-xl border px-2 py-2 text-[11px] font-extrabold",
                          !reschedule.targetDate
                            ? "border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
                            : isOccupied
                            ? "border-red-200 bg-red-50 text-red-400 cursor-not-allowed"
                            : selected
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                        ].join(" ")}
                        disabled={!reschedule.targetDate || isOccupied}
                      >
                        {t.start}–{t.end}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="text-[11px] text-slate-500">
                  {reschedule.targetDate && reschedule.targetTime
                    ? `Selecionado: ${String(reschedule.targetDate.day).padStart(2, "0")}/${
                        String(reschedule.targetDate.month + 1).padStart(2, "0")
                      }/${reschedule.targetDate.year} • ${reschedule.targetTime.start}–${
                        reschedule.targetTime.end
                      }`
                    : "Selecione ano, mês, dia e horário disponíveis"}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReschedule(null)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-600 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!reschedule.targetDate || !reschedule.targetTime) return;
                      const targetDay = reschedule.targetDate.day;
                      const targetMonthKey = monthKey(
                        reschedule.targetDate.year,
                        reschedule.targetDate.month
                      );
                      const fromKey = reschedule.monthKey;
                      setSchedule((prev) => {
                        const fromMonth = prev[fromKey] ?? {};
                        const toMonth = prev[targetMonthKey] ?? {};
                        const fromList = fromMonth[reschedule.day] ?? [];
                        const toList = toMonth[targetDay] ?? [];
                        const nextSlot = {
                          ...reschedule.slot,
                          start: reschedule.targetTime.start,
                          end: reschedule.targetTime.end,
                        };
                        const keep = (s: Slot) =>
                          !(
                            s.patient === reschedule.slot.patient &&
                            s.start === reschedule.slot.start &&
                            s.end === reschedule.slot.end
                          );
                        return {
                          ...prev,
                          [fromKey]: {
                            ...fromMonth,
                            [reschedule.day]: fromList.filter(keep),
                          },
                          [targetMonthKey]: {
                            ...toMonth,
                            [targetDay]: [nextSlot, ...toList],
                          },
                        };
                      });
                      setReschedule(null);
                    }}
                    className={[
                      "rounded-xl px-3 py-2 text-xs font-extrabold",
                      reschedule.targetDate && reschedule.targetTime
                        ? "bg-slate-900 text-white hover:bg-slate-800"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed",
                    ].join(" ")}
                    disabled={!reschedule.targetDate || !reschedule.targetTime}
                  >
                    OK
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
