"use client";

import React from "react";

const TABS = ["Resumo", "Prontuário", "Formulários", "Documentos", "Financeiro"] as const;
type Tab = (typeof TABS)[number];

type Priority = "CRÍTICO" | "ATENÇÃO" | "OK";
type BillingType = "Particular" | "Convênio";
type Status = "Triagem" | "Em acompanhamento" | "Pré-op" | "Cirurgia marcada" | "Pós-op";

type Patient = {
  id: string;
  nome: string;
  telefone?: string;
  email?: string;
  status: Status;
  prioridade: Priority;
  cobranca: BillingType;
  convenio?: string;
};

const MOCK_PATIENTS: Patient[] = [
  {
    id: "ana-silva",
    nome: "Ana Silva",
    telefone: "(11) 99999-1111",
    email: "ana@email.com",
    status: "Em acompanhamento",
    prioridade: "ATENÇÃO",
    cobranca: "Particular",
  },
  {
    id: "mariana-costa",
    nome: "Mariana Costa",
    telefone: "(11) 98888-2222",
    email: "mariana@email.com",
    status: "Pré-op",
    prioridade: "OK",
    cobranca: "Convênio",
    convenio: "Bradesco",
  },
  {
    id: "camila-ribeiro",
    nome: "Camila Ribeiro",
    telefone: "(11) 97777-3333",
    email: "camila@email.com",
    status: "Pós-op",
    prioridade: "CRÍTICO",
    cobranca: "Convênio",
    convenio: "Unimed",
  },
];

function titleCase(s: string) {
  return s
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase() + w.slice(1))
    .join(" ");
}

function clsx(...arr: Array<string | false | undefined | null>) {
  return arr.filter(Boolean).join(" ");
}

function PriorityBadge({ value }: { value: Priority }) {
  const cls =
    value === "OK"
      ? "bg-green-500/10 border-green-500/30 text-green-800"
      : value === "ATENÇÃO"
      ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-800"
      : "bg-red-500/10 border-red-500/30 text-red-800";

  return (
    <span className={clsx("text-[11px] px-2 py-1 rounded-full font-extrabold border", cls)}>
      {value}
    </span>
  );
}

function BillingBadge({ cobranca, convenio }: { cobranca: BillingType; convenio?: string }) {
  if (cobranca === "Particular") {
    return (
      <span className="px-2 py-1 rounded-full border border-slate-200 bg-white text-xs font-extrabold text-slate-900">
        Particular
      </span>
    );
  }
  return (
    <span className="px-2 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-extrabold text-blue-900">
      Convênio{convenio ? ` • ${convenio}` : ""}
    </span>
  );
}

function StatusBadge({ value }: { value: Status }) {
  return (
    <span className="px-2 py-1 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-800">
      {value}
    </span>
  );
}

function SectionCard({
  title,
  subtitle,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 flex items-start justify-between gap-3">
        <div>
          <div className="font-extrabold text-slate-900">{title}</div>
          {subtitle && <div className="text-sm text-slate-500 mt-0.5">{subtitle}</div>}
        </div>
        {right}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function Kpi({ title, value, hint }: { title: string; value: string; hint?: string }) {
  return (
    <div className="border border-slate-200 rounded-2xl p-4 bg-white">
      <div className="text-xs font-bold text-slate-500">{title}</div>
      <div className="text-xl font-extrabold text-slate-900 mt-1">{value}</div>
      {hint && <div className="text-xs text-slate-500 mt-1">{hint}</div>}
    </div>
  );
}

function TabButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-4 py-2 rounded-xl border font-extrabold text-sm transition",
        active
          ? "bg-slate-900 text-white border-slate-900"
          : "bg-white text-slate-900 border-slate-200 hover:bg-slate-50"
      )}
    >
      {children}
    </button>
  );
}

