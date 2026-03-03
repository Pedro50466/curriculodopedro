import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const Education = () => {
  return (
    <section id="formacao" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Formação <span className="text-cyan-500">Acadêmica</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <Card className="group hover:shadow-2xl transition-all duration-300 border-slate-200 hover:border-cyan-500/50">
            <CardHeader className="pb-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl text-slate-900 mb-2">
                    Ensino Médio Completo
                  </CardTitle>
                  <div className="flex items-center gap-2 text-cyan-600">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-semibold">Concluído em 2025</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-6 border border-slate-200">
                <p className="text-slate-700 leading-relaxed">
                  Formação completa no ensino médio, com sólida base educacional e preparação para o mercado de trabalho.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;