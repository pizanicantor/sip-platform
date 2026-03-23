export default function Home() {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-2xl font-extrabold text-slate-900">
          Bem-vindo ao SurgeonBox
        </div>
        <div className="text-sm text-slate-500">
          Sistema de gestão cirúrgica premium
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Kpi title="Pendências" value="3 críticas" />
        <Kpi title="Agenda Hoje" value="8 eventos" />
        <Kpi title="Financeiro" value="R$ 18.400" />
        <Kpi title="Funil" value="42 pacientes" />
      </div>
    </div>
  );
}

function Kpi({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4">
      <div className="text-xs font-bold text-slate-500">{title}</div>
      <div className="text-xl font-extrabold text-slate-900 mt-1">{value}</div>
    </div>
  );
}
