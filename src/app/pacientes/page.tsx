"use client";

import React from "react";

type Stage =
  | "Novo"
  | "Triagem"
  | "Consulta agendada"
  | "Consulta realizada"
  | "Proposta enviada"
  | "Cirurgia marcada"
  | "Pré-op completo"
  | "Cirurgia realizada"
  | "Follow-up";

type BillingType = "Particular" | "Convênio";

type Convenio =
  | "Unimed"
  | "Bradesco"
  | "Sulamerica"
  | "Vale"
  | "Itaú"
  | "COPASS"
  | "AMIL"
  | "USIMINAS"
  | "FIAT"
  | "Mediservice"
  | "Plamhag"
  | "AGROS"
  | "CEMIG"
  | "Fundaffemg"
  | "Abertta";

type Patient = {
  id: string;
  nome: string;
  telefone?: string;
  email?: string;

  status: Stage;
  responsavel?: string;
  proximoEvento?: string;
  prioridade?: "CRÍTICO" | "ATENÇÃO" | "OK";

  cobranca: BillingType;
  convenio?: Convenio; // só quando cobranca = "Convênio"
};

const CONVENIOS: Convenio[] = [
  "Unimed",
  "Bradesco",
  "Sulamerica",
  "Vale",
  "Itaú",
  "COPASS",
  "AMIL",
  "USIMINAS",
  "FIAT",
  "Mediservice",
  "Plamhag",
  "AGROS",
  "CEMIG",
  "Fundaffemg",
  "Abertta",
];

const DATA: Patient[] = [
  {
    id: "ana-silva",
    nome: "Ana Silva",
    telefone: "(11) 99999-1111",
    email: "ana@email.com",
    status: "Triagem",
    responsavel: "Secretária",
    proximoEvento: "Consulta • 10/01",
    prioridade: "ATENÇÃO",
    cobranca: "Particular",
  },
  {
    id: "mariana-costa",
    nome: "Mariana Costa",
    telefone: "(11) 98888-2222",
    email: "mariana@email.com",
    status: "Consulta agendada",
    responsavel: "Secretária",
    proximoEvento: "Consulta • 08/01",
    prioridade: "OK",
    cobranca: "Convênio",
    convenio: "Bradesco",
  },
  {
    id: "camila-ribeiro",
    nome: "Camila Ribeiro",
    telefone: "(11) 97777-3333",
    email: "camila@email.com",
    status: "Cirurgia realizada",
    responsavel: "Você",
    proximoEvento: "Retorno • 12/01",
    prioridade: "CRÍTICO",
    cobranca: "Convênio",
    convenio: "Unimed",
  },
];

const STATUS_OPTIONS: Stage[] = [
  "Novo",
  "Triagem",
  "Consulta agendada",
  "Consulta realizada",
  "Proposta enviada",
  "Cirurgia marcada",
  "Pré-op completo",
  "Cirurgia realizada",
  "Follow-up",
];

function Badge({ value }: { value?: Patient["prioridade"] }) {
  if (!value) return null;

  const cls =
    value === "OK"
      ? "bg-green-500/10 border-green-500/30 text-green-800"
      : value === "ATENÇÃO"
      ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-800"
      : "bg-red-500/10 border-red-500/30 text-red-800";

  return (
    <span className={`text-[11px] px-2 py-1 rounded-full font-extrabold border ${cls}`}>
      {value}
    </span>
  );
}

