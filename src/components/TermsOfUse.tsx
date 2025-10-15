import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Mail, Phone } from 'lucide-react';

export const TermsOfUse = () => {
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
          <FileText className="w-8 h-8 text-neon-green" />
          <h1 className="text-3xl md:text-4xl font-bold text-neon-green">
            Termos de Uso
          </h1>
        </div>

        <p className="text-gray-400 mb-8">
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Aceitação dos Termos</h2>
            <p className="mb-4">
              Bem-vindo ao site do Dr. Leonardo Abdala. Ao acessar e usar este site, você concorda em cumprir e estar
              vinculado aos seguintes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deverá
              utilizar nosso site ou serviços.
            </p>
            <p>
              Estes Termos de Uso regem seu acesso e uso do site, bem como qualquer conteúdo, funcionalidade e serviços
              oferecidos através deste site, incluindo informações sobre a mentoria em emergências pediátricas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Sobre os Serviços</h2>
            <p className="mb-4">
              Este site apresenta informações sobre o programa de mentoria em emergências pediátricas oferecido pelo
              Dr. Leonardo Abdala, médico especialista em pediatria e emergências pediátricas.
            </p>
            <p>
              Os serviços de mentoria são destinados exclusivamente a profissionais médicos devidamente registrados e
              habilitados em seus respectivos conselhos profissionais. O programa tem finalidade educacional e de
              desenvolvimento profissional.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Elegibilidade</h2>
            <p className="mb-3">Para utilizar nossos serviços, você deve:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Ter pelo menos 18 anos de idade</li>
              <li>Ser médico ou profissional de saúde devidamente habilitado</li>
              <li>Estar legalmente autorizado a exercer a medicina em sua jurisdição</li>
              <li>Fornecer informações verdadeiras, precisas e completas</li>
              <li>Manter suas informações atualizadas</li>
              <li>Não estar suspenso ou impedido de exercer a profissão médica</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Registro e Conta</h2>
            <p className="mb-3">
              Ao se registrar para receber informações ou participar da mentoria, você concorda em:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Fornecer informações precisas e atualizadas</li>
              <li>Manter a confidencialidade de suas credenciais de acesso</li>
              <li>Notificar-nos imediatamente sobre qualquer uso não autorizado de sua conta</li>
              <li>Ser responsável por todas as atividades que ocorrem em sua conta</li>
              <li>Não criar múltiplas contas ou usar contas de terceiros</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Uso Aceitável</h2>
            <h3 className="text-xl font-semibold text-neon-green mb-3">5.1. Você Concorda em:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
              <li>Usar o site e os serviços apenas para fins legítimos e educacionais</li>
              <li>Cumprir todas as leis e regulamentos aplicáveis</li>
              <li>Respeitar os direitos de propriedade intelectual</li>
              <li>Não interferir no funcionamento adequado do site</li>
              <li>Não tentar acessar áreas restritas sem autorização</li>
              <li>Manter a confidencialidade de informações sensíveis compartilhadas na mentoria</li>
            </ul>

            <h3 className="text-xl font-semibold text-neon-green mb-3">5.2. Você Não Pode:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Usar o site para qualquer finalidade ilegal ou não autorizada</li>
              <li>Transmitir vírus, malware ou códigos maliciosos</li>
              <li>Fazer engenharia reversa ou tentar extrair o código-fonte do site</li>
              <li>Copiar, reproduzir ou distribuir conteúdo sem autorização prévia por escrito</li>
              <li>Usar bots, scrapers ou ferramentas automatizadas para acessar o site</li>
              <li>Fazer-se passar por outra pessoa ou entidade</li>
              <li>Assediar, intimidar ou prejudicar outros usuários</li>
              <li>Compartilhar materiais da mentoria com pessoas não autorizadas</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Propriedade Intelectual</h2>
            <p className="mb-4">
              Todo o conteúdo deste site, incluindo mas não limitado a textos, gráficos, logos, imagens, vídeos, áudios,
              software e materiais didáticos, é de propriedade exclusiva do Dr. Leonardo Abdala ou de seus licenciadores
              e está protegido pelas leis de direitos autorais e propriedade intelectual brasileiras e internacionais.
            </p>
            <p className="mb-4">
              Você recebe uma licença limitada, não exclusiva, intransferível e revogável para acessar e usar o site e
              os materiais da mentoria apenas para fins pessoais e educacionais.
            </p>
            <p>
              É expressamente proibido copiar, modificar, distribuir, vender, transmitir, publicar ou criar obras derivadas
              do conteúdo sem autorização prévia por escrito.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Conteúdo Gerado pelo Usuário</h2>
            <p className="mb-3">
              Se você enviar, publicar ou compartilhar qualquer conteúdo através do site (comentários, perguntas, feedback),
              você:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Garante que possui todos os direitos necessários sobre o conteúdo</li>
              <li>Concede-nos uma licença mundial, não exclusiva, livre de royalties para usar esse conteúdo</li>
              <li>Concorda que o conteúdo não viola direitos de terceiros</li>
              <li>Autoriza-nos a modificar ou remover o conteúdo se necessário</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Isenção de Responsabilidade Médica</h2>
            <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-6 my-4">
              <p className="mb-3 text-yellow-200 font-semibold">AVISO IMPORTANTE:</p>
              <p className="mb-3">
                O conteúdo deste site e da mentoria é fornecido apenas para fins educacionais e de desenvolvimento
                profissional. As informações apresentadas não constituem aconselhamento médico específico para casos
                individuais.
              </p>
              <p className="mb-3">
                A mentoria não substitui a formação médica formal, residência ou certificações profissionais. Você é
                totalmente responsável por suas decisões clínicas e deve sempre exercer seu julgamento profissional
                independente.
              </p>
              <p>
                Em situações de emergência real, sempre siga os protocolos estabelecidos por sua instituição e consulte
                colegas quando apropriado. O Dr. Leonardo Abdala não assume responsabilidade por decisões clínicas
                tomadas com base nas informações fornecidas na mentoria.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Limitação de Responsabilidade</h2>
            <p className="mb-4">
              Na extensão máxima permitida por lei, o Dr. Leonardo Abdala não será responsável por quaisquer danos
              diretos, indiretos, incidentais, especiais, consequenciais ou punitivos resultantes de:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Uso ou impossibilidade de usar o site ou os serviços</li>
              <li>Erros, omissões ou imprecisões no conteúdo</li>
              <li>Acesso não autorizado a seus dados ou transmissões</li>
              <li>Interrupções ou cessação do site</li>
              <li>Decisões clínicas baseadas no conteúdo da mentoria</li>
              <li>Ações ou inações de terceiros relacionadas ao uso do site</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Indenização</h2>
            <p>
              Você concorda em indenizar, defender e isentar o Dr. Leonardo Abdala, seus afiliados, funcionários e
              parceiros de quaisquer reivindicações, responsabilidades, danos, perdas e despesas (incluindo honorários
              advocatícios) decorrentes de sua violação destes Termos de Uso ou uso inadequado do site e serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Pagamentos e Reembolsos</h2>
            <p className="mb-4">
              Os termos específicos de pagamento, incluindo valores, formas de pagamento e políticas de reembolso para
              a mentoria, serão fornecidos separadamente no momento da contratação do serviço.
            </p>
            <p>
              Todos os pagamentos estão sujeitos aos termos acordados no momento da inscrição. As políticas de cancelamento
              e reembolso serão claramente comunicadas antes da confirmação do pagamento.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">12. Rescisão</h2>
            <p className="mb-3">
              Reservamo-nos o direito de suspender ou encerrar seu acesso ao site e aos serviços, a qualquer momento,
              sem aviso prévio, se você violar estes Termos de Uso ou se considerarmos que seu uso é prejudicial aos
              nossos interesses ou de outros usuários.
            </p>
            <p>
              Você pode descontinuar o uso do site a qualquer momento. As seções destes Termos que por sua natureza
              devem sobreviver à rescisão permanecerão em vigor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">13. Links para Sites de Terceiros</h2>
            <p>
              Este site pode conter links para sites de terceiros (como WhatsApp, Instagram, LinkedIn) que não são
              operados ou controlados por nós. Não somos responsáveis pelo conteúdo, políticas de privacidade ou
              práticas de sites de terceiros. O acesso a esses sites é por sua conta e risco.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">14. Modificações dos Termos</h2>
            <p className="mb-4">
              Reservamos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor
              imediatamente após a publicação no site. Seu uso continuado do site após as alterações constitui aceitação
              dos novos termos.
            </p>
            <p>
              Recomendamos que você revise estes Termos periodicamente. A data da última atualização será sempre indicada
              no topo desta página.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">15. Disponibilidade do Site</h2>
            <p>
              Embora nos esforcemos para manter o site disponível 24/7, não garantimos que o site estará sempre acessível
              ou livre de erros. Podemos suspender, retirar ou restringir a disponibilidade de todo ou parte do site por
              motivos comerciais e operacionais.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">16. Lei Aplicável e Jurisdição</h2>
            <p className="mb-4">
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, sem consideração a conflitos
              de disposições legais.
            </p>
            <p>
              Qualquer disputa relacionada a estes Termos será resolvida exclusivamente pelos tribunais competentes do
              Brasil, renunciando as partes a qualquer outro foro, por mais privilegiado que seja.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">17. Disposições Gerais</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Integralidade:</strong> Estes Termos constituem o acordo completo entre você e o Dr. Leonardo Abdala</li>
              <li><strong>Divisibilidade:</strong> Se qualquer disposição for considerada inválida, as demais permanecerão em vigor</li>
              <li><strong>Renúncia:</strong> Nossa falha em fazer valer qualquer direito não constitui renúncia a esse direito</li>
              <li><strong>Cessão:</strong> Você não pode transferir seus direitos sob estes Termos sem nossa autorização</li>
              <li><strong>Idioma:</strong> Em caso de conflito entre versões em diferentes idiomas, a versão em português prevalecerá</li>
            </ul>
          </section>

          <section className="bg-gray-900/50 border border-neon-green/20 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-4">18. Contato</h2>
            <p className="mb-4">
              Se você tiver dúvidas sobre estes Termos de Uso ou precisar de esclarecimentos adicionais, entre em contato conosco:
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
              <strong>Responsável:</strong> Dr. Leonardo Abdala
            </p>
          </section>

          <section className="border-t border-neon-green/20 pt-8">
            <p className="text-gray-400 text-sm">
              Ao utilizar este site, você reconhece que leu, entendeu e concordou em estar vinculado a estes Termos de Uso.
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
