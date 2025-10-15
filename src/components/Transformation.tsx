import { CheckCircle2, Sparkles } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';
import { useScrollTracking } from '../hooks/useScrollTracking';

const competencies = [
  'Reanimação cardiopulmonar pediátrica e neonatal avançada',
  'Manejo de vias aéreas difíceis e intubação pediátrica',
  'Reconhecimento e tratamento precoce de todos os tipos de choque',
  'Abordagem sistemática de emergências neurológicas complexas',
  'Suporte ventilatório avançado e ventilação mecânica',
  'Identificação e manejo de sepse seguindo bundles atualizados',
  'Condução de politrauma pediátrico com protocolos ATLS adaptados',
  'Manejo de arritmias e distúrbios de condução em pediatria',
  'Emergências metabólicas e hidroeletrolíticas graves',
  'Intoxicações exógenas: antídotos e medidas de suporte',
  'Interpretação rápida de exames complementares críticos',
  'Comunicação assertiva com família em momentos críticos'
];

export const Transformation = () => {
  const sectionRef = useScrollTracking('Transformation');

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 rounded-full text-neon-green text-sm font-bold mb-8 border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300">
            <Sparkles className="w-4 h-4" />
            TRANSFORMAÇÃO PROFISSIONAL
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            O Que Você Vai
            <span className="block text-neon-green mt-3 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">
              Dominar Completamente
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Transforme sua prática médica com competências avançadas que farão de você referência em emergências pediátricas
          </p>
        </div>

        <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-3xl p-10 md:p-14 border border-neon-green/30 shadow-[0_0_40px_rgba(0,255,136,0.05)] mb-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/10 rounded-bl-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-green/5 rounded-tr-full blur-3xl"></div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {competencies.map((competency, index) => (
              <div
                key={index}
                className="flex items-start gap-4 group p-4 rounded-xl hover:bg-neon-green/5 transition-all duration-300"
              >
                <CheckCircle2 className="w-7 h-7 text-neon-green flex-shrink-0 mt-1 group-hover:scale-125 transition-all duration-300" />
                <p className="text-gray-300 leading-relaxed font-medium">{competency}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="relative bg-gradient-to-br from-gray-900 to-black text-white p-10 rounded-3xl overflow-hidden shadow-[0_0_20px_rgba(255,0,0,0.1)] border border-red-500/30">
            <div className="absolute top-0 right-0 w-40 h-40 bg-red-500/10 rounded-full blur-3xl"></div>

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full text-red-300 text-sm font-bold mb-6 border border-red-500/40">
                ANTES DA MENTORIA
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 p-3 bg-red-500/5 rounded-lg backdrop-blur-sm border border-red-500/20">
                  <span className="text-red-400 text-xl">✗</span>
                  <span className="text-gray-300">Insegurança em emergências complexas</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-red-500/5 rounded-lg backdrop-blur-sm border border-red-500/20">
                  <span className="text-red-400 text-xl">✗</span>
                  <span className="text-gray-300">Dificuldade em tomar decisões rápidas</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-red-500/5 rounded-lg backdrop-blur-sm border border-red-500/20">
                  <span className="text-red-400 text-xl">✗</span>
                  <span className="text-gray-300">Falta de domínio em protocolos avançados</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-red-500/5 rounded-lg backdrop-blur-sm border border-red-500/20">
                  <span className="text-red-400 text-xl">✗</span>
                  <span className="text-gray-300">Necessidade de suporte constante</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-neon-greenDark to-neon-green text-black p-10 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,255,136,0.05)] border border-neon-green">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/20 rounded-full text-black text-sm font-bold mb-6 border border-black/30">
                APÓS A MENTORIA
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 p-3 bg-black/10 rounded-lg backdrop-blur-sm border border-black/20">
                  <span className="text-black text-xl font-bold">✓</span>
                  <span className="font-semibold">Segurança e confiança em qualquer cenário</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-black/10 rounded-lg backdrop-blur-sm border border-black/20">
                  <span className="text-black text-xl font-bold">✓</span>
                  <span className="font-semibold">Tomada de decisão rápida e assertiva</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-black/10 rounded-lg backdrop-blur-sm border border-black/20">
                  <span className="text-black text-xl font-bold">✓</span>
                  <span className="font-semibold">Domínio total de protocolos internacionais</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-black/10 rounded-lg backdrop-blur-sm border border-black/20">
                  <span className="text-black text-xl font-bold">✓</span>
                  <span className="font-semibold">Referência para a equipe e instituição</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <WhatsAppButton
            location="transformation"
            message="Olá Dr. Leonardo, quero fazer essa transformação profissional"
            className="w-full md:w-auto"
          >
            Iniciar minha transformação
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
};
