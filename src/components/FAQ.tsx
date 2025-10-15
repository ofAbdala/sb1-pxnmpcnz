import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useScrollTracking } from '../hooks/useScrollTracking';
import { WhatsAppButton } from './WhatsAppButton';
import { trackFAQClick } from '../lib/facebook-pixel';

const faqs = [
  {
    question: 'Qual é a duração total da mentoria?',
    answer: 'A mentoria tem duração de 1 ano completo, com 52 encontros semanais ao vivo. Cada aula tem aproximadamente 1h30 de duração. Além disso, você terá acesso vitalício às gravações.'
  },
  {
    question: 'As aulas são ao vivo ou gravadas?',
    answer: 'Todas as aulas são realizadas AO VIVO, permitindo interação direta com o Dr. Leonardo e discussões em tempo real. As aulas ficam gravadas e disponíveis para revisão a qualquer momento.'
  },
  {
    question: 'Qual é o formato das aulas?',
    answer: 'As aulas são online via plataforma de videoconferência. Incluem apresentações teóricas baseadas em evidências, discussão de casos reais, simulações de cenários e sessões de perguntas e respostas.'
  },
  {
    question: 'Preciso ter especialização em pediatria?',
    answer: 'Não é obrigatório ter especialização em pediatria, mas é fundamental ter CRM ativo e interesse genuíno em atender emergências pediátricas. O programa é ideal para pediatras, emergencistas, intensivistas e clínicos gerais.'
  },
  {
    question: 'Quantos médicos participam de cada turma?',
    answer: 'Limitamos cada turma a apenas 20 médicos para garantir qualidade, atenção individualizada e interação profunda entre os participantes e o mentor.'
  },
  {
    question: 'E se eu perder uma aula ao vivo?',
    answer: 'Todas as aulas ficam gravadas e disponíveis na plataforma. Você pode assistir quando quiser. Porém, recomendamos fortemente participar ao vivo para aproveitar as discussões e tirar dúvidas em tempo real.'
  },
  {
    question: 'Recebo certificado ao final?',
    answer: 'Sim! Ao concluir a mentoria, você recebe certificado com carga horária completa, reconhecendo sua participação e aprimoramento em emergências pediátricas.'
  },
  {
    question: 'Qual é o nível de conhecimento exigido?',
    answer: 'O programa é estruturado para acolher desde médicos que estão iniciando em emergências pediátricas até profissionais experientes que buscam atualização e refinamento. Começamos do fundamental e evoluímos para casos de alta complexidade.'
  },
  {
    question: 'Terei acesso direto ao Dr. Leonardo?',
    answer: 'Sim! Durante as aulas ao vivo, você poderá fazer perguntas diretamente. Além disso, há um grupo exclusivo da turma onde você pode tirar dúvidas e o Dr. Leonardo participa ativamente.'
  },
  {
    question: 'Quais materiais estão inclusos?',
    answer: 'Você recebe protocolos atualizados, algoritmos de atendimento, checklists práticos, slides das aulas, artigos científicos relevantes e acesso ao grupo exclusivo de alunos.'
  },
  {
    question: 'Como funciona o investimento?',
    answer: 'O investimento e as condições de pagamento são apresentados em conversa individual com o Dr. Leonardo. Assim podemos entender seu perfil e oferecer as melhores condições. Entre em contato pelo WhatsApp para saber mais.'
  },
  {
    question: 'Há garantia de satisfação?',
    answer: 'Sim! Se nas primeiras 4 semanas você sentir que o programa não está alinhado com suas expectativas, devolvemos 100% do investimento, sem burocracia.'
  },
  {
    question: 'Quando começa a próxima turma?',
    answer: 'Temos turmas iniciando ao longo do ano. Entre em contato pelo WhatsApp para saber a data de início da próxima turma e garantir sua vaga antes do esgotamento das 20 vagas disponíveis.'
  },
  {
    question: 'Posso parcelar o investimento?',
    answer: 'Sim! Oferecemos condições especiais de parcelamento. Os detalhes são apresentados na conversa individual com o Dr. Leonardo, onde podemos adequar às suas necessidades.'
  },
  {
    question: 'Esta mentoria é reconhecida por órgãos oficiais?',
    answer: 'O certificado é de curso livre de atualização profissional. O diferencial está na excelência do conteúdo, na experiência prática compartilhada e no networking com médicos de elite. Muitos alunos utilizam o aprendizado para prestar concursos e melhorar sua prática diária.'
  }
];

export const FAQ = () => {
  const sectionRef = useScrollTracking('FAQ');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (openIndex !== index) {
      trackFAQClick(faqs[index].question, index);
    }
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px]"></div>
      </div>
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-black/60 rounded-full text-neon-green text-sm font-bold mb-6 border border-neon-green/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,136,0.15)] transition-all duration-300">
            <HelpCircle className="w-4 h-4" />
            PERGUNTAS FREQUENTES
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Tire Suas
            <span className="block text-neon-green mt-2 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">Últimas Dúvidas</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400">
            Respostas claras para as principais questões sobre a mentoria
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-neon-green/20 overflow-hidden shadow-[0_0_20px_rgba(0,255,136,0.05)] hover:shadow-[0_0_30px_rgba(0,255,136,0.05)] hover:border-neon-green/40 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-start gap-4 p-6 text-left hover:bg-neon-green/5 transition-colors duration-300"
                >
                  <div className="flex-grow">
                    <h3 className="text-base md:text-lg font-bold text-white pr-4">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-neon-green flex-shrink-0 transition-transform duration-300 mt-0.5 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-400 leading-relaxed bg-neon-green/5 p-4 rounded-lg border border-neon-green/20">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 text-center text-white border border-neon-green/30 shadow-[0_0_40px_rgba(0,255,136,0.05)]">
          <h3 className="text-2xl font-bold mb-3">Ainda tem dúvidas?</h3>
          <p className="text-gray-300 mb-6">
            Entre em contato direto com o Dr. Leonardo pelo WhatsApp
          </p>
          <WhatsAppButton
            location="faq-section"
            message="Olá Dr. Leonardo, tenho algumas dúvidas sobre a mentoria"
          >
            Falar no WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
};
