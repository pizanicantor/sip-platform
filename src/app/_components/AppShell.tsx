"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { label: string; href: string };
type Section =
  | "dashboard"
  | "crm"
  | "pacientes"
  | "financeiro"
  | "relatorios"
  | "agenda"
  | "pendencias"
  | "config";

const W = 260; // ✅ largura fixa padrão para menu e submenu

const MAIN: { section: Section; label: string; href: string }[] = [
  { section: "dashboard", label: "Dashboard", href: "/" },
  { section: "crm", label: "CRM (Kanban)", href: "/crm" },
  { section: "agenda", label: "Agenda", href: "/agenda" },
  { section: "pacientes", label: "Pacientes", href: "/pacientes" },
  { section: "financeiro", label: "Financeiro", href: "/financeiro" },
  { section: "relatorios", label: "Relatórios", href: "/relatorios" },
  { section: "pendencias", label: "Pendências", href: "/pendencias" },
  { section: "config", label: "Configurações", href: "/configuracoes" },
];

const SUB: Record<Section, { title: string; items: NavItem[] }> = {
  dashboard: { title: "Visão geral", items: [{ label: "Resumo", href: "/" }] },
  crm: {
    title: "CRM",
    items: [
      { label: "Kanban", href: "/crm" },
      { label: "Pipeline (em breve)", href: "/crm" },
      { label: "Origem de leads (em breve)", href: "/crm" },
    ],
  },
  agenda: {
    title: "Agenda",
    items: [
      { label: "Hoje", href: "/agenda?view=hoje" },
      { label: "Semana", href: "/agenda?view=semana" },
      { label: "Configurações (em breve)", href: "/agenda" },
    ],
  },
  pacientes: {
    title: "Pacientes",
    items: [
      { label: "Lista", href: "/pacientes" },
      { label: "Ficha do paciente", href: "/pacientes/ana-silva" },
      { label: "Formulários", href: "/pacientes/ana-silva" },
    ],
  },
  financeiro: {
    title: "Financeiro",
    items: [
      { label: "Visão geral", href: "/financeiro" },
      { label: "Cobranças (em breve)", href: "/financeiro" },
      { label: "Relatórios (em breve)", href: "/financeiro" },
    ],
  },
  relatorios: {
    title: "Relatórios",
    items: [
      { label: "KPIs", href: "/relatorios" },
      { label: "Gráficos (em breve)", href: "/relatorios" },
      { label: "Exportar (em breve)", href: "/relatorios" },
    ],
  },
  pendencias: {
    title: "Pendências",
    items: [
      { label: "Críticas", href: "/pendencias" },
      { label: "Atenção", href: "/pendencias" },
      { label: "OK", href: "/pendencias" },
    ],
  },
  config: {
    title: "Configurações",
    items: [
      { label: "Clínica", href: "/configuracoes" },
      { label: "Usuários (em breve)", href: "/configuracoes" },
      { label: "Permissões (em breve)", href: "/configuracoes" },
    ],
  },
};

function guessSection(pathname: string): Section {
  if (pathname === "/") return "dashboard";
  if (pathname.startsWith("/crm")) return "crm";
  if (pathname.startsWith("/pacientes")) return "pacientes";
  if (pathname.startsWith("/financeiro")) return "financeiro";
  if (pathname.startsWith("/relatorios")) return "relatorios";
  if (pathname.startsWith("/agenda")) return "agenda";
  if (pathname.startsWith("/pendencias")) return "pendencias";
  if (pathname.startsWith("/config")) return "config";
  return "dashboard";
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activeSection = guessSection(pathname);

  // ✅ Dashboard sem submenu
  // ✅ CRM sem submenu
  // ✅ Pacientes sem submenu  (CORREÇÃO PEDIDA)
  const showSubmenu =
    pathname !== "/" &&
    !pathname.startsWith("/crm") &&
    !pathname.startsWith("/pacientes") &&
    !pathname.startsWith("/agenda");

  return (
    <div className="min-h-screen bg-[#f3f6fb] flex">
      {/* Sidebar fixa */}
      <aside
        style={{
          width: W,
          background: "linear-gradient(180deg,#0b1220,#0b1220 40%,#0a1224)",
          color: "white",
          padding: 18,
          position: "sticky",
          top: 0,
          height: "100vh",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 14 }}>
          SurgeonBox
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {MAIN.map((item) => {
            const isActive =
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  textDecoration: "none",
                  color: "white",
                  background: isActive
                    ? "rgba(255,255,255,0.10)"
                    : "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "10px 12px",
                  fontWeight: 800,
                  fontSize: 13,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div
          style={{
            position: "absolute",
            left: 18,
            bottom: 16,
            opacity: 0.7,
            fontSize: 11,
          }}
        >
          Minha Clínica • PT-BR
        </div>
      </aside>

      {/* ✅ Submenu: mesma largura do menu principal + responsivo */}
      {showSubmenu && (
        <aside
          className="hidden lg:block"
          style={{
            width: W, // ✅ mesma largura
            background: "#eef3fa",
            borderRight: "1px solid #e2e8f0",
            padding: 14,
            position: "sticky",
            top: 0,
            height: "100vh",
          }}
        >
          <div
            style={{ fontWeight: 900, color: "#0f172a", marginBottom: 10 }}
          >
            {SUB[activeSection].title}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {SUB[activeSection].items.map((it) => {
              const active = pathname === it.href;
              return (
                <Link
                  key={`${it.href}-${it.label}`}
                  href={it.href}
                  style={{
                    textDecoration: "none",
                    color: "#0f172a",
                    background: active ? "white" : "transparent",
                    border: "1px solid #e2e8f0",
                    borderRadius: 12,
                    padding: "10px 12px",
                    fontWeight: 800,
                    fontSize: 13,
                  }}
                >
                  {it.label}
                </Link>
              );
            })}
          </div>
        </aside>
      )}

      {/* Conteúdo */}
<main className="flex-1 p-4 lg:p-6 sb-scale">
        {/* Header simples */}
        <div
          style={{
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: 16,
            padding: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontWeight: 900, color: "#0f172a" }}>
              {activeSection === "dashboard" ? "Dashboard" : SUB[activeSection].title}
            </div>
            <div style={{ fontSize: 12, color: "#64748b" }}>
              sidebar fixa {showSubmenu ? "+ submenu" : ""} • responsivo
            </div>
          </div>

          <input
            placeholder="Buscar paciente, caso, pagamento..."
            style={{
              width: 360,
              maxWidth: "45vw",
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              outline: "none",
            }}
          />
        </div>

        {children}
      </main>
    </div>
  );
}
