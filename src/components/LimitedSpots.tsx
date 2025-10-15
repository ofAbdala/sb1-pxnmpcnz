import { Clock, Users, TrendingUp, Award } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

export const LimitedSpots = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 rounded-full text-amber-300 text-sm font-medium mb-6 border border-amber-500/30 animate-pulse">
            <Clock className="w-4 h-4" />
            Vagas Limitadas
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Grupos Exclusivos de
            <span className="block text-amber-300 mt-2">Apenas 20 Médicos por Turma</span>
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Para garantir a excelência do ensino e atenção individualizada, limitamos rigorosamente o número de participantes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
            <Users className="w-10 h-10 text-amber-300 mx-auto mb-3" />
            <p className="text-3xl font-bold mb-2">20</p>
            <p className="text-blue-100 text-sm">Médicos por turma</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
            <TrendingUp className="w-10 h-10 text-amber-300 mx-auto mb-3" />
            <p className="text-3xl font-bold mb-2">98%</p>
            <p className="text-blue-100 text-sm">Taxa de conclusão</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
            <Award className="w-10 h-10 text-amber-300 mx-auto mb-3" />
            <p className="text-3xl font-bold mb-2">15</p>
            <p className="text-blue-100 text-sm">Turmas formadas</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
            <Clock className="w-10 h-10 text-amber-300 mx-auto mb-3" />
            <p className="text-3xl font-bold mb-2">52h</p>
            <p className="text-blue-100 text-sm">Ao vivo com mentor</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-white/20 mb-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            Por Que Grupos Pequenos?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-amber-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💬</span>
              </div>
              <h4 className="font-bold mb-2">Interação Direta</h4>
              <p className="text-blue-100 text-sm">
                Todos têm voz ativa e podem tirar dúvidas diretamente com o Dr. Leonardo
              </p>
            </div>
            <div className="text-center">
              <div className="bg-amber-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h4 className="font-bold mb-2">Atenção Personalizada</h4>
              <p className="text-blue-100 text-sm">
                Acompanhamento individual da evolução de cada médico
              </p>
            </div>
            <div className="text-center">
              <div className="bg-amber-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h4 className="font-bold mb-2">Network de Elite</h4>
              <p className="text-blue-100 text-sm">
                Conexões profundas com médicos de mesmo nível de excelência
              </p>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 mb-8">
            <p className="text-center text-lg">
              <span className="font-bold text-amber-300">Nova turma iniciando em breve.</span>
              <span className="text-blue-100"> Após preencher as 20 vagas, próxima turma apenas em 6 meses.</span>
            </p>
          </div>

          <div className="text-center">
            <WhatsAppButton
              location="limited-spots"
              message="Olá Dr. Leonardo, quero garantir minha vaga na próxima turma"
              className="w-full md:w-auto"
            >
              Garantir Minha Vaga Agora
            </WhatsAppButton>
            <p className="text-blue-200 text-sm mt-4">
              Após clicar, você será direcionado para conversa individual com Dr. Leonardo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
