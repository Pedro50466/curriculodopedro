import React from 'react';
import { User, Mail, Phone, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const PersonalInfo = () => {
  const infoItems = [
    {
      icon: User,
      label: 'Nome Completo',
      value: 'Pedro Filipe Victoriano da Fonseca',
    },
    {
      icon: Calendar,
      label: 'Idade',
      value: '17 anos',
    },
    {
      icon: Phone,
      label: 'Telefone',
      value: '(31) 98431-6265',
      link: 'tel:+5531984316265',
    },
    {
      icon: Mail,
      label: 'E-mail',
      value: 'pedrofilipevictor13@gmail.com',
      link: 'mailto:pedrofilipevictor13@gmail.com',
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Informações <span className="text-cyan-500">Pessoais</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {infoItems.map((item, index) => {
              const Icon = item.icon;
              const content = (
                <Card
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-slate-200 hover:border-cyan-500/50 cursor-pointer"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-600 font-medium mb-1">
                          {item.label}
                        </p>
                        <p className="text-slate-900 font-semibold">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );

              if (item.link) {
                return (
                  <a
                    key={index}
                    href={item.link}
                    className="block"
                  >
                    {content}
                  </a>
                );
              }

              return <div key={index}>{content}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalInfo;