# ConsultaFácil — Levantamento de Custos Operacionais

**Última atualização:** 2026-12-22  
**Responsável:** Lucas Levingston  
**Status:** Documento consolidado — pendências de configuração identificadas

---

## Visão geral executiva

ConsultaFácil opera com arquitetura monorepo distribuída entre:
- **Backend:** Java 17 + Spring Boot 3.2.0 no Railway (hospedagem + PostgreSQL + Redis)
- **Frontend:** Next.js 14 + TypeScript no Vercel (gratuito)
- **Serviços externos:** 9+ integrações de terceiros para pagamentos, e-mail, telemedicina, IA e observabilidade

**Custo mensal estimado:** R$ 95–193 para ~100 usuários ativos (antes do volume de transações MercadoPago).

---

## Infraestrutura de hospedagem

| Serviço | Uso | Plano atual | Custo (R$/mês) | Status |
|---------|-----|-------------|---|---|
| **Railway API** | Backend Spring Boot 3.2.0 + JVM | Hobby/Starter (confirmado em breve) | ~R$ 25–60 | Ativo |
| **Railway PostgreSQL** | Banco de dados principal (Flyway V58+) | Plugin Railway (incluído) | ~R$ 0–25 | Ativo |
| **Railway Redis** | Cache, rate-limiting, sessões, controle de lockout | Plugin Railway (incluído) | ~R$ 0–15 | Ativo |
| **Vercel Frontend** | Next.js 14 + TypeScript, gerador de API (Orval) | Hobby (free) | R$ 0 | Ativo |

**Observações:**
- Railway oferece $5 de crédito Trial mensal — **verificar se já foi consumido**
- PostgreSQL no Railway: usuário DDL (admin Flyway) + usuário DML (cfapp), ambos configurados via env vars
- HikariCP configurado para Railway: `maximum-pool-size=5`, `minimum-idle=2` (constraints de Hobby)
- Vercel: 100 GB bandwidth/mês, 6.000 build-minutos/mês no Hobby — risco baixo com volume atual

---

## Serviços externos de terceiros

| Serviço | Uso no sistema | Plano atual | Custo (R$/mês) | Dependências críticas | Status |
|---------|---|---|---|---|---|
| **MercadoPago** | Pagamento de assinaturas (planos Professional R$ 79/mês e Clínica R$ 199/mês) + consultas individuais | Standard (por transação) | ~1–5% por pagamento | Webhooks de preapproval para renovação | ✅ Ativo (webhook secret pendente) |
| **AWS SES** | E-mail transacional (confirmação, recuperação de senha, notificações de agendamento) | Pay-per-use (~$0.10/1k) | ~R$ 2–5 | Envio de e-mails para clientes | ⚠️ Desabilitado no Railway (`aws.enabled=false`) |
| **AWS S3** | Upload/armazenamento de fotos de perfil e documentos | Pay-per-use | ~R$ 1–10 | Upload de imagens, exames | ✅ Configurado no código |
| **Google OAuth** | Login social via Google Cloud | Gratuito (dentro de limites) | R$ 0 (10k req/dia) | Autenticação social | ✅ Ativo |
| **Twilio WhatsApp** | Notificações de lembrança + agente IA de triagem | Pay-per-use ($0.0075–$0.015/msg) | ~R$ 15–50 | Notificações críticas via WhatsApp | ⚠️ Credenciais não setadas no Railway |
| **Anthropic Claude API** | Agente de triagem/atendimento via WhatsApp (modelo `claude-haiku-4-5-20251001`) | Pay-per-use (~$0.80–$2.40/M tokens) | ~R$ 10–50 | Respostas de IA no WhatsApp | ⚠️ ANTHROPIC_API_KEY não setada no Railway |
| **CloudAMQP (RabbitMQ)** | Fila de mensagens assíncrona para e-mails e WhatsApp | Free Lemur (1M msg/mês, 1 conexão) | R$ 0 | E-mail assíncrono, enfileiramento | ✅ Ativo; ⚠️ **limite de 1 conexão** |
| **Grafana Cloud** | Observabilidade — tracing OTLP, métricas Prometheus/Mimir | Free tier (50 GB logs, 10k métricas active) | R$ 0 | Logs e tracing de performance | ⚠️ Faro Web SDK presente no frontend, endpoint não confirmado |
| **Daily.co** | SDK de videochamada para telemedicina (`@daily-co/daily-js`, `@daily-co/daily-react`) | Free / Premium (por minuto) | A confirmar | Consultas online (telemedicina) | ⚠️ SDK presente no `package.json`, plano não confirmado |

