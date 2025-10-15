import { CheckCircle2, Target } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';
import { useScrollTracking } from '../hooks/useScrollTracking';

const idealProfiles = [
  'Pediatras que atendem ou querem atender emergências',
  'Emergencistas que recebem pacientes pediátricos',
  'Intensivistas pediátricos em busca de atualização',
  'Clínicos gerais que atendem crianças em PA/PS',
  'Médicos de Pronto Socorro e Pronto Atendimento',
  'Médicos que buscam se especializar em pediatria de urgência'
];

const requirements = [
  'CRM ativo e regular',
  'Comprometimento com 1 aula semanal por 52 semanas',
  'Dedicação ao estudo dos materiais complementares',
  'Participação ativa nas discussões de casos',
  'Busca genuína por excelência profissional'
];

export const IdealProfile = () => {
  const sectionRef = useScrollTracking('IdealProfile');

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px]"></div>
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 rounded-full text-neon-green text-sm font-bold mb-6 border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300">
            <Target className="w-4 h-4" />
            MENTORIA DIRECIONADA
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Esta Mentoria é Para
            <span className="block text-neon-green mt-2 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">Médicos Comprometidos com Excelência</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Se você busca o mais alto padrão no atendimento de emergências pediátricas, este programa foi desenhado para você
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 md:p-10 shadow-[0_0_40px_rgba(0,255,136,0.05)] border border-neon-green/30">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="bg-neon-green/20 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border border-neon-green/40">
                <CheckCircle2 className="w-5 h-5 text-neon-green" />
              </div>
              Perfil Ideal
            </h3>
            <div className="space-y-4">
              {idealProfiles.map((profile, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-neon-green/5 rounded-lg hover:bg-neon-green/10 border border-neon-green/20 transition-colors duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-neon-green flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300 leading-relaxed">{profile}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-neon-greenDark to-neon-green rounded-2xl p-8 md:p-10 shadow-[0_0_40px_rgba(0,255,136,0.05)] text-black">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="bg-black/20 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-black" />
              </div>
              O Que Esperamos de Você
            </h3>
            <div className="space-y-4">
              {requirements.map((requirement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-black/10 backdrop-blur-sm rounded-lg border border-black/20"
                >
                  <div className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-black font-bold text-sm">✓</span>
                  </div>
                  <p className="font-semibold leading-relaxed">{requirement}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 md:p-12 border border-neon-green/30 shadow-[0_0_40px_rgba(0,255,136,0.05)] text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Você se Identificou?
          </h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Se você está buscando o próximo nível na sua carreira e quer se tornar referência em emergências pediátricas, esta é sua oportunidade.
          </p>
          <WhatsAppButton
            location="ideal-profile"
            message="Olá Dr. Leonardo, me identifico com o perfil e quero participar da mentoria"
            className="w-full md:w-auto"
          >
            Quero fazer parte deste grupo seleto
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
};
