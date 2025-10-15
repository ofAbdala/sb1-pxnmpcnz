import { Mail, Instagram, Linkedin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 md:py-16 px-4 border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-neon-green">
              Dr. Leonardo Abdala
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Mentoria de excelência em emergências pediátricas para médicos comprometidos com o mais alto padrão de atendimento.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-400">
                <span>📱</span>
                <span>+55 18 99743-2219</span>
              </div>
              <a
                href="mailto:contato@drleonardoabdala.com.br"
                className="flex items-center gap-2 text-gray-400 hover:text-neon-green transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                <span>contato@drleonardoabdala.com.br</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Siga nas Redes</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/drleonardoabdala"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-900 border border-neon-green/30 hover:bg-neon-green hover:text-black w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(0,255,136,0.25)]"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/drleonardoabdala"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-900 border border-neon-green/30 hover:bg-neon-green hover:text-black w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(0,255,136,0.25)]"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neon-green/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Dr. Leonardo Abdala. Todos os direitos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-gray-400 text-sm">
              <Link to="/politica-de-privacidade" className="hover:text-neon-green transition-colors duration-300">
                Política de Privacidade
              </Link>
              <span className="hidden md:inline">•</span>
              <Link to="/termos-de-uso" className="hover:text-neon-green transition-colors duration-300">
                Termos de Uso
              </Link>
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center mt-6 flex items-center justify-center gap-2">
            Feito com <Heart className="w-3 h-3 text-neon-green fill-neon-green" /> para salvar vidas
          </p>
        </div>
      </div>
    </footer>
  );
};
