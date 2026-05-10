'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const modules = [
    {
      name: 'Leads',
      href: '/dashboard/leads',
      icon: '👥',
      color: 'blue',
      desc: 'Gestão de prospects e leads'
    },
    {
      name: 'Comercial',
      href: '/dashboard/comercial',
      icon: '📈',
      color: 'green',
      desc: 'Pipeline e contratos'
    },
    {
      name: 'Financeiro',
      href: '/dashboard/financeiro',
      icon: '💰',
      color: 'purple',
      desc: 'DRE, fluxo de caixa'
    },
    {
      name: 'Inovação/TI',
      href: '/dashboard/inovacao',
      icon: '🚀',
      color: 'red',
      desc: 'Projetos e timesheet'
    },
    {
      name: 'Marketing',
      href: '/dashboard/marketing',
      icon: '📣',
      color: 'yellow',
      desc: 'Campanhas e ROI'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🚀 Chronostek CRM</h1>
            <p className="text-gray-600">Bem-vindo ao seu dashboard</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Sair
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600">Leads</div>
            <div className="text-3xl font-bold text-gray-900 mt-2">45</div>
            <div className="text-xs text-gray-500 mt-1">Mês atual</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600">Contratos</div>
            <div className="text-3xl font-bold text-gray-900 mt-2">12</div>
            <div className="text-xs text-gray-500 mt-1">Ativos</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600">Receita</div>
            <div className="text-3xl font-bold text-green-600 mt-2">R$ 145k</div>
            <div className="text-xs text-gray-500 mt-1">Este mês</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600">Projetos</div>
            <div className="text-3xl font-bold text-gray-900 mt-2">8</div>
            <div className="text-xs text-gray-500 mt-1">Em progresso</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600">Campanhas</div>
            <div className="text-3xl font-bold text-gray-900 mt-2">3</div>
            <div className="text-xs text-gray-500 mt-1">Ativas</div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modules.map((module) => (
            <Link key={module.href} href={module.href}>
              <div className="bg-white rounded-lg border border-gray-200 p-8 hover:shadow-lg transition transform hover:scale-105 cursor-pointer">
                <div className="text-5xl mb-4">{module.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {module.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {module.desc}
                </p>
                <div className="text-blue-600 font-semibold">
                  Acessar →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 Como usar</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-3">1.</span>
              <span><strong>Leads:</strong> Gerencie seus prospects e rastreie a origem dos leads</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-3">2.</span>
              <span><strong>Comercial:</strong> Acompanhe o pipeline de vendas e contratos</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-3">3.</span>
              <span><strong>Financeiro:</strong> Visualize DRE, fluxo de caixa e receitas</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-3">4.</span>
              <span><strong>Inovação/TI:</strong> Controle projetos e horas trabalhadas</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 font-bold mr-3">5.</span>
              <span><strong>Marketing:</strong> Monitore campanhas e ROI</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}