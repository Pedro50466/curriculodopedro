import React from 'react';
import { Target, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo Section */}
          <div className="flex justify-center lg:justify-start order-1 lg:order-1">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-slate-700 to-slate-800 p-2 rounded-2xl">
                <img
                  src="https://customer-assets.emergentagent.com/job_pedro-dev/artifacts/h4rs8xbg_WhatsApp%20Image%202026-03-02%20at%2016.09.45.jpeg"
                  alt="Pedro Filipe Victoriano da Fonseca"
                  className="w-80 h-80 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="order-2 lg:order-2 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Pedro Filipe
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Victoriano da Fonseca
              </span>
            </h1>

            <div className="flex items-start gap-3 mb-6 bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <div className="flex-shrink-0 mt-1">
                <Target className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-white mb-2">Objetivo</h3>
                <p className="text-slate-300 text-base leading-relaxed">
                  Busco minha primeira oportunidade profissional para aplicar meus conhecimentos, desenvolver novas habilidades e contribuir de forma significativa com uma equipe comprometida.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-105"
              >
                Entrar em Contato
              </Button>
              <Button
                onClick={() => {
                  const element = document.getElementById('sobre');
                  if (element) {
                    const offsetTop = element.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                  }
                }}
                variant="outline"
                size="lg"
                className="border-slate-600 text-white hover:bg-white/10 hover:border-slate-500 transition-all duration-300"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-white/50" />
      </div>
    </section>
  );
};

export default Hero;