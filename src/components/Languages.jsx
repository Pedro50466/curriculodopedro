import React from 'react';
import { Languages as LanguagesIcon, Globe } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';

const Languages = () => {
  const languages = [
    {
      name: 'Inglês',
      level: 'Intermediário',
      proficiency: 60,
      description: 'Capacidade de comunicação em conversas cotidianas e contextos profissionais',
    },
  ];

  return (
    <section id="idiomas" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              <span className="text-cyan-500">Idiomas</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-600">
              Competências linguísticas para comunicação efetiva
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {languages.map((language, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-slate-200 hover:border-cyan-500/50 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <LanguagesIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-slate-900">
                          {language.name}
                        </h3>
                        <span className="text-sm font-semibold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full">
                          {language.level}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">
                        {language.description}
                      </p>
                      <Progress value={language.proficiency} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Languages;