import React from 'react';
import { CheckCircle2, TrendingUp } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const Skills = () => {
  const skills = [
    {
      title: 'Compromisso',
      description: 'Dedicação total às responsabilidades assumidas, cumprindo prazos e entregando resultados de qualidade.',
      icon: CheckCircle2,
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Organização',
      description: 'Capacidade de gerenciar tarefas de forma eficiente, priorizando atividades e mantendo um ambiente de trabalho estruturado.',
      icon: TrendingUp,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Assiduidade',
      description: 'Presença consistente e pontualidade em todas as atividades, demonstrando responsabilidade e comprometimento.',
      icon: CheckCircle2,
      color: 'from-indigo-500 to-purple-600',
    },
  ];

  return (
    <section id="habilidades" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Minhas <span className="text-cyan-500">Habilidades</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Competências essenciais que contribuem para um desempenho profissional excepcional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 border-slate-200 hover:border-cyan-500/50 hover:-translate-y-2"
                >
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${skill.color} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">
                        {skill.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Badge
              variant="secondary"
              className="px-6 py-3 text-base bg-gradient-to-r from-cyan-500/10 to-blue-600/10 text-cyan-700 border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
            >
              Pronto para contribuir com sua equipe
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;