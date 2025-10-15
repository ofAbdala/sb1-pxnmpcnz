import { useState } from 'react';
import { ChevronDown, Heart, Stethoscope, Brain, Siren, FlaskConical, BookOpen } from 'lucide-react';

const modules = [
  {
    icon: Heart,
    title: 'Módulo 1: Reanimação Cardiopulmonar',
    duration: '8 semanas',
    topics: [
      'RCP neonatal seguindo diretrizes AHA',
      'RCP pediátrica básica e avançada',
      'Manejo de via aérea em PCR',
      'Drogas vasoativas e antiarrítmicas',
      'Pós-reanimação e cuidados intensivos',
      'Simulação de cenários reais'
    ]
  },
  {
    icon: Stethoscope,
    title: 'Módulo 2: Emergências Respiratórias',
    duration: '6 semanas',
    topics: [
      'Insuficiência respiratória aguda',
      'Manejo de vias aéreas difíceis',
      'Técnicas de intubação pediátrica',
      'Ventilação mecânica invasiva e não-invasiva',
      'Asma grave e bronquiolite',
      'Corpo estranho em vias aéreas'
    ]
  },
  {
    icon: Brain,
    title: 'Módulo 3: Emergências Neurológicas',
    duration: '6 semanas',
    topics: [
      'Status epilepticus e convulsões febris',
      'Traumatismo cranioencefálico',
      'Rebaixamento do nível de consciência',
      'Hipertensão intracraniana',
      'Meningites e encefalites',
      'AVC pediátrico'
    ]
  },
  {
    icon: Siren,
    title: 'Módulo 4: Choque e Instabilidade',
    duration: '8 semanas',
    topics: [
      'Reconhecimento precoce de choque',
      'Choque hipovolêmico e reposição volêmica',
      'Choque séptico e bundle de sepse',
      'Choque cardiogênico e distributivo',
      'Uso racional de drogas vasoativas',
      'Monitorização hemodinâmica avançada'
    ]
  },
  {
    icon: FlaskConical,
    title: 'Módulo 5: Intoxicações e Trauma',
    duration: '6 semanas',
    topics: [
      'Abordagem sistemática do politrauma',
      'ATLS adaptado para pediatria',
      'Intoxicações exógenas comuns',
      'Antídotos e medidas de suporte',
      'Trauma craniano e abdominal',
      'Lesões torácicas em crianças'
    ]
  },
  {
    icon: BookOpen,
    title: 'Módulo 6: Casos Complexos e Integração',
    duration: '18 semanas',
    topics: [
      'Discussão de casos reais complexos',
      'Emergências metabólicas',
      'Distúrbios hidroeletrolíticos graves',
      'Anafilaxia e reações alérgicas',
      'Arritmias e cardiopatias descompensadas',
      'Integração de todos os módulos',
      'Simulações de alta complexidade',
      'Comunicação com família em momentos críticos'
    ]
  }
];

export const Curriculum = () => {
  const [openModule, setOpenModule] = useState<number | null>(0);

  const toggleModule = (index: number) => {
    setOpenModule(openModule === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Grade Curricular
            <span className="block text-blue-900 mt-2">Completa e Estruturada</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
            52 semanas de conteúdo progressivo baseado em evidências e protocolos internacionais
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {modules.map((module, index) => {
            const Icon = module.icon;
            const isOpen = openModule === index;

            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <button
                  onClick={() => toggleModule(index)}
                  className="w-full flex items-center gap-4 p-6 text-left hover:bg-slate-50 transition-colors duration-300"
                >
                  <div className="bg-blue-900/10 p-3 rounded-lg flex-shrink-0">
                    <Icon className="w-6 h-6 text-blue-900" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">
                      {module.title}
                    </h3>
                    <p className="text-sm text-slate-600">{module.duration}</p>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 pt-2">
                    <ul className="space-y-3 bg-slate-50 p-6 rounded-lg">
                      {module.topics.map((topic, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-green-600 font-bold flex-shrink-0 mt-1">✓</span>
                          <span className="text-slate-700 leading-relaxed">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-blue-50 rounded-2xl p-8 md:p-12 border border-amber-200">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 text-center">
            Bônus Exclusivos Inclusos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">📚</div>
              <p className="font-semibold text-slate-900 mb-1">Protocolos</p>
              <p className="text-sm text-slate-600">PDFs com todos os algoritmos</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🎯</div>
              <p className="font-semibold text-slate-900 mb-1">Checklists</p>
              <p className="text-sm text-slate-600">Ferramentas práticas</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">👥</div>
              <p className="font-semibold text-slate-900 mb-1">Grupo VIP</p>
              <p className="text-sm text-slate-600">Network exclusivo</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🎥</div>
              <p className="font-semibold text-slate-900 mb-1">Gravações</p>
              <p className="text-sm text-slate-600">Acesso ilimitado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
