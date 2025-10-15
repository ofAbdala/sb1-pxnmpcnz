import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Mail, Phone } from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-black text-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-neon-green hover:text-neon-green/80 transition-colors duration-300 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span>Voltar ao Início</span>
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-8 h-8 text-neon-green" />
          <h1 className="text-3xl md:text-4xl font-bold text-neon-green">
            Política de Privacidade
          </h1>
        </div>

        <p className="text-gray-400 mb-8">
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introdução</h2>
            <p className="mb-4">
              Esta Política de Privacidade descreve como o Dr. Leonardo Abdala ("nós", "nosso" ou "nos") coleta, usa, armazena e protege suas informações pessoais quando você visita nosso site e utiliza nossos serviços de mentoria em emergências pediátricas.
            </p>
            <p>
              Estamos comprometidos em proteger sua privacidade e em cumprir a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e demais legislações aplicáveis sobre proteção de dados pessoais.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Dados Coletados</h2>
            <p className="mb-3">Coletamos os seguintes tipos de informações:</p>

            <h3 className="text-xl font-semibold text-neon-green mb-3 mt-4">2.1. Dados Fornecidos por Você</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Nome completo:</strong> para identificação e comunicação personalizada</li>
              <li><strong>Endereço de e-mail:</strong> para envio de comunicações, verificações e conteúdos</li>
              <li><strong>Número de telefone:</strong> para contato via WhatsApp e comunicação direta</li>
              <li><strong>Informações profissionais:</strong> quando você compartilha detalhes sobre sua prática médica</li>
            </ul>

            <h3 className="text-xl font-semibold text-neon-green mb-3 mt-4">2.2. Dados Coletados Automaticamente</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Informações de navegação:</strong> páginas visitadas, tempo de permanência, cliques</li>
              <li><strong>Dados técnicos:</strong> endereço IP, tipo de navegador, sistema operacional, dispositivo</li>
              <li><strong>Cookies e tecnologias similares:</strong> para melhorar sua experiência no site</li>
              <li><strong>Dados de interação:</strong> scroll depth, eventos de engajamento, conversões</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Como Usamos Seus Dados</h2>
            <p className="mb-3">Utilizamos suas informações pessoais para:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Fornecer informações sobre nossa mentoria em emergências pediátricas</li>
              <li>Processar sua inscrição e participação na mentoria</li>
              <li>Enviar comunicações sobre o programa, incluindo e-mails de verificação</li>
              <li>Responder suas dúvidas e fornecer suporte ao cliente</li>
              <li>Melhorar nossos serviços e experiência do usuário</li>
              <li>Realizar análises estatísticas e de marketing</li>
              <li>Cumprir obrigações legais e regulatórias</li>
              <li>Enviar conteúdos educacionais e materiais promocionais (com seu consentimento)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Base Legal para Processamento</h2>
            <p className="mb-3">Processamos seus dados pessoais com base em:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Consentimento:</strong> quando você fornece seus dados voluntariamente através de formulários</li>
              <li><strong>Execução de contrato:</strong> para fornecer os serviços de mentoria solicitados</li>
              <li><strong>Legítimo interesse:</strong> para melhorar nossos serviços e realizar marketing direto</li>
              <li><strong>Cumprimento de obrigação legal:</strong> quando exigido por lei</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Compartilhamento de Dados</h2>
            <p className="mb-3">Seus dados podem ser compartilhados com:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Provedores de serviços:</strong> empresas que nos auxiliam a operar nosso site e serviços (Supabase para banco de dados, serviços de e-mail)</li>
              <li><strong>Plataformas de marketing:</strong> Facebook/Meta para remarketing e análise de conversões via Facebook Pixel</li>
              <li><strong>WhatsApp:</strong> quando você inicia uma conversa conosco através do botão de WhatsApp</li>
              <li><strong>Autoridades legais:</strong> quando exigido por lei ou para proteger nossos direitos</li>
            </ul>
            <p className="mt-3">
              Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing sem seu consentimento explícito.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Cookies e Tecnologias de Rastreamento</h2>
            <p className="mb-3">
              Utilizamos cookies e tecnologias similares para melhorar sua experiência. Nosso site usa:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Cookies essenciais:</strong> necessários para o funcionamento básico do site</li>
              <li><strong>Cookies analíticos:</strong> para entender como você usa nosso site</li>
              <li><strong>Facebook Pixel:</strong> para rastrear conversões e otimizar campanhas publicitárias</li>
              <li><strong>Cookies de marketing:</strong> para personalizar anúncios e medir eficácia</li>
            </ul>
            <p className="mt-3">
              Você pode controlar cookies através das configurações do seu navegador. Note que desabilitar cookies pode afetar a funcionalidade do site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Armazenamento e Segurança</h2>
            <p className="mb-3">
              Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Criptografia de dados em trânsito (HTTPS/SSL)</li>
              <li>Armazenamento seguro em servidores protegidos (Supabase)</li>
              <li>Controles de acesso rigorosos</li>
              <li>Monitoramento e auditoria regular de sistemas</li>
              <li>Políticas de segurança da informação</li>
            </ul>
            <p className="mt-3">
              Seus dados são armazenados pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por lei.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Seus Direitos (LGPD)</h2>
            <p className="mb-3">
              De acordo com a LGPD, você tem os seguintes direitos em relação aos seus dados pessoais:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Confirmação e acesso:</strong> confirmar se tratamos seus dados e solicitar acesso a eles</li>
              <li><strong>Correção:</strong> solicitar a correção de dados incompletos, inexatos ou desatualizados</li>
              <li><strong>Anonimização, bloqueio ou eliminação:</strong> de dados desnecessários ou tratados em desconformidade</li>
              <li><strong>Portabilidade:</strong> solicitar a transferência de seus dados a outro fornecedor</li>
              <li><strong>Eliminação:</strong> solicitar a exclusão de dados tratados com seu consentimento</li>
              <li><strong>Informação:</strong> sobre entidades públicas e privadas com as quais compartilhamos dados</li>
              <li><strong>Revogação do consentimento:</strong> retirar seu consentimento a qualquer momento</li>
              <li><strong>Oposição:</strong> opor-se ao tratamento quando não houver base legal adequada</li>
            </ul>
            <p className="mt-4">
              Para exercer seus direitos, entre em contato conosco através dos canais indicados na seção "Contato".
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Retenção de Dados</h2>
            <p>
              Mantemos seus dados pessoais apenas pelo tempo necessário para as finalidades descritas nesta política,
              a menos que um período de retenção mais longo seja exigido ou permitido por lei. Dados de leads não convertidos
              podem ser mantidos por até 5 anos para fins de marketing e análise, salvo solicitação de exclusão.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Transferência Internacional de Dados</h2>
            <p>
              Seus dados podem ser transferidos e armazenados em servidores localizados fora do Brasil. Quando isso ocorrer,
              garantimos que medidas adequadas de proteção sejam implementadas de acordo com a LGPD e que o país de destino
              ofereça nível adequado de proteção de dados.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Menores de Idade</h2>
            <p>
              Nossos serviços são destinados a profissionais médicos adultos. Não coletamos intencionalmente informações
              de menores de 18 anos. Se tomarmos conhecimento de que coletamos dados de um menor, excluiremos essas
              informações imediatamente.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">12. Alterações nesta Política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas ou
              por razões legais. A versão mais recente estará sempre disponível nesta página, com a data da última atualização.
              Recomendamos que você revise esta política regularmente.
            </p>
          </section>

          <section className="bg-gray-900/50 border border-neon-green/20 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-4">13. Contato</h2>
            <p className="mb-4">
              Para exercer seus direitos, esclarecer dúvidas sobre esta Política de Privacidade ou tratar de questões
              relacionadas aos seus dados pessoais, entre em contato conosco:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-neon-green" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">E-mail:</p>
                  <a
                    href="mailto:contato@drleonardoabdala.com.br"
                    className="text-neon-green hover:text-neon-green/80 transition-colors duration-300"
                  >
                    contato@drleonardoabdala.com.br
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-neon-green" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">WhatsApp:</p>
                  <span className="text-white">+55 18 99743-2219</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              <strong>Controlador de Dados:</strong> Dr. Leonardo Abdala
            </p>
          </section>

          <section className="border-t border-neon-green/20 pt-8">
            <p className="text-gray-400 text-sm">
              Ao utilizar nosso site e serviços, você confirma que leu, entendeu e concordou com esta Política de Privacidade.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-neon-green/20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-neon-green hover:text-neon-green/80 transition-colors duration-300 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Voltar ao Início</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
