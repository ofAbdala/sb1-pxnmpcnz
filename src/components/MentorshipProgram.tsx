import { Video, BookOpen, Users, Award, FileText, MessageSquare, Sparkles } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';
import { useScrollTracking } from '../hooks/useScrollTracking';

const benefits = [
  {
    icon: Video,
    title: '52 Aulas Ao Vivo',
    description: 'Encontros semanais com Dr. Leonardo durante 1 ano completo'
  },
  {
    icon: BookOpen,
    title: 'Casos Reais Complexos',
    description: 'Discussão aprofundada de emergências reais do dia a dia hospitalar'
  },
  {
    icon: Users,
    title: 'Grupo Exclusivo',
    description: 'Network com médicos de excelência de todo o Brasil'
  },
  {
    icon: Award,
    title: 'Certificação Reconhecida',
    description: 'Certificado de conclusão com carga horária completa'
  },
  {
    icon: FileText,
    title: 'Protocolos Atualizados',
    description: 'Material didático baseado em guidelines internacionais'
  },
  {
    icon: MessageSquare,
    title: 'Suporte Direto',
    description: 'Acesso ao mentor para dúvidas durante todo o programa'
  }
];

export const MentorshipProgram = () => {
  const sectionRef = useScrollTracking('MentorshipProgram');

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 rounded-full text-neon-green text-sm font-bold mb-8 border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300">
            <Sparkles className="w-4 h-4" />
            PROGRAMA COMPLETO DE IMERSÃO
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Mentoria de Elite em
            <span className="block text-neon-green mt-3 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">
              Emergências Pediátricas
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Um ano de transformação profissional com metodologia estruturada, evidência científica e experiência prática de quem vive o dia a dia das emergências
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-black backdrop-blur-sm p-8 rounded-2xl border border-neon-green/20 hover:border-neon-green/60 shadow-[0_0_20px_rgba(0,255,136,0.05)] hover:shadow-[0_0_40px_rgba(0,255,136,0.15)] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative">
                  <div className="bg-neon-green/10 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500 border border-neon-green/30 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.05)]">
                    <Icon className="w-7 h-7 text-neon-green" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-neon-green transition-colors duration-300">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>

                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-neon-green shadow-[0_0_10px_rgba(0,255,136,0.25)] group-hover:w-full transition-all duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative bg-gradient-to-br from-gray-900 to-black backdrop-blur-lg rounded-3xl p-10 md:p-14 border border-neon-green/30 shadow-[0_0_40px_rgba(0,255,136,0.05)]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-neon-green/10 rounded-bl-full blur-2xl"></div>

          <h3 className="text-3xl md:text-4xl font-bold mb-10 text-center">
            Metodologia Estruturada
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            <div className="text-center group">
              <div className="bg-neon-green w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_0_30px_rgba(0,255,136,0.25)] group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-bold text-black">1</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Fundamentação teórica baseada em evidências
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-neon-green w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_0_30px_rgba(0,255,136,0.25)] group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-bold text-black">2</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Discussão de casos reais e simulações
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-neon-green w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_0_30px_rgba(0,255,136,0.25)] group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-bold text-black">3</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Aplicação prática no seu dia a dia
              </p>
            </div>
          </div>

          <div className="text-center">
            <WhatsAppButton
              location="mentorship-program"
              message="Olá Dr. Leonardo, quero saber mais sobre o programa de mentoria"
              className="w-full md:w-auto"
            >
              Quero fazer parte
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
};
