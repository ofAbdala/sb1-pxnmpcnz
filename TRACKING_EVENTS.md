# Eventos de Rastreamento Implementados

## Visão Geral
Sistema completo de rastreamento com cobertura total de eventos via Facebook Pixel, Conversion API e Google Tag Manager.

## Canais de Rastreamento

### 1. Facebook Pixel (Browser)
- Eventos disparados diretamente no navegador
- Cookies: `_fbp` e `_fbc` para matching

### 2. Facebook Conversion API (Server-Side)
- Todos os eventos também enviados via servidor
- Dados hashados: email, telefone, nome
- IP e User-Agent capturados automaticamente
- Matching com `external_id` (Lead ID)

### 3. Google Tag Manager (dataLayer)
- Todos os eventos enviados para dataLayer
- Permite configurar tags adicionais sem alterar código

---

## Eventos de Página

### PageView
- **Quando**: Carregamento inicial da página
- **Dados**: Nome do conteúdo
- **Valor**: N/A

### ViewContent
- **Quando**: Visualização de conteúdo específico
- **Dados**: Tipo e categoria do conteúdo
- **Valor**: N/A

---

## Eventos de Scroll e Engajamento

### ScrollDepth
- **Quando**: 25%, 50%, 75%, 100% da página
- **Dados**: Porcentagem de scroll
- **Valor**: N/A
- **Uso**: Medir engajamento com conteúdo

### TimeOnPage
- **Quando**: 30s, 60s, 120s, 300s
- **Dados**: Tempo em segundos
- **Valor**: N/A
- **Uso**: Criar audiências de usuários engajados

### SectionView
- **Quando**: Seção entra no viewport
- **Dados**: Nome da seção
- **Valor**: N/A
- **Seções rastreadas**: Hero, FAQ, Testimonials, etc.

---

## Eventos de Interação

### ButtonClick
- **Quando**: Clique em qualquer CTA
- **Dados**: Nome do botão, localização
- **Valor**: N/A
- **Botões rastreados**:
  - "QUERO MINHA VAGA AGORA"
  - "Garantir Minha Vaga Agora"
  - "Quero fazer parte deste grupo seleto"
  - Botão flutuante WhatsApp

### FAQClick
- **Quando**: Clique para expandir pergunta
- **Dados**: Pergunta, índice
- **Valor**: N/A
- **Uso**: Identificar dúvidas mais comuns

---

## Eventos de Formulário

### 1. FormView
- **Quando**: Modal de captura abre
- **Dados**: Localização do CTA clicado
- **Valor**: N/A
- **Pixel**: ViewContent (content_type: lead_form)
- **GTM**: form_view

### 2. FormStart
- **Quando**: Usuário clica no primeiro campo
- **Dados**: Localização
- **Valor**: N/A
- **Uso**: Taxa de início de formulário

### 3. FormFieldInteraction
- **Quando**: Focus em cada campo
- **Dados**: Nome do campo (name, email, phone, verification_code)
- **Valor**: N/A
- **Uso**: Identificar campos problemáticos

### 4. FormValidationError
- **Quando**: Erro de validação
- **Dados**: Campo, mensagem de erro
- **Valor**: N/A
- **Erros rastreados**:
  - Nome inválido
  - Email inválido
  - Telefone inválido

### 5. CompleteRegistration
- **Quando**: Formulário submetido com sucesso
- **Dados**: Email (hashed), nome (hashed), telefone (hashed)
- **Valor**: N/A
- **Pixel**: CompleteRegistration (evento padrão)
- **Status**: pending_verification

---

## Eventos de Verificação

### 6. VerificationCodeRequested
- **Quando**: Código de verificação solicitado
- **Dados**: Email, nome, telefone (todos hashados)
- **Valor**: 0.5 BRL
- **Pixel**: Lead (status: code_requested)
- **Uso**: Medir leads que iniciam verificação

### 7. VerificationCodeEntered
- **Quando**: Usuário digita código completo (6 dígitos)
- **Dados**: Comprimento do código
- **Valor**: N/A

### 8. VerificationSuccess
- **Quando**: Código verificado com sucesso
- **Dados**: Lead ID, dados do lead
- **Valor**: N/A
- **Uso**: Criar audiência de leads verificados

### 9. VerificationError
- **Quando**: Código inválido ou expirado
- **Dados**: Tipo de erro (incomplete_code, invalid_code, expired_code)
- **Valor**: N/A
- **Uso**: Identificar problemas no processo

### 10. ResendVerificationCode
- **Quando**: Usuário clica para reenviar código
- **Dados**: Timestamp
- **Valor**: N/A

---

## Eventos de Lead Qualificado

### 11. QualifiedLead
- **Quando**: Verificação concluída
- **Dados**: Email, nome, telefone, Lead ID (todos hashados)
- **Valor**: 1 BRL
- **Pixel**: Lead (status: qualified)
- **Conversion API**: Enviado com todos os dados
- **Uso**: EVENTO PRINCIPAL para otimização de campanhas