export default function PacientePage({ params }: { params: { id: string } }) {
  const [tab, setTab] = React.useState<Tab>("Resumo");

  const patientName = titleCase(decodeURIComponent(params.id).replaceAll("-", " "));
  const patient = React.useMemo(() => {
    return MOCK_PATIENTS.find((p) => p.id === params.id) ?? {
      id: params.id,
      nome: patientName,
      telefone: "(—)",
      email: "—",
      status: "Em acompanhamento" as Status,
      prioridade: "OK" as Priority,
      cobranca: "Particular" as BillingType,
    };
  }, [params.id, patientName]);

  return (
    <div className="space-y-4">
      {/* HEADER PREMIUM */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="text-2xl font-extrabold text-slate-900">{patient.nome}</div>
              <PriorityBadge value={patient.prioridade} />
              <BillingBadge cobranca={patient.cobranca} convenio={patient.convenio} />
              <StatusBadge value={patient.status} />
            </div>

            <div className="text-sm text-slate-500 mt-1">
              {patient.telefone ?? "—"} • {patient.email ?? "—"} • ID:{" "}
              <span className="font-bold">{patient.id}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white font-extrabold"
              onClick={() => alert("No premium: criar evento na agenda")}
            >
              + Evento
            </button>
            <button
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold"
              onClick={() => alert("No premium: criar registro no prontuário")}
            >
              + Registro
            </button>
          </div>
        </div>

        {/* Tabs (sticky) */}
        <div className="mt-4 sticky top-0 z-10">
          <div className="bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-2 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <TabButton key={t} active={tab === t} onClick={() => setTab(t)}>
                {t}
              </TabButton>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      {tab === "Resumo" && <ResumoPremium patient={patient} />}
      {tab === "Prontuário" && <ProntuarioPremium />}
      {tab === "Formulários" && <FormulariosPremium />}
      {tab === "Documentos" && <DocumentosPremium />}
      {tab === "Financeiro" && <FinanceiroPremium />}
    </div>
  );
}

/* ----------------- RESUMO PREMIUM ----------------- */

function ResumoPremium({ patient }: { patient: Patient }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Kpi title="Status" value={patient.status} hint="Etapa atual do caso" />
        <Kpi title="Próximo evento" value="Consulta • 10/01" hint="Confirmar presença" />
        <Kpi title="Caso cirúrgico" value="Endometriose" hint="Subtipo: (demo)" />
        <Kpi title="Risco" value={patient.prioridade} hint="Monitorar pendências" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
        <SectionCard
          title="Alertas"
          subtitle="Itens importantes para não perder timing"
          right={
            <button
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
              onClick={() => alert("No premium: marcar como resolvido")}
            >
              Gerenciar
            </button>
          }
        >
          <ul className="space-y-2">
            <AlertItem level="ATENÇÃO" text="Pré-op ainda incompleto (checklist pendente)" />
            <AlertItem level="ATENÇÃO" text="Sem upload de RM recente" />
            <AlertItem level="OK" text="Contato confirmado (WhatsApp)" />
          </ul>
        </SectionCard>

        <SectionCard
          title="Linha do tempo"
          subtitle="Resumo dos últimos marcos (demo)"
          right={
            <button
              className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
              onClick={() => alert("No premium: abrir timeline completa")}
            >
              Ver tudo
            </button>
          }
        >
          <div className="space-y-2">
            <TimelineRow title="Primeiro contato" meta="28/12 • Secretária" />
            <TimelineRow title="Consulta realizada" meta="03/01 • Você" />
            <TimelineRow title="Proposta enviada" meta="05/01 • Secretária" />
          </div>
        </SectionCard>

        <SectionCard title="Ações rápidas" subtitle="Fluxo premium para ganhar tempo">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <QuickAction label="Abrir Pré-op" hint="Endometriose" />
            <QuickAction label="Enviar lembrete" hint="WhatsApp (demo)" />
            <QuickAction label="Novo documento" hint="Exame / laudo" />
            <QuickAction label="Registrar evolução" hint="Consulta" />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function AlertItem({ level, text }: { level: "CRÍTICO" | "ATENÇÃO" | "OK"; text: string }) {
  const cls =
    level === "OK"
      ? "border-green-500/30 bg-green-500/10 text-green-900"
      : level === "ATENÇÃO"
      ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-900"
      : "border-red-500/30 bg-red-500/10 text-red-900";

  return (
    <div className={clsx("border rounded-2xl p-3 flex items-start justify-between gap-3", cls)}>
      <div className="min-w-0">
        <div className="text-xs font-extrabold">{level}</div>
        <div className="text-sm font-semibold mt-0.5">{text}</div>
      </div>
      <button
        className="px-2 py-1 rounded-xl bg-white/70 border border-black/10 text-xs font-extrabold"
        onClick={() => alert("No premium: abrir detalhes")}
      >
        Abrir
      </button>
    </div>
  );
}

function TimelineRow({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="border border-slate-200 rounded-2xl p-3 bg-white">
      <div className="font-extrabold text-slate-900">{title}</div>
      <div className="text-xs text-slate-500 mt-1">{meta}</div>
    </div>
  );
}

function QuickAction({ label, hint }: { label: string; hint: string }) {
  return (
    <button
      className="border border-slate-200 rounded-2xl p-3 bg-white text-left hover:bg-slate-50 transition"
      onClick={() => alert(`No premium: ${label}`)}
    >
      <div className="font-extrabold text-slate-900">{label}</div>
      <div className="text-xs text-slate-500 mt-1">{hint}</div>
    </button>
  );
}

/* ----------------- PRONTUÁRIO PREMIUM ----------------- */

function ProntuarioPremium() {
  const [text, setText] = React.useState("");
  const [saved, setSaved] = React.useState<"idle" | "saving" | "saved">("idle");

  function applyTemplate(kind: "Evolução" | "Consulta" | "Prescrição") {
    const templates: Record<string, string> = {
      "Evolução":
        "Evolução:\n- Queixa:\n- Sintomas:\n- Exame físico:\n- Conduta:\n- Plano:\n",
      "Consulta":
        "Consulta:\n- HDA:\n- Exames:\n- Diagnóstico:\n- Discussão:\n- Plano cirúrgico:\n",
      "Prescrição":
        "Prescrição:\n- Medicações:\n- Orientações:\n- Retorno:\n",
    };
    setText((prev) => (prev ? prev + "\n\n" + templates[kind] : templates[kind]));
  }

  return (
    <SectionCard
      title="Prontuário (texto livre)"
      subtitle="Evolução, conduta, plano, prescrição — formato premium"
      right={
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">
            {saved === "saving" ? "Salvando..." : saved === "saved" ? "Salvo ✓" : "—"}
          </span>
          <button
            className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
            onClick={() => {
              setSaved("saving");
              setTimeout(() => setSaved("saved"), 600);
              alert("No premium: salvar no banco de dados");
            }}
          >
            Salvar
          </button>
        </div>
      }
    >
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
          onClick={() => applyTemplate("Evolução")}
        >
          + Modelo Evolução
        </button>
        <button
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
          onClick={() => applyTemplate("Consulta")}
        >
          + Modelo Consulta
        </button>
        <button
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
          onClick={() => applyTemplate("Prescrição")}
        >
          + Modelo Prescrição
        </button>

        <button
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
          onClick={() => setText("")}
        >
          Limpar
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved("saving");
          window.clearTimeout((window as any).__sb_saveTimer);
          (window as any).__sb_saveTimer = window.setTimeout(() => setSaved("saved"), 650);
        }}
        placeholder="Escreva evolução, conduta, plano, prescrição..."
        className="w-full min-h-[320px] rounded-2xl border border-slate-200 p-3 outline-none"
      />
    </SectionCard>
  );
}

