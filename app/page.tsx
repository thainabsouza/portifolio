"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(true);

  const menuItems = [
    { label: "E-commerce", href: "#ecommerce" },
    { label: "CRM", href: "#crm" },
    { label: "Landing Page", href: "#landing" },
    { label: "SaaS", href: "#saas" },
    { label: "Aplicativo", href: "#app" },
  ];

  return (
    <div className="flex min-h-screen font-sans text-gray-900">
      {/* Menu Lateral */}
      <aside className={`bg-green-50 p-6 flex flex-col justify-start transition-all duration-300 ${menuOpen ? "w-64" : "w-16"}`}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mb-10 p-2 rounded hover:bg-green-100 transition cursor-pointer"
        >
          {menuOpen ? "⏴" : "⏵"}
        </button>
        <nav className="flex flex-col gap-4">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="p-2 rounded hover:bg-blue-100 transition cursor-pointer"
            >
              {menuOpen ? item.label : item.label[0]}
            </a>
          ))}
        </nav>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-green-100 text-gray-900 min-h-screen flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl font-bold mb-4">Criamos Websites e E-commerces de Sucesso</h1>
          <p className="text-xl mb-6">Transforme sua presença online com Next.js e Tailwind CSS</p>
          <a 
            href="#contato" 
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition cursor-pointer"
          >
            Solicite um Orçamento
          </a>
        </section>

        {/* Seções de Serviços */}
        <section id="ecommerce" className="py-20 px-6 bg-white text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">E-commerce</h2>
          <p className="max-w-3xl mx-auto text-lg mb-6">
            Criamos lojas online com interface clean e padrão UI Apple, garantindo experiência de usuário premium.
          </p>
        </section>

        <section id="crm" className="py-20 px-6 bg-green-50 text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">CRM</h2>
          <p className="max-w-3xl mx-auto text-lg mb-6">
            Sistemas de CRM intuitivos que organizam e potencializam o relacionamento com seus clientes.
          </p>
        </section>

        <section id="landing" className="py-20 px-6 bg-white text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">Landing Page</h2>
          <p className="max-w-3xl mx-auto text-lg mb-6">
            Landing pages modernas e responsivas, ideais para conversão de leads e campanhas digitais.
          </p>
        </section>

        <section id="saas" className="py-20 px-6 bg-green-50 text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">SaaS</h2>
          <p className="max-w-3xl mx-auto text-lg mb-6">
            Aplicativos SaaS escaláveis, com design clean e foco em usabilidade e performance.
          </p>
        </section>

        <section id="app" className="py-20 px-6 bg-white text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-700">Aplicativo</h2>
          <p className="max-w-3xl mx-auto text-lg mb-6">
            Desenvolvimento de aplicativos móveis com interface elegante, intuitiva e altamente funcional.
          </p>
        </section>

        {/* CTA */}
        <section id="contato" className="bg-blue-500 text-white py-20 text-center px-6">
          <h2 className="text-4xl font-bold mb-6">Pronto para impulsionar seu negócio?</h2>
          <p className="mb-8 text-lg">Entre em contato e receba um orçamento personalizado.</p>
          <a 
            href="https://wa.me/11941394149" 
            className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition cursor-pointer"
          >
            Fale Conosco no WhatsApp
          </a>
        </section>

        {/* Footer */}
        <footer className="bg-green-50 text-gray-700 py-6 text-center">
          © 2025 Grupo EuroTech. Todos os direitos reservados.
        </footer>
      </main>
    </div>
  )
}
