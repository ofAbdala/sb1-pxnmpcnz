import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useScrollTracking } from '../hooks/useScrollTracking';

const testimonials = [
  {
    name: 'Dra. Mariana Costa',
    specialty: 'Pediatra',
    experience: '5 anos de experiência',
    text: 'A mentoria transformou completamente minha prática em emergências. Hoje me sinto preparada para qualquer situação crítica e sou referência no meu hospital. O Dr. Leonardo ensina de forma prática e objetiva.',
    result: 'Promovida a coordenadora do setor de emergência pediátrica'
  },
  {
    name: 'Dr. Rafael Mendes',
    specialty: 'Emergencista',
    experience: '5 anos de experiência',
    text: 'Participar desta mentoria foi a melhor decisão da minha carreira. Os protocolos, a experiência compartilhada e os casos reais fizeram toda a diferença. Minha confiança no atendimento de crianças graves aumentou exponencialmente.',
    result: 'Reduziu tempo de atendimento em 40% com protocolos aprendidos'
  },
  {
    name: 'Dra. Ana Paula Ferreira',
    specialty: 'Intensivista Pediátrica',
    experience: '5 anos de experiência',
    text: 'O nível de profundidade do conteúdo e a didática do Dr. Leonardo são impressionantes. Cada aula era uma masterclass. Aprendi em 1 ano o que levaria 5 anos na prática. Recomendo sem ressalvas.',
    result: 'Assumiu UTI pediátrica de hospital de grande porte'
  },
  {
    name: 'Dr. Carlos Eduardo Santos',
    specialty: 'Pediatra e Emergencista',
    experience: '5 anos de experiência',
    text: 'A mentoria superou todas as minhas expectativas. Não é apenas teoria, são anos de experiência condensados em um programa estruturado. Os protocolos e algoritmos são aplicáveis imediatamente no dia a dia.',
    result: 'Abriu unidade de emergência pediátrica em hospital regional'
  }
];

export const Testimonials = () => {
  const sectionRef = useScrollTracking('Testimonials');
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px]"></div>
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Resultados de Quem
            <span className="block text-neon-green mt-2 [text-shadow:0_0_30px_rgba(0,255,136,0.05)]">Já Fez a Transformação</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Médicos que elevaram sua prática ao mais alto nível de excelência
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-[0_0_40px_rgba(0,255,136,0.05)] p-8 md:p-12 border border-neon-green/30">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-neon-green fill-neon-green" />
              ))}
            </div>

            <div className="mb-8">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed italic mb-6">
                "{current.text}"
              </p>
              <div className="bg-neon-green/10 border border-neon-green/30 rounded-lg p-4">
                <p className="text-neon-green font-semibold text-sm md:text-base">
                  📊 Resultado: {current.result}
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-4 pt-6 border-t border-neon-green/20">
              <div className="bg-neon-green/20 w-16 h-16 rounded-full flex items-center justify-center text-neon-green font-bold text-xl flex-shrink-0 border border-neon-green/40">
                {current.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-grow">
                <h4 className="font-bold text-white text-lg">{current.name}</h4>
                <p className="text-neon-green font-medium">{current.specialty}</p>
                <p className="text-gray-400 text-sm">{current.experience}</p>
              </div>
            </div>
          </div>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 bg-neon-green/10 hover:bg-neon-green/20 rounded-full p-3 shadow-[0_0_20px_rgba(0,255,136,0.15)] border border-neon-green/30 transition-all duration-300"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft className="w-6 h-6 text-neon-green" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 bg-neon-green/10 hover:bg-neon-green/20 rounded-full p-3 shadow-[0_0_20px_rgba(0,255,136,0.15)] border border-neon-green/30 transition-all duration-300"
            aria-label="Próximo depoimento"
          >
            <ChevronRight className="w-6 h-6 text-neon-green" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-neon-green w-8 shadow-[0_0_10px_rgba(0,255,136,0.25)]' : 'bg-gray-600'
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 md:gap-8 mt-16 max-w-2xl mx-auto">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-neon-green mb-2 [text-shadow:0_0_20px_rgba(0,255,136,0.25)]">98%</p>
            <p className="text-gray-400 text-sm">Satisfação</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-neon-green mb-2 [text-shadow:0_0_20px_rgba(0,255,136,0.25)]">4.9</p>
            <p className="text-gray-400 text-sm">Avaliação Média</p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