**Observação crítica — AWS SES:**
- **Free tier:** 62.000 e-mails/mês grátis (não restrito a EC2 — vale para qualquer origem). Após isso: ~$0.10/1.000 e-mails.
- Status: desabilitado em produção no Railway (`aws.enabled=false`)
- **Alternativas a considerar:** Resend (R$ 20–50/mês), SendGrid free tier (100/dia)

---

## Estimativa mensal de custos operacionais

### Cenário: ~100 usuários ativos, ~20 transações MercadoPago/mês

| Serviço | Plano | Custo (R$/mês) | Notas |
|---------|-------|---|---|
| Railway API + PostgreSQL + Redis | Starter | R$ 60 | HikariCP otimizado para Hobby, pode escalar |
| Vercel | Hobby | R$ 0 | 100 GB bandwidth suficiente |
| AWS SES | Pay-per-use | R$ 2–5 | 2k–5k e-mails/mês (confirmação, recuperação, notificações) |
| AWS S3 | Pay-per-use | R$ 3–8 | ~100 MB/mês de uploads (fotos, docs) |
| MercadoPago | % transação | R$ 15–80 | 1–5% por transação; 20 transações × média R$ 100 |
| Twilio WhatsApp | Pay-per-use | R$ 10–30 | ~2k–4k mensagens/mês de notificações |
| Anthropic Claude API | Pay-per-use | R$ 5–15 | ~100k tokens/mês (triagem IA) |
| CloudAMQP | Free Lemur | R$ 0 | Dentro de 1M msg/mês |
| Grafana Cloud | Free tier | R$ 0 | Dentro de 50 GB logs, 10k series |
| Daily.co | A confirmar | A confirmar | Sem uso significativo inicialmente |
| **TOTAL ESTIMADO** | | **R$ 95–193/mês** | Excluindo MercadoPago variável |

**Variabilidade:**
- MercadoPago: custos fluem com volume de transações (planos + consultas)
- Twilio + Claude: escalam com volume de usuários
- AWS S3/SES: escalam com uploads e e-mail de notificação
- CloudAMQP: risco de estourar 1M msg/mês com crescimento (considerar Little Lemur ~R$ 95/mês)

---

## Funcionalidades dependentes de serviços pagos

### Críticas — sem estas, o sistema fica 100% offline

- **Railway PostgreSQL + Redis:** toda a API (autenticação, agenda, agendamentos, assinaturas)
- **Railway API:** backend Spring Boot (sem ele, frontend não conecta)

### Importantes — funcionalidades core prejudicadas

| Funcionalidade | Serviço | Impacto se indisponível |
|---|---|---|
| Checkout de assinatura (planos Professional/Clínica) | MercadoPago | Clientes não conseguem pagar; receita cai a zero |
| Renovação de assinatura (preapproval) | MercadoPago + webhooks | Assinaturas não renovam; clientes perdem acesso |
| Envio de confirmação de cadastro | AWS SES | Usuários não conseguem confirmar e-mail; registro falha |
| Envio de recuperação de senha | AWS SES | Usuários lockados não conseguem resetar senha |
| Notificações de lembrança de consulta | AWS SES + Twilio WhatsApp | Taxa de não-comparecimento sobe |
| Fotos de perfil e documentos | AWS S3 | Perfis de profissionais incompletos |
| Telemedicina (vídeo) | Daily.co | Consultas remotas não funcionam |
| Agente IA de triagem (WhatsApp) | Twilio WhatsApp + Anthropic Claude API | Triagem automatizada cai |

### Importantes — observabilidade

| Funcionalidade | Serviço | Impacto se indisponível |
|---|---|---|
| Logs e tracing de performance | Grafana Cloud | Diagnóstico de bugs mais lento, sem alertas de erro |
| Analytics de produto (sessões, eventos) | Grafana Faro Web SDK | Sem insights de uso do frontend |

---

## Variáveis de ambiente pendentes no Railway

Estas env vars estão configuradas no código mas **não setadas no perfil Railway**:

```
❌ TWILIO_ACCOUNT_SID=
❌ TWILIO_AUTH_TOKEN=
❌ ANTHROPIC_API_KEY=
❌ AWS_ACCESS_KEY_ID=
❌ AWS_SECRET_ACCESS_KEY=
❌ AWS_S3_BUCKET=
❌ AWS_SES_FROM_EMAIL=
❌ MERCADOPAGO_WEBHOOK_SECRET=   # Pendência de segurança (issue #99/#100)
❌ DAILY_CO_API_KEY=   # Se Daily.co for ativado
```

