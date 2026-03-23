"use client";

import React from "react";

/* =======================
   TIPOS
======================= */

type Period = "dia" | "mes" | "ano";

type MonthKey =
  | "Jan"
  | "Fev"
  | "Mar"
  | "Abr"
  | "Mai"
  | "Jun"
  | "Jul"
  | "Ago"
  | "Set"
  | "Out"
  | "Nov"
  | "Dez";

type MonthData = {
  month: MonthKey;
  recebido: number;
  custoFixo: number;
  custoVariavel: number;
};

type ChargeStatus = "Pago" | "Pendente" | "Atrasado";

type ClinicCharge = {
  id: string;
  paciente: string;
  descricao: string;
  valor: number;
  vencimento: string;
  status: ChargeStatus;
};

type FixedCost = {
  id: string;
  label: string;
  valor: number;
};

/* =======================
   DADOS DEMO
======================= */

const MONTHS: MonthKey[] = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const MONTHLY: MonthData[] = [
  { month: "Jan", recebido: 145000, custoFixo: 72000, custoVariavel: 18000 },
  { month: "Fev", recebido: 182000, custoFixo: 72000, custoVariavel: 24000 },
  { month: "Mar", recebido: 160000, custoFixo: 72000, custoVariavel: 21000 },
  { month: "Abr", recebido: 200000, custoFixo: 72000, custoVariavel: 26000 },
  { month: "Mai", recebido: 220000, custoFixo: 72000, custoVariavel: 30000 },
  { month: "Jun", recebido: 210000, custoFixo: 72000, custoVariavel: 28000 },
  // ✅ completando Jan–Dez (demo)
  { month: "Jul", recebido: 205000, custoFixo: 72000, custoVariavel: 27000 },
  { month: "Ago", recebido: 215000, custoFixo: 72000, custoVariavel: 29000 },
  { month: "Set", recebido: 198000, custoFixo: 72000, custoVariavel: 26000 },
  { month: "Out", recebido: 232000, custoFixo: 72000, custoVariavel: 32000 },
  { month: "Nov", recebido: 240000, custoFixo: 72000, custoVariavel: 34000 },
  { month: "Dez", recebido: 225000, custoFixo: 72000, custoVariavel: 31000 },
];

const CHARGES: ClinicCharge[] = [
  {
    id: "c1",
    paciente: "Ana Silva",
    descricao: "Cirurgia endometriose",
    valor: 9800,
    vencimento: "2025-01-05",
    status: "Pago",
  },
  {
    id: "c2",
    paciente: "Mariana Costa",
    descricao: "Consulta + exames",
    valor: 4200,
    vencimento: "2025-01-10",
    status: "Pendente",
  },
  {
    id: "c3",
    paciente: "Camila Ribeiro",
    descricao: "Cirurgia laparoscópica",
    valor: 15200,
    vencimento: "2024-12-28",
    status: "Atrasado",
  },
];

const FIXED_COSTS: FixedCost[] = [
  { id: "f1", label: "Aluguel clínica", valor: 18000 },
  { id: "f2", label: "Folha de pagamento", valor: 42000 },
  { id: "f3", label: "Contabilidade", valor: 3800 },
  { id: "f4", label: "Softwares / sistemas", valor: 2200 },
  { id: "f5", label: "Marketing", valor: 9500 },
];

/* =======================
   UTIL
======================= */

