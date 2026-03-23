"use client";

import React from "react";

type StageKey =
  | "novo"
  | "triagem"
  | "consulta_agendada"
  | "consulta_realizada"
  | "proposta_enviada"
  | "cirurgia_marcada"
  | "preop_completo"
  | "cirurgia_realizada"
  | "followup";

type Card = {
  id: string;
  patientName: string;
  tag?: string;
  nextAction?: string;
  owner?: string;
  badge?: "CRÍTICO" | "ATENÇÃO" | "OK";
};

type Stage = {
  key: StageKey;
  title: string;
  helper?: string;
};

const STAGES: Stage[] = [
  { key: "novo", title: "Novo contato", helper: "Leads novos" },
  { key: "consulta_agendada", title: "Consulta agendada", helper: "Confirmar presença" },
  { key: "consulta_realizada", title: "Consulta realizada", helper: "Criar caso / proposta" },
  { key: "proposta_enviada", title: "Proposta enviada", helper: "Acompanhar resposta" },
  { key: "cirurgia_marcada", title: "Cirurgia marcada", helper: "Checklist pré-op" },
  { key: "cirurgia_realizada", title: "Cirurgia realizada", helper: "Resumo + fotos" },
  { key: "followup", title: "Seguimento pós operatório", helper: "30/60/90 dias" },
];

const INITIAL: Record<StageKey, Card[]> = {
  novo: [
    { id: "p1", patientName: "Ana Silva", tag: "Instagram", nextAction: "Responder mensagem", owner: "Secretária", badge: "ATENÇÃO" },
    { id: "p2", patientName: "Mariana Costa", tag: "Indicação", nextAction: "Coletar exames", owner: "Secretária", badge: "OK" },
  ],
  triagem: [
    { id: "p3", patientName: "Beatriz Lima", tag: "Google", nextAction: "Agendar consulta", owner: "Secretária", badge: "OK" },
  ],
  consulta_agendada: [
    { id: "p4", patientName: "Carla Rocha", tag: "Indicação", nextAction: "Confirmar amanhã", owner: "Secretária", badge: "ATENÇÃO" },
  ],
  consulta_realizada: [
    { id: "p5", patientName: "Juliana Mendes", tag: "Instagram", nextAction: "Criar proposta", owner: "Você", badge: "OK" },
  ],
  proposta_enviada: [
    { id: "p6", patientName: "Renata Alves", tag: "Indicação", nextAction: "Follow-up em 3 dias", owner: "Secretária", badge: "ATENÇÃO" },
  ],
  cirurgia_marcada: [
    { id: "p7", patientName: "Patrícia Nunes", tag: "Google", nextAction: "Checklist pré-op", owner: "Secretária", badge: "CRÍTICO" },
  ],
  preop_completo: [
    { id: "p8", patientName: "Fernanda Souza", tag: "Indicação", nextAction: "Confirmar equipe", owner: "Secretária", badge: "OK" },
  ],
  cirurgia_realizada: [
    { id: "p9", patientName: "Camila Ribeiro", tag: "Instagram", nextAction: "Resumo operatório", owner: "Você", badge: "CRÍTICO" },
  ],
  followup: [
    { id: "p10", patientName: "Larissa Melo", tag: "Indicação", nextAction: "Revisão 30d", owner: "Secretária", badge: "OK" },
  ],
};

function Badge({ value }: { value?: Card["badge"] }) {
  if (!value) return null;

  const cls =
    value === "OK"
      ? "bg-green-500/40 border-green-500/60"
      : value === "ATENÇÃO"
      ? "bg-yellow-500/40 border-yellow-500/60"
      : "bg-red-500/40 border-red-500/60";

  return (
    <span
      className={`inline-block w-2.5 h-2.5 rounded-full border ${cls}`}
      aria-label={value}
      title={value}
    />
  );
}