**Consequência:** As funcionalidades correspondentes estão desabilitadas em produção, mesmo com código presente.

**Verificação:** `railway status` ou `railway variables` para listar env vars setadas.

---

## Limites dos planos gratuitos e risco de estourar

| Serviço | Limite free tier | Volume atual | Risco | Ação se estourar |
|---------|---|---|---|---|
| Vercel Hobby | 100 GB bandwidth/mês | ~5–10 GB/mês | Baixo | Atualizar para Pro ($20/mês) |
| CloudAMQP Lemur | 1.000.000 mensagens/mês, 1 conexão | ~100k msg/mês | Médio (conexão única é gargalo) | Little Lemur ($19/mês); configurar Spring AMQP com `spring.rabbitmq.cache.channel.size=1` e `spring.rabbitmq.listener.simple.concurrency=1` para evitar erros de conexão |
| Grafana Cloud Free | 50 GB logs, 10k active series, 50 GB traces | ~2–5 GB/mês | Baixo | Upgrade ou arquivo de logs antigos |
| AWS SES | 62k e-mails/mês (apenas de EC2 AWS) | ~2–5k/mês | Muito baixo, mas cobrado desde 1º | Usar SES ou alternativa (Resend) |
| Google OAuth | 10.000 req/dia | ~100 req/dia | Muito baixo | — |
| Railway Trial | $5 crédito mensal | Desconhecido | Alto — pode estar consumido | Converter para plano pago |

---

## Planos de assinatura — Receita ConsultaFácil

Estes são os planos que o sistema **cobra de seus clientes** (médicos/clínicas):

| Plano | Preço | Funcionalidades |
|-------|-------|---|
| **Gratuito** | R$ 0/mês | Agenda online, perfil, app mobile, até 10 consultas/mês, sem telemedicina |
| **Profissional** | R$ 79/mês | Consultas ilimitadas, telemedicina, analytics, e-mail de confirmação de consulta, sem múltiplos profissionais |
| **Clínica** | R$ 199/mês | Múltiplos profissionais, dashboard admin, recepcionista, telemedicina ilimitada, analytics avançado |

**Modelo de receita:**
- Gratuito: gera volume, sem custo ao profissional
- Professional/Clínica: MercadoPago cobra 1–5% de taxa de transação
- Exemplo: 50 profissionais no plano Profissional → ~R$ 3.950/mês em bruto; após MercadoPago (~R$ 150), receita líquida: ~R$ 3.800/mês

---

## Configuração pendente — Rails deployment

### Checklist de deploy em produção

- [ ] **Railway Trial consumido?** Verificar `railway status` e converter para plano pago se necessário
- [ ] **Env vars críticas setadas no Railway:**
  - [ ] `JWT_SECRET` (produção, 32+ chars aleatórios)
  - [ ] `CORS_ALLOWED_ORIGINS` (domínio do frontend)
  - [ ] `DB_USERNAME` / `DB_PASSWORD` (usuário DML cfapp)
  - [ ] `FLYWAY_DB_USERNAME` / `FLYWAY_DB_PASSWORD` (admin, apenas para Flyway)
  - [ ] `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` (se usando SES/S3)
  - [ ] `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` / `TWILIO_WHATSAPP_FROM`
  - [ ] `ANTHROPIC_API_KEY`
  - [ ] `MERCADOPAGO_ACCESS_TOKEN` / `MERCADOPAGO_WEBHOOK_SECRET`
  - [ ] `DAILY_CO_API_KEY` (se usando telemedicina)
  - [ ] `AWS_SES_FROM_EMAIL` (ou usar alternativa: Resend, SendGrid)
- [ ] **Alertas de custo configurados:**
  - [ ] Railway: budget alarm > $50/mês
  - [ ] AWS: billing alert > $10/mês
- [ ] **Domínio configurado:**
  - [ ] Vercel: custom domain (ex: app.consulta-facil.com)
  - [ ] Railway API: custom domain ou Railway-provided URL (ex: api.railway.app)
- [ ] **SSL/HTTPS ativo em ambos**
- [ ] **Logs centralizados:** verificar que Grafana Faro está recebendo traces do frontend
- [ ] **Monitoramento de erros:** alertas de 5xx no backend via Grafana ou Sentry

---

## Recomendações de otimização

### Curto prazo (< 1 semana)