function money(v: number) {
  return v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function numberPlain(v: number) {
  return v.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
}

/* =======================
   PÁGINA
======================= */

export default function FinanceiroClinicaPage() {
  const [period, setPeriod] = React.useState<Period>("mes");

  // ✅ ano selecionável e visível
  const currentYear = new Date().getFullYear();
  const [year, setYear] = React.useState<number>(currentYear);

  // ✅ garante que temos sempre Jan–Dez (se faltar algum, cria zero)
  const monthlyFull = React.useMemo(() => {
    const map = new Map<MonthKey, MonthData>();
    MONTHLY.forEach((m) => map.set(m.month, m));
    return MONTHS.map((m) => map.get(m) ?? { month: m, recebido: 0, custoFixo: 0, custoVariavel: 0 });
  }, []);

  const recebidoTotal = monthlyFull.reduce((a, b) => a + b.recebido, 0);
  const custosFixosTotal = monthlyFull.reduce((a, b) => a + b.custoFixo, 0);
  const custosVariaveisTotal = monthlyFull.reduce((a, b) => a + b.custoVariavel, 0);
  const custosTotais = custosFixosTotal + custosVariaveisTotal;
  const lucroOperacional = recebidoTotal - custosTotais;

  const atrasado = CHARGES.filter((c) => c.status === "Atrasado").reduce((a, b) => a + b.valor, 0);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold text-slate-900">Financeiro da Clínica</div>
          <div className="text-sm text-slate-500">Visão executiva • resultados • custos • cobranças</div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-sm font-extrabold text-slate-600">Ano:</div>
          <select
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value, 10))}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-slate-900"
          >
            {[currentYear - 2, currentYear - 1, currentYear, currentYear + 1].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPIs (usa sua grid padrão, mas se você já colocou sb-kpi-grid no CSS, pode trocar sem medo) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
        <Kpi title="Recebido" value={money(recebidoTotal)} />
        <Kpi title="Custos fixos" value={money(custosFixosTotal)} />
        <Kpi title="Custos variáveis" value={money(custosVariaveisTotal)} />
        <Kpi title="Em atraso" value={money(atrasado)} />
        <Kpi title="Lucro operacional" value={money(lucroOperacional)} highlight={lucroOperacional > 0} />
      </div>

      {/* PERÍODO */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "dia", label: "Dia" },
          { id: "mes", label: "Mês" },
          { id: "ano", label: "Ano" },
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setPeriod(p.id as Period)}
            className={[
              "px-4 py-2 rounded-xl border font-extrabold text-sm",
              period === p.id
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-900 border-slate-200 hover:bg-slate-50",
            ].join(" ")}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* GRÁFICO */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <div>
            <div className="font-extrabold text-slate-900">Recebido vs Custos ({period})</div>
            <div className="text-sm text-slate-500">Recebido • Custos fixos • Custos totais</div>
          </div>

          <div className="text-xs font-extrabold text-slate-500">
            Ano analisado: <span className="text-slate-900">{year}</span>
          </div>
        </div>

        <div className="mt-4">
          <LineChart data={monthlyFull} year={year} />
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* COBRANÇAS */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 font-extrabold">
            Cobranças pendentes / atrasadas
          </div>

          {CHARGES.map((c) => (
            <div key={c.id} className="p-4 flex justify-between gap-3 border-b border-slate-200">
              <div>
                <div className="font-extrabold text-slate-900">{c.paciente}</div>
                <div className="text-sm text-slate-500">{c.descricao}</div>
              </div>
              <div className="text-right">
                <div className="font-extrabold">{money(c.valor)}</div>
                <ChargeBadge status={c.status} />
              </div>
            </div>
          ))}
        </div>

        {/* CUSTOS FIXOS */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="font-extrabold text-slate-900">Custos fixos mensais</div>

          <div className="mt-3 space-y-2">
            {FIXED_COSTS.map((f) => (
              <div key={f.id} className="flex justify-between border-b border-slate-200 pb-2 text-sm">
                <span>{f.label}</span>
                <span className="font-extrabold">{money(f.valor)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =======================
   COMPONENTES
======================= */

function Kpi({
  title,
  value,
  highlight,
}: {
  title: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 min-w-0">
      <div className="text-xs font-bold text-slate-500">{title}</div>
      <div
        className={`text-[clamp(0.95rem,1.2vw,1.25rem)] font-extrabold mt-1 leading-tight break-words tabular-nums ${highlight ? "text-green-700" : "text-slate-900"}`}
      >
        {value}
      </div>
    </div>
  );
}

function ChargeBadge({ status }: { status: ChargeStatus }) {
  const cls =
    status === "Pago"
      ? "bg-green-500/10 text-green-800 border-green-500/30"
      : status === "Pendente"
      ? "bg-yellow-500/10 text-yellow-800 border-yellow-500/30"
      : "bg-red-500/10 text-red-800 border-red-500/30";

  return (
    <span className={`inline-block mt-1 px-2 py-1 rounded-full border text-xs font-extrabold ${cls}`}>
      {status}
    </span>
  );
}

/* =======================
   GRÁFICO DE LINHA (tooltip HTML sem cortar)
======================= */

type HoverInfo = {
  month: MonthKey;
  year: number;
  recebido: number;
  custoFixo: number;
  custoTotal: number;
  // posição em px dentro do container
  left: number;
  top: number;
};

function LineChart({ data, year }: { data: MonthData[]; year: number }) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const [hover, setHover] = React.useState<HoverInfo | null>(null);

  // dimensões do container para posicionar tooltip sem cortar
  const [size, setSize] = React.useState({ w: 0, h: 0 });

  React.useEffect(() => {
    if (!wrapRef.current) return;
    const el = wrapRef.current;

    const ro = new ResizeObserver(() => {
      const target = svgRef.current ?? el;
      const r = target.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    });

    ro.observe(el);
    const target = svgRef.current ?? el;
    const r0 = target.getBoundingClientRect();
    setSize({ w: r0.width, h: r0.height });

    return () => ro.disconnect();
  }, []);

  const maxValue = Math.max(...data.map((d) => Math.max(d.recebido, d.custoFixo + d.custoVariavel)));
  const ySteps = 4;

  // usa um “teto” arredondado pra deixar o gráfico limpo
  const stepValue = Math.ceil(maxValue / ySteps / 10000) * 10000;
  const yMax = stepValue * ySteps;

  // SVG “base” (responsivo via viewBox)
  const W = 760;
  const H = 260;
  const P = 56;

  const x = (i: number) => P + (i * (W - P * 2)) / Math.max(1, data.length - 1);
  const y = (v: number) => H - P - (v / yMax) * (H - P * 2);

  const path = (fn: (d: MonthData) => number) =>
    data.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(fn(d))}`).join(" ");

  // Converte coords do SVG (viewBox) -> px do container
  const toPx = (sx: number, sy: number) => {
    const scale = Math.min(size.w / W, size.h / H);
    const xOffset = (size.w - W * scale) / 2;
    const yOffset = (size.h - H * scale) / 2;
    const px = xOffset + sx * scale;
    const py = yOffset + sy * scale;
    return { px, py };
  };

  // posiciona tooltip e “clampa” dentro do container
  const setTooltip = (d: MonthData, sx: number, sy: number) => {
    const { px, py } = toPx(sx, sy);

    const tooltipW = 210;
    const tooltipH = 110;
    const pad = 10;

    let left = px + 12;
    let top = py - tooltipH - 12;

    // clamp para não cortar
    left = Math.max(pad, Math.min(left, Math.max(pad, size.w - tooltipW - pad)));
    top = Math.max(pad, Math.min(top, Math.max(pad, size.h - tooltipH - pad)));

    setHover({
      month: d.month,
      year,
      recebido: d.recebido,
      custoFixo: d.custoFixo,
      custoTotal: d.custoFixo + d.custoVariavel,
      left,
      top,
    });
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      {/* SVG */}
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="w-full h-[260px]">
        {/* GRID + EIXO Y */}
        {Array.from({ length: ySteps + 1 }).map((_, i) => {
          const value = stepValue * i;
          const yPos = y(value);

          return (
            <g key={i}>
              <line x1={P} y1={yPos} x2={W - P} y2={yPos} stroke="#e5e7eb" />
              <text
                x={P - 10}
                y={yPos + 4}
                textAnchor="end"
                fontSize="11"
                fill="#64748b"
                fontWeight="600"
              >
                <tspan fill="#94a3b8">R$ </tspan>
                <tspan>{numberPlain(value)}</tspan>
              </text>
            </g>
          );
        })}

        {/* EIXO X (Jan–Dez) */}
        {data.map((d, i) => (
          <text
            key={d.month}
            x={x(i)}
            y={H - 18}
            textAnchor="middle"
            fontSize="12"
            fill="#475569"
            fontWeight="700"
          >
            {d.month}
          </text>
        ))}

        {/* LINHAS */}
        <path d={path((d) => d.recebido)} stroke="#22c55e" strokeWidth="3" fill="none" />
        <path
          d={path((d) => d.custoFixo)}
          stroke="#ef4444"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          fill="none"
        />
        <path
          d={path((d) => d.custoFixo + d.custoVariavel)}
          stroke="#2563eb"
          strokeWidth="2.8"
          fill="none"
        />

        {/* PONTOS + HOVER (tooltip mostra mês/ano, sem dia) */}
        {data.map((d, i) => {
          const pts = [
            { v: d.recebido, color: "#22c55e" },
            { v: d.custoFixo, color: "#ef4444" },
            { v: d.custoFixo + d.custoVariavel, color: "#2563eb" },
          ];

          return pts.map((p, idx) => {
            const cx = x(i);
            const cy = y(p.v);

            return (
              <circle
                key={`${d.month}-${idx}`}
                cx={cx}
                cy={cy}
                r="5"
                fill={p.color}
                onMouseEnter={() => setTooltip(d, cx, cy)}
                onMouseMove={() => setTooltip(d, cx, cy)}
                onMouseLeave={() => setHover(null)}
                style={{ cursor: "pointer" }}
              />
            );
          });
        })}
      </svg>

      {/* TOOLTIP (HTML fora do SVG => não corta) */}
      {hover && (
        <div
          style={{
            position: "absolute",
            left: hover.left,
            top: hover.top,
            width: 210,
            height: 110,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: 12,
              padding: 10,
              boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
              fontSize: 12,
              height: "100%",
            }}
          >
            <div style={{ fontWeight: 900, marginBottom: 6, color: "#0f172a" }}>
              {hover.month}/{hover.year}
            </div>

            <div style={{ color: "#166534", fontWeight: 800, marginBottom: 4 }}>
              Recebido: {money(hover.recebido)}
            </div>
            <div style={{ color: "#991b1b", fontWeight: 800, marginBottom: 4 }}>
              Custos fixos: {money(hover.custoFixo)}
            </div>
            <div style={{ color: "#1e3a8a", fontWeight: 800 }}>
              Custos totais: {money(hover.custoTotal)}
            </div>
          </div>
        </div>
      )}

      {/* LEGENDA */}
      <div className="mt-3 flex flex-wrap gap-6 text-xs font-extrabold text-slate-700">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-sm" /> Recebido
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-sm" /> Custos fixos
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 bg-blue-600 rounded-sm" /> Custos totais
        </span>
      </div>
    </div>
  );
}