export default function CrmKanbanPage() {
  const [board, setBoard] = React.useState(INITIAL);

  function onDragStart(cardId: string, from: StageKey) {
    // @ts-ignore
    window.__dragInfo = { cardId, from };
  }

  function onDrop(to: StageKey) {
    // @ts-ignore
    const info = window.__dragInfo as { cardId: string; from: StageKey } | undefined;
    if (!info) return;

    const { cardId, from } = info;
    if (from === to) return;

    setBoard((prev) => {
      const fromList = prev[from];
      const toList = prev[to];
      const moving = fromList.find((c) => c.id === cardId);
      if (!moving) return prev;

      return {
        ...prev,
        [from]: fromList.filter((c) => c.id !== cardId),
        [to]: [moving, ...toList],
      };
    });

    // @ts-ignore
    window.__dragInfo = undefined;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold text-slate-900">CRM (Kanban)</div>
          <div className="text-sm text-slate-500">Arraste os pacientes entre as etapas do funil</div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
          <input
            placeholder="Buscar paciente..."
            className="w-full sm:w-[320px] px-3 py-2 rounded-xl border border-slate-200 outline-none bg-white"
          />
          <button
            className="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold"
            onClick={() => alert("No premium: modal de Novo Paciente")}
          >
            + Novo paciente
          </button>
        </div>
      </div>

      {/* Board: 1 linha sempre, colunas que encolhem para caber no desktop */}
      <div className="grid gap-2 items-stretch [grid-template-columns:repeat(7,minmax(0,1fr))]">
        {STAGES.map((stage) => {
          const list = board[stage.key];
          return (
            <div
              key={stage.key}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(stage.key)}
              className="min-w-0 bg-white border border-slate-200 rounded-2xl p-2 lg:p-3 shadow-sm h-full flex flex-col"
            >
              <div className="flex justify-between items-baseline">
                <div>
                  <div className="font-extrabold text-slate-900 leading-tight text-[clamp(11px,0.9vw,14px)]">
                    {stage.key === "novo" ? (
                      <>
                        Novo
                        <br />
                        contato
                      </>
                    ) : stage.key === "consulta_agendada" ? (
                      <>
                        Consulta
                        <br />
                        agendada
                      </>
                    ) : stage.key === "consulta_realizada" ? (
                      <>
                        Consulta
                        <br />
                        realizada
                      </>
                    ) : stage.key === "proposta_enviada" ? (
                      <>
                        Proposta
                        <br />
                        enviada
                      </>
                    ) : stage.key === "cirurgia_marcada" ? (
                      <>
                        Cirurgia
                        <br />
                        marcada
                      </>
                    ) : stage.key === "cirurgia_realizada" ? (
                      <>
                        Cirurgia
                        <br />
                        realizada
                      </>
                    ) : stage.key === "followup" ? (
                      <>
                        Seguimento
                        <br />
                        pós operatório
                      </>
                    ) : (
                      stage.title
                    )}
                  </div>
                  <div className="text-slate-500 leading-tight text-[clamp(10px,0.75vw,12px)]">
                    {stage.helper}
                  </div>
                </div>
                <div className="font-extrabold text-slate-500 text-[clamp(10px,0.75vw,12px)]">
                  {list.length}
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-3 flex-1">
                {list.map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={() => onDragStart(card.id, stage.key)}
onClick={() =>
  (window.location.href = `/pacientes/${encodeURIComponent(
    card.patientName.toLowerCase().replaceAll(" ", "-")
  )}`)
}
                    className="p-2 lg:p-3 rounded-2xl border border-slate-200 bg-white cursor-grab active:cursor-grabbing min-w-0 min-h-[116px]"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="font-extrabold text-slate-900 break-words leading-tight text-[clamp(11px,0.9vw,14px)]">
                        {card.patientName}
                      </div>
                      <div className="mt-[0.15em]">
                        <Badge value={card.badge} />
                      </div>
                    </div>

                    <div className="mt-2 text-slate-600 space-y-1 break-words text-[clamp(10px,0.75vw,12px)]">
                      <div><span className="font-bold">Origem:</span> {card.tag ?? "—"}</div>
                      <div><span className="font-bold">Próx. ação:</span> {card.nextAction ?? "—"}</div>
                      <div><span className="font-bold">Responsável:</span> {card.owner ?? "—"}</div>
                    </div>
                  </div>
                ))}

                {list.length === 0 && (
                  <div className="p-3 rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500 text-center">
                    Solte um paciente aqui
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