/* ----------------- FORMULÁRIOS PREMIUM ----------------- */

function FormulariosPremium() {
  const forms = [
    { title: "Pré-operatório", subtitle: "Avaliação pré-op + upload de exames", status: "Pendente", pct: 45 },
    { title: "Intraoperatório", subtitle: "Avaliação operatória + upload de fotos", status: "Não iniciado", pct: 0 },
    { title: "Follow-up", subtitle: "30/60/90 dias + sintomas e evolução", status: "Em breve", pct: 0 },
  ] as const;

  return (
    <div className="space-y-4">
      <SectionCard
        title="Formulários • Endometriose"
        subtitle="Status e progresso por etapa (demo)"
        right={
          <button
            className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
            onClick={() => alert("No premium: criar/editar template do formulário")}
          >
            Gerenciar templates
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {forms.map((f) => (
            <FormCard key={f.title} title={f.title} subtitle={f.subtitle} status={f.status} pct={f.pct} />
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Checklist rápido" subtitle="Para secretária e médico (demo)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <ChecklistItem text="Confirmar presença na consulta" />
          <ChecklistItem text="Solicitar RM/USG atualizados" />
          <ChecklistItem text="Organizar documentos do convênio" />
          <ChecklistItem text="Checklist pré-op completo" />
        </div>
      </SectionCard>
    </div>
  );
}

function ChecklistItem({ text }: { text: string }) {
  const [done, setDone] = React.useState(false);
  return (
    <button
      className={clsx(
        "border rounded-2xl p-3 text-left transition",
        done ? "border-green-500/30 bg-green-500/10" : "border-slate-200 bg-white hover:bg-slate-50"
      )}
      onClick={() => setDone((v) => !v)}
    >
      <div className="text-xs font-extrabold text-slate-500">{done ? "Concluído ✓" : "Pendente"}</div>
      <div className="font-extrabold text-slate-900 mt-1">{text}</div>
    </button>
  );
}

function FormCard({
  title,
  subtitle,
  status,
  pct,
}: {
  title: string;
  subtitle: string;
  status: string;
  pct: number;
}) {
  return (
    <div className="border border-slate-200 rounded-2xl p-4 bg-white">
      <div className="text-slate-900 font-extrabold">{title}</div>
      <div className="text-sm text-slate-600 mt-1">{subtitle}</div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-extrabold text-slate-700">{status}</span>
        <span className="text-xs font-extrabold text-slate-500">{pct}%</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
        <div className="h-2 bg-slate-900" style={{ width: `${pct}%` }} />
      </div>

      <button
        className="mt-3 w-full px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold"
        onClick={() => alert(`Abrir formulário: ${title} (próximo passo!)`)}
      >
        Abrir
      </button>
    </div>
  );
}

/* ----------------- DOCUMENTOS PREMIUM (RESPONSIVO) ----------------- */

function DocumentosPremium() {
  const docs = [
    { name: "RM Pelve.pdf", type: "Exame", date: "02/01", status: "OK" },
    { name: "Foto intraop 01.jpg", type: "Foto", date: "05/01", status: "OK" },
    { name: "Laudo USG.pdf", type: "Exame", date: "28/12", status: "Pendente" },
  ];

  return (
    <SectionCard
      title="Documentos e uploads"
      subtitle="Exames, fotos, PDFs — visual premium"
      right={
        <div className="flex gap-2">
          <button
            className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
            onClick={() => alert("No premium: upload real (S3) + categorias")}
          >
            + Upload
          </button>
          <button
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
            onClick={() => alert("No premium: filtros por tipo/data")}
          >
            Filtrar
          </button>
        </div>
      }
    >
      {/* Mobile: cards */}
      <div className="lg:hidden space-y-2">
        {docs.map((d) => (
          <div key={d.name} className="border border-slate-200 rounded-2xl p-4 bg-white">
            <div className="font-extrabold text-slate-900">{d.name}</div>
            <div className="text-sm text-slate-600 mt-1">
              {d.type} • {d.date}
            </div>
            <div className="mt-2">
              <DocStatus value={d.status} />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden lg:block border border-slate-200 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-4 bg-slate-50 text-slate-900 font-extrabold text-sm p-3">
          <div>Arquivo</div>
          <div>Tipo</div>
          <div>Data</div>
          <div>Status</div>
        </div>

        {docs.map((d) => (
          <div
            key={d.name}
            className="grid grid-cols-4 p-3 border-t border-slate-200 text-sm text-slate-700"
          >
            <div className="font-semibold">{d.name}</div>
            <div>{d.type}</div>
            <div>{d.date}</div>
            <div>
              <DocStatus value={d.status} />
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function DocStatus({ value }: { value: string }) {
  const ok = value === "OK";
  return (
    <span
      className={clsx(
        "px-2 py-1 rounded-full border text-xs font-extrabold",
        ok ? "border-green-500/30 bg-green-500/10 text-green-900" : "border-yellow-500/30 bg-yellow-500/10 text-yellow-900"
      )}
    >
      {value}
    </span>
  );
}

/* ----------------- FINANCEIRO ULTRA (GRÁFICOS + VERIFICAÇÃO) ----------------- */

function FinanceiroPremium() {
  type ChargeStatus = "Pago" | "Pendente" | "Atrasado";
  type Charge = {
    id: string;
    descricao: string;
    valor: number;
    vencimento: string; // YYYY-MM-DD
    status: ChargeStatus;
    metodo?: "Pix" | "Cartão" | "Boleto" | "Transferência";
    nota?: string;
  };

  const ORCAMENTO = 38000;

  // ✅ Demo: cobranças do caso
  const [charges, setCharges] = React.useState<Charge[]>([
    {
      id: "c1",
      descricao: "Entrada",
      valor: 8000,
      vencimento: "2025-01-03",
      status: "Pago",
      metodo: "Pix",
      nota: "Confirmado pela secretária",
    },
    {
      id: "c2",
      descricao: "Parcela 2",
      valor: 5200,
      vencimento: "2025-01-07",
      status: "Pago",
      metodo: "Cartão",
    },
    {
      id: "c3",
      descricao: "Parcela 3",
      valor: 9800,
      vencimento: "2025-01-15",
      status: "Pendente",
      metodo: "Boleto",
      nota: "Enviar lembrete 48h antes",
    },
    {
      id: "c4",
      descricao: "Parcela 4",
      valor: 15000,
      vencimento: "2025-01-20",
      status: "Pendente",
      metodo: "Transferência",
    },
  ]);

  // Filtros
  const [statusFilter, setStatusFilter] = React.useState<ChargeStatus | "Todos">("Todos");

  // Util
  const today = new Date();
  const parseDate = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, (m ?? 1) - 1, d ?? 1);
  };

  // ✅ Status automático: se Pendente e vencimento já passou => Atrasado
  const normalizedCharges = React.useMemo(() => {
    return charges.map((c) => {
      if (c.status === "Pendente") {
        const due = parseDate(c.vencimento);
        const overdue = due.getTime() < new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
        if (overdue) return { ...c, status: "Atrasado" as ChargeStatus };
      }
      return c;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charges]);

  React.useEffect(() => {
    // Atualiza lista se teve mudança de "Atrasado" automático
    const changed = normalizedCharges.some((c, i) => c.status !== charges[i]?.status);
    if (changed) setCharges(normalizedCharges);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedCharges]);

  const filtered = React.useMemo(() => {
    if (statusFilter === "Todos") return charges;
    return charges.filter((c) => c.status === statusFilter);
  }, [charges, statusFilter]);

  // KPIs
  const recebido = React.useMemo(
    () => charges.filter((c) => c.status === "Pago").reduce((a, b) => a + b.valor, 0),
    [charges]
  );
  const emAtraso = React.useMemo(
    () => charges.filter((c) => c.status === "Atrasado").reduce((a, b) => a + b.valor, 0),
    [charges]
  );
  const pendente = React.useMemo(
    () => charges.filter((c) => c.status !== "Pago").reduce((a, b) => a + b.valor, 0),
    [charges]
  );

  // ✅ Verificação de cobrança (soma das parcelas vs orçamento)
  const totalParcelas = React.useMemo(() => charges.reduce((a, b) => a + b.valor, 0), [charges]);
  const diff = totalParcelas - ORCAMENTO; // se != 0, tem erro de cadastro

  // Gráfico mensal (demo: 6 meses)
  const monthly = React.useMemo(() => {
    // você vai trocar isso por dados reais depois
    const months = ["Ago", "Set", "Out", "Nov", "Dez", "Jan"];
    const values = [0, 0, 0, 0, 18400, recebido]; // só para ilustrar
    return months.map((m, i) => ({ label: m, value: values[i] }));
  }, [recebido]);

  function markAsPaid(id: string) {
    setCharges((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Pago", metodo: c.metodo ?? "Pix" } : c))
    );
  }

  function money(v: number) {
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  const donutPaidPct = ORCAMENTO > 0 ? Math.min(100, Math.round((recebido / ORCAMENTO) * 100)) : 0;

  return (
    <div className="space-y-4">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Kpi title="Orçamento" value={money(ORCAMENTO)} hint="Valor total do caso" />
        <Kpi title="Recebido" value={money(recebido)} hint={`${donutPaidPct}% do orçamento`} />
        <Kpi title="A receber" value={money(Math.max(0, ORCAMENTO - recebido))} hint="Pendente/Em aberto" />
        <Kpi title="Em atraso" value={money(emAtraso)} hint="Cobranças vencidas" />
      </div>

      {/* Verificação premium */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div>
            <div className="font-extrabold text-slate-900">Verificação de cobrança</div>
            <div className="text-sm text-slate-500">
              O sistema confere automaticamente inconsistências e atrasos.
            </div>
          </div>

          <div className="flex gap-2">
            <button
              className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-sm"
              onClick={() => alert("No premium: gerar link Pix/Boleto/Cartão")}
            >
              Gerar cobrança
            </button>
            <button
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-sm"
              onClick={() => alert("No premium: exportar financeiro")}
            >
              Exportar
            </button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className="border border-slate-200 rounded-2xl p-4">
            <div className="text-xs font-bold text-slate-500">Soma das parcelas</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">{money(totalParcelas)}</div>
            <div className="text-xs text-slate-500 mt-1">Deve bater com o orçamento</div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4">
            <div className="text-xs font-bold text-slate-500">Diferença vs orçamento</div>
            <div
              className={[
                "text-xl font-extrabold mt-1",
                diff === 0 ? "text-green-700" : "text-red-700",
              ].join(" ")}
            >
              {diff === 0 ? "OK ✓" : `${diff > 0 ? "+" : ""}${money(diff)}`}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {diff === 0
                ? "Cadastro consistente"
                : "Ajuste os valores das parcelas para fechar exatamente"}
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4">
            <div className="text-xs font-bold text-slate-500">Risco (inadimplência)</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">
              {emAtraso > 0 ? "ALTO" : pendente > 0 ? "MÉDIO" : "BAIXO"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {emAtraso > 0 ? "Há valores vencidos" : "Acompanhar vencimentos"}
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="font-extrabold text-slate-900">Recebido vs A receber</div>
          <div className="text-sm text-slate-500">Progresso do orçamento</div>

          <div className="mt-3 flex items-center gap-4">
            <Donut percent={donutPaidPct} />
            <div className="space-y-2">
              <LegendRow label="Recebido" value={money(recebido)} />
              <LegendRow label="A receber" value={money(Math.max(0, ORCAMENTO - recebido))} />
              <LegendRow label="Em atraso" value={money(emAtraso)} />
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-4">
          <div className="font-extrabold text-slate-900">Recebimento por mês (demo)</div>
          <div className="text-sm text-slate-500">Quando você plugar o banco, vira real</div>
          <div className="mt-3">
            <BarChart data={monthly} />
          </div>
        </div>
      </div>

      {/* Cobranças */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
          <div>
            <div className="font-extrabold text-slate-900">Cobranças</div>
            <div className="text-xs text-slate-500">Marcar como pago / acompanhar vencimentos</div>
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold"
            >
              <option value="Todos">Todos</option>
              <option value="Pago">Pago</option>
              <option value="Pendente">Pendente</option>
              <option value="Atrasado">Atrasado</option>
            </select>

            <button
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold"
              onClick={() => alert("No premium: adicionar nova parcela")}
            >
              + Parcela
            </button>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="min-w-[980px] w-full">
            <thead className="bg-slate-50 text-slate-900">
              <tr className="text-left text-xs font-extrabold">
                <th className="px-4 py-3">Descrição</th>
                <th className="px-4 py-3">Valor</th>
                <th className="px-4 py-3">Vencimento</th>
                <th className="px-4 py-3">Método</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-t border-slate-200 text-sm text-slate-700">
                  <td className="px-4 py-3">
                    <div className="font-extrabold text-slate-900">{c.descricao}</div>
                    <div className="text-xs text-slate-500">{c.nota ?? "—"}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold">{money(c.valor)}</td>
                  <td className="px-4 py-3">{formatDateBR(c.vencimento)}</td>
                  <td className="px-4 py-3">{c.metodo ?? "—"}</td>
                  <td className="px-4 py-3">
                    <ChargeBadge status={c.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {c.status !== "Pago" && (
                        <button
                          className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
                          onClick={() => markAsPaid(c.id)}
                        >
                          Marcar pago
                        </button>
                      )}
                      <button
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-xs"
                        onClick={() => alert("No premium: enviar cobrança por WhatsApp/Email")}
                      >
                        Enviar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Nenhuma cobrança encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="lg:hidden p-3 space-y-2">
          {filtered.map((c) => (
            <div key={c.id} className="border border-slate-200 rounded-2xl p-4 bg-white">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-extrabold text-slate-900">{c.descricao}</div>
                  <div className="text-xs text-slate-500 mt-1">{c.nota ?? "—"}</div>
                </div>
                <ChargeBadge status={c.status} />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <div className="text-xs text-slate-500">Valor</div>
                  <div className="font-semibold">{money(c.valor)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Vencimento</div>
                  <div className="font-semibold">{formatDateBR(c.vencimento)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Método</div>
                  <div className="font-semibold">{c.metodo ?? "—"}</div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                {c.status !== "Pago" && (
                  <button
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-sm"
                    onClick={() => markAsPaid(c.id)}
                  >
                    Marcar pago
                  </button>
                )}
                <button
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold text-sm"
                  onClick={() => alert("No premium: enviar cobrança")}
                >
                  Enviar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------- COMPONENTES AUXILIARES ----------------- */

function ChargeBadge({ status }: { status: "Pago" | "Pendente" | "Atrasado" }) {
  const cls =
    status === "Pago"
      ? "border-green-500/30 bg-green-500/10 text-green-900"
      : status === "Pendente"
      ? "border-slate-200 bg-white text-slate-900"
      : "border-red-500/30 bg-red-500/10 text-red-900";

  return (
    <span className={`px-2 py-1 rounded-full border text-xs font-extrabold ${cls}`}>
      {status}
    </span>
  );
}

function formatDateBR(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}

function LegendRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="text-sm font-extrabold text-slate-900">{label}</div>
      <div className="text-sm text-slate-600 font-semibold">{value}</div>
    </div>
  );
}

function Donut({ percent }: { percent: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, percent));
  const dash = (p / 100) * c;

  return (
    <div className="w-[120px] h-[120px] flex items-center justify-center">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} strokeWidth="10" stroke="#e2e8f0" fill="none" />
        <circle
          cx="60"
          cy="60"
          r={r}
          strokeWidth="10"
          stroke="#0f172a"
          fill="none"
          strokeDasharray={`${dash} ${c - dash}`}
          transform="rotate(-90 60 60)"
          strokeLinecap="round"
        />
        <text x="60" y="62" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">
          {p}%
        </text>
        <text x="60" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
          recebido
        </text>
      </svg>
    </div>
  );
}

function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="border border-slate-200 rounded-2xl p-3">
      <div className="flex items-end gap-3 h-[160px]">
        {data.map((d) => {
          const h = Math.round((d.value / max) * 140);
          return (
            <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-xl bg-slate-100 overflow-hidden">
                <div style={{ height: h }} className="w-full bg-slate-900 rounded-xl" />
              </div>
              <div className="text-xs font-extrabold text-slate-700">{d.label}</div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 text-xs text-slate-500">
        * Demo: quando conectarmos o banco, isso vira histórico real por mês.
      </div>
    </div>
  );
}


function money(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
