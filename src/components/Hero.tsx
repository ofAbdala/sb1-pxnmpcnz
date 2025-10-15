import { Award, Clock, Sparkles, ArrowDown } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';
import { useScrollTracking } from '../hooks/useScrollTracking';

export const Hero = () => {
  const sectionRef = useScrollTracking('Hero');

  return (
    <section ref={sectionRef} className="relative bg-black min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-green/20 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-green/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.03)_0%,transparent_65%)]"></div>

      <div className="max-w-6xl mx-auto relative z-10 py-20">
        <div className="text-center">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 text-neon-green rounded-full text-xs md:text-sm font-bold border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,136,0.25)] animate-fadeInDown">
              <Award className="w-4 h-4" />
              MENTORIA EXCLUSIVA
            </span>
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 text-neon-green rounded-full text-xs md:text-sm font-bold border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,136,0.25)] animate-fadeInDown" style={{ animationDelay: '0.1s' }}>
              <Sparkles className="w-4 h-4" />
              VAGAS LIMITADAS
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            Transforme Sua Carreira
            <span className="block text-neon-green mt-4 [text-shadow:0_0_20px_rgba(0,255,136,0.2)]">
              Emergências Pediátricas
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed font-medium animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            Domine as técnicas mais avançadas e alcance o mais alto padrão no atendimento de emergências pediátricas
          </p>

          <div className="inline-flex items-center gap-3 px-6 py-3 bg-neon-green/10 border border-neon-green/30 rounded-full mb-12 animate-fadeInUp hover:scale-105 transition-transform duration-300" style={{ animationDelay: '0.4s' }}>
            <Clock className="w-5 h-5 text-neon-green" />
            <span className="text-base md:text-lg font-semibold text-white">52 Aulas Ao Vivo | 1 Ano de Mentoria Intensiva</span>
          </div>

          <div className="animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
            <WhatsAppButton
              location="hero"
              message="Olá Dr. Leonardo, gostaria de conhecer a mentoria em emergências pediátricas"
              className="w-full md:w-auto hover:scale-105 transition-transform duration-300"
            >
              QUERO MINHA VAGA AGORA
            </WhatsAppButton>
          </div>

          <div className="mt-16 flex justify-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <ArrowDown className="w-8 h-8 text-neon-green/60 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};
