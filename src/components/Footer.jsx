import React from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const Footer = () => {
  return (
    <footer id="contato" className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl top-0 right-0 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl bottom-0 left-0 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Contact Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Entre em <span className="text-cyan-400">Contato</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Estou disponível para oportunidades de trabalho. Entre em contato para conversarmos!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <a href="mailto:pedrofilipevictor13@gmail.com">
              <Card className="group bg-white/5 border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm text-slate-400 mb-1">E-mail</p>
                      <p className="text-white font-semibold text-sm">
                        pedrofilipevictor13@gmail.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>

            <a href="tel:+5531984316265">
              <Card className="group bg-white/5 border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm text-slate-400 mb-1">Telefone</p>
                      <p className="text-white font-semibold">(31) 98431-6265</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>

            <Card className="group bg-white/5 border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm text-slate-400 mb-1">Endereço</p>
                    <p className="text-white font-semibold text-sm leading-relaxed">
                      Rua Jornalista Geraldo Bicalho 96, Nova Suíça
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <a href="mailto:pedrofilipevictor13@gmail.com">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-105 group"
              >
                <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                Enviar Mensagem
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 relative z-10">
        <div className="text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Pedro Filipe Victoriano da Fonseca. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;