### 12. SubmitApplication
- **Quando**: Código submetido para verificação
- **Dados**: N/A
- **Valor**: N/A
- **Pixel**: SubmitApplication

---

## Eventos de Conversão

### 13. WhatsAppRedirect
- **Quando**: Redirecionamento para WhatsApp
- **Dados**: Localização do CTA, Lead ID, timestamp
- **Valor**: 2 BRL
- **Pixel**: Contact (status: qualified_redirect)
- **Uso**: Medir conversões de leads qualificados
- **Importante**: Maior valor = maior prioridade na otimização

### 14. Contact
- **Quando**: Tentativa de contato
- **Dados**: Método (whatsapp), fonte
- **Valor**: Variável
- **Pixel**: Contact (evento padrão)

---

## Eventos de Modal

### ModalClose
- **Quando**: Usuário fecha modal
- **Dados**: Nome do modal, etapa atual
- **Valor**: N/A
- **Etapas**: form, verification, success
- **Uso**: Taxa de abandono por etapa

---

## Estrutura de Dados

### User Data (Conversion API)
```javascript
{
  em: "hashed_email",           // SHA-256
  ph: "hashed_phone",           // SHA-256
  fn: "hashed_first_name",      // SHA-256
  external_id: "lead_uuid",     // UUID do Supabase
  client_ip_address: "x.x.x.x", // Capturado no servidor
  client_user_agent: "...",     // Capturado no servidor
  fbc: "fb.1.xxx",              // Cookie Facebook Click
  fbp: "fb.1.xxx"               // Cookie Facebook Pixel
}
```

### Custom Data
```javascript
{
  value: 1,                     // Valor da conversão
  currency: "BRL",              // Moeda
  content_name: "...",          // Nome do evento
  content_category: "mentoria", // Categoria
  status: "qualified",          // Status do lead
  // + dados específicos do evento
}
```

---

## Valores de Eventos (para otimização)

1. **WhatsAppRedirect**: 2 BRL (mais valioso)
2. **QualifiedLead**: 1 BRL
3. **VerificationCodeRequested**: 0.5 BRL
4. **Outros eventos**: N/A (sem valor atribuído)

**Estratégia**: Facebook prioriza conversões com maior valor

---

## Funil Completo

```
PageView (Visita inicial)
    ↓
ViewContent + ScrollDepth (Engajamento)
    ↓
ButtonClick (Interesse)
    ↓
FormView (Abertura do modal)
    ↓
FormStart (Início do preenchimento)
    ↓
FormFieldInteraction x3 (Preenchimento)
    ↓
CompleteRegistration (Dados enviados)
    ↓
VerificationCodeRequested (Código solicitado) [0.5 BRL]
    ↓
VerificationCodeEntered (Código digitado)
    ↓
VerificationSuccess (Email verificado)
    ↓
QualifiedLead (Lead qualificado) [1 BRL]
    ↓
WhatsAppRedirect (Conversão final) [2 BRL]
```

---

## Audiências Recomendadas (Facebook Ads)

### 1. Top of Funnel
- **ScrollDepth** >= 50%
- **TimeOnPage** >= 60s
- Sem FormView

### 2. Middle of Funnel
- **FormView** + **FormStart**
- Sem CompleteRegistration

### 3. Bottom of Funnel (Alta Intenção)
- **CompleteRegistration**
- Sem QualifiedLead

### 4. Leads Qualificados
- **QualifiedLead**
- Sem WhatsAppRedirect

### 5. Conversões
- **WhatsAppRedirect**

---

## Otimização de Campanhas

### Evento de Conversão Recomendado
**QualifiedLead** (valor: 1 BRL)

**Por quê?**
- Volume suficiente (50+ conversões/semana recomendado)
- Alta qualidade (email verificado)
- Ainda dentro do funil (não depende de ação externa)
- Dados ricos para matching

### Evento de Backup
**WhatsAppRedirect** (valor: 2 BRL)

**Quando usar?**
- Campanha já madura (100+ conversões/semana)
- Foco em conversões finais
- Remarketing para leads qualificados

---

## Depuração

### Facebook Events Manager
1. Teste de eventos em tempo real
2. Verificar matching entre Pixel e API
3. Score de qualidade dos eventos

### Google Tag Manager
1. Preview mode para testar eventos
2. Debug console para dataLayer
3. Verificar disparo correto das tags

### Console do Navegador
Todos os eventos importantes logam no console em desenvolvimento.

---

## Próximos Passos

1. **Configurar Pixel no Facebook Ads**
   - Verificar domínio
   - Configurar eventos de conversão
   - Testar Conversion API

2. **Criar Audiências Personalizadas**
   - Baseadas nos eventos acima
   - Testes A/B com diferentes audiências

3. **Configurar Campanhas de Conversão**
   - Otimizar para QualifiedLead
   - Budget mínimo: R$ 200/dia
   - Período de aprendizado: 7 dias

4. **Monitorar e Otimizar**
   - CPL (Custo por Lead)
   - Taxa de conversão por etapa
   - ROI por fonte de tráfego