function CobrançaBadge({
  cobranca,
  convenio,
}: {
  cobranca: BillingType;
  convenio?: Convenio;
}) {
  if (cobranca === "Particular") {
    return (
      <span className="inline-flex flex-col px-2 py-1 rounded-full border border-slate-200 bg-white text-xs font-extrabold text-slate-900 leading-tight whitespace-normal">
        <span>Particular</span>
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col px-2 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-extrabold text-blue-900 leading-tight whitespace-normal">
      <span>Convênio</span>
      {convenio && <span className="text-[11px] font-semibold text-blue-800">{convenio}</span>}
    </span>
  );
}

function StatusBadge({ status }: { status: Stage }) {
  return (
    <span className="px-2 py-1 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-800">
      {status}
    </span>
  );
}

export default function PacientesListPage() {
  const [q, setQ] = React.useState("");
  const [status, setStatus] = React.useState<Stage | "Todos">("Todos");
  const [cobranca, setCobranca] = React.useState<BillingType | "Todos">("Todos");
  const [convenio, setConvenio] = React.useState<Convenio | "Todos">("Todos");

  const filtered = React.useMemo(() => {
    const text = q.trim().toLowerCase();

    return DATA.filter((p) => {
      const matchText =
        !text ||
        p.nome.toLowerCase().includes(text) ||
        (p.email ?? "").toLowerCase().includes(text) ||
        (p.telefone ?? "").toLowerCase().includes(text);

      const matchStatus = status === "Todos" || p.status === status;

      const matchCobranca = cobranca === "Todos" || p.cobranca === cobranca;

      const matchConvenio =
        convenio === "Todos" || (p.cobranca === "Convênio" && p.convenio === convenio);

      return matchText && matchStatus && matchCobranca && matchConvenio;
    });
  }, [q, status, cobranca, convenio]);

  const total = DATA.length;
  const totalFiltered = filtered.length;
  const totalCriticos = DATA.filter((p) => p.prioridade === "CRÍTICO").length;

  return (
    <div className="space-y-4">
      {/* Header + ações */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold text-slate-900">Pacientes</div>
          <div className="text-sm text-slate-500">
            Lista • busca • filtros • cobrança (Particular/Convênio)
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por nome, email, telefone..."
            className="w-full sm:w-[320px] px-3 py-2 rounded-xl border border-slate-200 outline-none bg-white"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold"
          >
            <option value="Todos">Todos os status</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            className="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold"
            onClick={() => alert("No premium: modal de Novo Paciente")}
          >
            + Novo paciente
          </button>
        </div>
      </div>

      {/* Filtros adicionais */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-col lg:flex-row gap-2 lg:items-center">
        <div className="text-sm font-extrabold text-slate-900">Filtros:</div>

        <select
          value={cobranca}
          onChange={(e) => {
            const v = e.target.value as BillingType | "Todos";
            setCobranca(v);
            if (v !== "Convênio") setConvenio("Todos");
          }}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold"
        >
          <option value="Todos">Cobrança: Todos</option>
          <option value="Particular">Particular</option>
          <option value="Convênio">Convênio</option>
        </select>

        <select
          value={convenio}
          onChange={(e) => setConvenio(e.target.value as any)}
          disabled={cobranca !== "Convênio"}
          className={[
            "px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold",
            cobranca !== "Convênio" ? "opacity-50 cursor-not-allowed" : "",
          ].join(" ")}
        >
          <option value="Todos">Convênio: Todos</option>
          {CONVENIOS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-extrabold"
          onClick={() => {
            setQ("");
            setStatus("Todos");
            setCobranca("Todos");
            setConvenio("Todos");
          }}
        >
          Limpar filtros
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-slate-500">Total</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{total}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-slate-500">Filtrados</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalFiltered}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-slate-500">Críticos</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalCriticos}</div>
        </div>
      </div>

      {/* Resultados */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <div className="font-extrabold text-slate-900">Resultados</div>
          <div className="text-xs text-slate-500">
            Mobile: cards • Desktop: tabela completa
          </div>
        </div>

        {/* MOBILE/TABLET: Cards (sem comprimir nada) */}
        <div className="lg:hidden p-3 space-y-3">
          {filtered.map((p) => (
            <div key={p.id} className="border border-slate-200 rounded-2xl p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-lg font-extrabold text-slate-900">{p.nome}</div>
                  <div className="text-xs text-slate-500">ID: {p.id}</div>
                </div>
                <Badge value={p.prioridade} />
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                <div className="border border-slate-200 rounded-xl p-3 bg-slate-50">
                  <div className="text-[11px] font-extrabold text-slate-500">Contato</div>
                  <div className="font-semibold">{p.telefone ?? "—"}</div>
                  <div className="text-xs text-slate-600">{p.email ?? "—"}</div>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 bg-slate-50">
                  <div className="text-[11px] font-extrabold text-slate-500">Cobrança</div>
                  <div className="mt-1">
                    <CobrançaBadge cobranca={p.cobranca} convenio={p.convenio} />
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 bg-slate-50">
                  <div className="text-[11px] font-extrabold text-slate-500">Status</div>
                  <div className="mt-1">
                    <StatusBadge status={p.status} />
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 bg-slate-50">
                  <div className="text-[11px] font-extrabold text-slate-500">Próximo evento</div>
                  <div className="font-semibold">{p.proximoEvento ?? "—"}</div>
                  <div className="text-xs text-slate-600">
                    <span className="font-bold">Responsável:</span> {p.responsavel ?? "—"}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <a
                  className="flex-1 text-center px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-sm"
                  href={`/pacientes/${p.id}`}
                >
                  Abrir ficha
                </a>
                <button
                  className="px-3 py-2 rounded-xl border border-slate-200 font-extrabold text-sm bg-white"
                  onClick={() => alert("No premium: editar dados do paciente")}
                >
                  Editar
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="px-4 py-8 text-center text-slate-500">
              Nenhum paciente encontrado com os filtros atuais.
            </div>
          )}
        </div>

        {/* DESKTOP: Tabela (com largura confortável + sem “apertar”) */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full min-w-[1100px] table-auto">
            <thead className="bg-slate-50 text-slate-900">
              <tr className="text-left text-xs font-extrabold">
                <th className="px-4 py-3 w-[280px]">Paciente</th>
                <th className="px-4 py-3 w-[240px]">Contato</th>
                <th className="px-4 py-3 w-[220px]">Cobrança</th>
                <th className="px-4 py-3 w-[220px]">Status</th>
                <th className="px-4 py-3 w-[240px]">Próximo evento</th>
                <th className="px-4 py-3 w-[180px]">Responsável</th>
                <th className="px-4 py-3 w-[170px]">Ações</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-t border-slate-200 text-sm text-slate-700">
                  <td className="px-4 py-3 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-extrabold text-slate-900 truncate">{p.nome}</div>
                        <div className="text-xs text-slate-500">ID: {p.id}</div>
                      </div>
                      <Badge value={p.prioridade} />
                    </div>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <div className="font-semibold">{p.telefone ?? "—"}</div>
                    <div className="text-xs text-slate-500 break-words">{p.email ?? "—"}</div>
                  </td>

                  <td className="px-4 py-3 align-top">
                    <CobrançaBadge cobranca={p.cobranca} convenio={p.convenio} />
                  </td>

                  <td className="px-4 py-3 align-top">
                    <StatusBadge status={p.status} />
                  </td>

                  <td className="px-4 py-3 align-top">
                    <div className="font-semibold">{p.proximoEvento ?? "—"}</div>
                  </td>

                  <td className="px-4 py-3 align-top">{p.responsavel ?? "—"}</td>

                  <td className="px-4 py-3 align-top">
                    <div className="flex gap-2">
                      <a
                        className="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
                        href={`/pacientes/${p.id}`}
                      >
                        Abrir
                      </a>
                      <button
                        className="px-3 py-2 rounded-xl border border-slate-200 font-extrabold text-xs bg-white"
                        onClick={() => alert("No premium: editar dados do paciente")}
                      >
                        Editar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    Nenhum paciente encontrado com os filtros atuais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