1. **Confirmar plano Railway:** verificar se Trial ($5) ainda é válido ou se já é pago
2. **Setara `MERCADOPAGO_WEBHOOK_SECRET`** no Railway (bloqueador de segurança, issue #99/#100)
3. **Habilitar AWS SES** no Railway (`aws.enabled=true`) ou usar **Resend** gratuito para 100 e-mails/dia
4. **Testar Twilio WhatsApp** em produção (setando credenciais reais, não sandbox)
5. **Confirmar plano Daily.co** ou desabilitar se não for usar telemedicina

### Médio prazo (1–3 meses)

1. **CloudAMQP upgrade:** monitorar volume de mensagens; se > 500k/mês, considerar Little Lemur ($19/mês)
2. **Grafana alertas:** configurar notificações de erro no Slack ou e-mail
3. **Cache warming:** otimizar Redis para rate-limit e sessões
4. **Vercel CDN:** se banda estourar, considerar CDN para assets estáticos

### Longo prazo (3–12 meses)

1. **Faturamento:** integrar sistema de nota fiscal eletrônica (NFe) se escalar
2. **Conformidade:** auditar conformidade LGPD (dados pessoais em S3/PostgreSQL)
3. **DR/Backups:** confirmar backup automático do PostgreSQL no Railway (daily)
4. **Scaling:** Railway Starter pode atingir limite de conexão DB; planejar Pro ($20/mês) se crescer além de 500 usuários

---

## Responsabilidades

| Tarefa | Responsável | Frequência |
|---|---|---|
| Monitorar custos mensais | Lucas Levingston | Mensal (1º do mês) |
| Verificar alertas Grafana | DevOps / Lucas | Daily (via Slack) |
| Revisar Railway logs | Lucas | Semanal |
| Teste de backup PostgreSQL | Lucas | Mensal |
| Atualizar este documento | Lucas | Trimestral ou após mudança de serviço |

---

## Referências de código

- `api/src/main/resources/application.properties` — configuração base
- `api/src/main/resources/application-railway.properties` — perfil produção
- `api/src/main/resources/db/migration/V*.sql` — schema + dados (Flyway)
- `web/package.json` — dependências de frontend
- `api/build.gradle` — dependências de backend
- Repositório: `LucasLevingston/consulta-facil` (GitHub)

---

## Histórico de mudanças

| Data | Versão | Mudança |
|---|---|---|
| 2026-12-22 | 1.0 | Documento inicial consolidado com todos os serviços, estimativas e pendências |

---

## Anexo: Mapeamento de serviços × código

### Backend (`api/`)

| Serviço | Configuração | Env vars | Status no Railway |
|---|---|---|---|
| Railway PostgreSQL | `application-railway.properties` L14–16 | `PGHOST`, `PGPORT`, `PGDATABASE`, `DB_USERNAME`, `DB_PASSWORD` | ✅ Ativo |
| Railway Redis | `application-railway.properties` L41 | `REDIS_URL` | ✅ Ativo |
| AWS SES | `application.properties` L73 | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_SES_FROM_EMAIL` | ⚠️ Desabilitado (`aws.enabled=false`) |
| AWS S3 | `application.properties` L72 | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET` | ✅ Configurado |
| MercadoPago | `application.properties` L88–89 | `MERCADOPAGO_ACCESS_TOKEN`, `MERCADOPAGO_WEBHOOK_SECRET` | ⚠️ Token presente, webhook secret pendente |
| Google OAuth | `application.properties` L83–85 | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | ✅ Ativo |
| Twilio WhatsApp | `application.properties` L96–98 | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM` | ❌ Não setadas no Railway |
| Anthropic Claude API | `application.properties` L92 | `ANTHROPIC_API_KEY` | ❌ Não setada no Railway |
| Daily.co | `application-railway.properties` L71–75 | `DAILY_CO_API_KEY` | ❌ Não setada no Railway |
| CloudAMQP RabbitMQ | `application.properties` L105 | `RABBITMQ_URL` | ✅ Ativo (local); Railway desabilita automaticamente |

### Frontend (`web/`)

| Serviço | Dependência | Status |
|---|---|---|
| Daily.co | `@daily-co/daily-js` (0.87.0), `@daily-co/daily-react` (0.25.2) | ✅ Presente, verificar integração |
| Grafana Faro | `@grafana/faro-web-sdk` (2.7.0), `@grafana/faro-web-tracing` (2.7.0) | ✅ Presente, verificar endpoint real |
| Comunicação com API | Orval + Axios + TanStack Query | ✅ Ativo |

---

**Documento finalizado e pronto para revisão e ação.**
