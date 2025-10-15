import { GraduationCap, Award, Briefcase, Target, Sparkles } from 'lucide-react';
import { useScrollTracking } from '../hooks/useScrollTracking';

const credentials = [
  {
    icon: GraduationCap,
    title: 'Formação de Excelência',
    items: [
      'Graduação em Medicina',
      'Residência em Pediatria',
      'Especialização em Emergências Pediátricas',
      'Título de Especialista pela SBP'
    ]
  },
  {
    icon: Briefcase,
    title: 'Experiência Prática',
    items: [
      '5 anos de experiência',
      'Atuação em hospitais de referência',
      'Atendimento de emergências pediátricas',
      'Coordenação de equipes de emergência'
    ]
  },
  {
    icon: Award,
    title: 'Reconhecimento',
    items: [
      'Palestrante em congressos nacionais',
      'Instrutor de PALS e ACLS',
      'Consultor em protocolos hospitalares',
      'Referência em emergências pediátricas'
    ]
  }
];

export const AboutDr = () => {
  const sectionRef = useScrollTracking('AboutDr');

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 rounded-full text-neon-green text-sm font-bold mb-8 border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300">
            <Sparkles className="w-4 h-4" />
            SEU MENTOR
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Conheça o
            <span className="block text-neon-green mt-3 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">
              Dr. Leonardo Abdala
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Referência nacional em emergências pediátricas, dedicado a formar médicos de excelência
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 lg:order-1 relative group">
            <div className="absolute inset-0 bg-neon-green/20 rounded-3xl blur-3xl group-hover:blur-[100px] transition-all duration-500"></div>

            <div className="relative bg-gradient-to-br from-gray-900 to-black aspect-[3/4] rounded-3xl shadow-[0_0_40px_rgba(0,255,136,0.05)] overflow-hidden border border-neon-green/30">
              <img
                src="/image.png"
                alt="Dr. Leonardo Abdala"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div className="group">
              <div className="flex items-start gap-5 p-6 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-neon-green/30 hover:border-neon-green/60 hover:shadow-[0_0_40px_rgba(0,255,136,0.15)] transition-all duration-500">
                <div className="bg-neon-green/10 p-4 rounded-xl flex-shrink-0 border border-neon-green/30 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-7 h-7 text-neon-green" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-green transition-colors duration-300">
                    Missão
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Capacitar médicos para que atuem com segurança, confiança e excelência técnica em situações críticas, salvando vidas através do conhecimento de ponta e experiência prática.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl shadow-[0_0_40px_rgba(0,255,136,0.05)] border border-neon-green/30 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 rounded-bl-full blur-2xl"></div>

              <div className="relative">
                <p className="text-gray-300 leading-relaxed italic mb-6 text-lg">
                  "Cada emergência pediátrica é única e exige não apenas conhecimento técnico, mas também serenidade, experiência e tomada de decisão rápida. Meu objetivo é preparar médicos para que estejam prontos para qualquer cenário."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-12 bg-neon-green rounded-full shadow-[0_0_10px_rgba(0,255,136,0.25)]"></div>
                  <p className="text-neon-green font-bold text-lg">Dr. Leonardo Abdala</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {credentials.map((credential, index) => {
            const Icon = credential.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-black p-8 md:p-10 rounded-2xl shadow-[0_0_20px_rgba(0,255,136,0.05)] border border-neon-green/20 hover:border-neon-green/60 hover:shadow-[0_0_40px_rgba(0,255,136,0.15)] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative">
                  <div className="bg-neon-green/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.05)] transition-all duration-500 border border-neon-green/30">
                    <Icon className="w-7 h-7 text-neon-green" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-neon-green transition-colors duration-300">
                    {credential.title}
                  </h3>

                  <ul className="space-y-3">
                    {credential.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-400 leading-relaxed">
                        <span className="text-neon-green font-bold mt-1 flex-shrink-0">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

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
