import { Heart, Stethoscope, AlertTriangle, Activity, Thermometer, Brain } from 'lucide-react';
import { useScrollTracking } from '../hooks/useScrollTracking';

const situations = [
  {
    icon: Heart,
    title: 'Parada Cardiorrespiratória',
    description: 'Domínio completo dos protocolos avançados de RCP pediátrica e neonatal'
  },
  {
    icon: Activity,
    title: 'Choque e Instabilidade Hemodinâmica',
    description: 'Reconhecimento precoce e manejo assertivo de todos os tipos de choque'
  },
  {
    icon: Brain,
    title: 'Emergências Neurológicas',
    description: 'Abordagem rápida e precisa em convulsões, TCE e rebaixamento do nível de consciência'
  },
  {
    icon: Stethoscope,
    title: 'Insuficiência Respiratória Aguda',
    description: 'Manejo de vias aéreas difíceis e suporte ventilatório avançado'
  },
  {
    icon: Thermometer,
    title: 'Sepse e Infecções Graves',
    description: 'Identificação precoce e bundle de sepse com precisão protocolar'
  },
  {
    icon: AlertTriangle,
    title: 'Intoxicações e Politrauma',
    description: 'Condução sistematizada de casos complexos e múltiplas lesões'
  }
];

export const CriticalSituations = () => {
  const sectionRef = useScrollTracking('CriticalSituations');

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Situações Críticas que Exigem
            <span className="block text-neon-green mt-3 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">
              Excelência Absoluta
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Em emergências pediátricas, não há espaço para insegurança. Cada decisão pode salvar uma vida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {situations.map((situation, index) => {
            const Icon = situation.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-black p-8 md:p-10 rounded-2xl border border-neon-green/20 hover:border-neon-green/60 shadow-[0_0_20px_rgba(0,255,136,0.05)] hover:shadow-[0_0_40px_rgba(0,255,136,0.15)] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"></div>

                <div className="relative">
                  <div className="bg-neon-green/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.05)] transition-all duration-500 border border-neon-green/30">
                    <Icon className="w-8 h-8 text-neon-green transition-colors duration-500" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-neon-green transition-colors duration-300">
                    {situation.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {situation.description}
                  </p>

                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-neon-green shadow-[0_0_10px_rgba(0,255,136,0.25)] group-hover:w-full transition-all duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
