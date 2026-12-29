import type { Metadata } from "next";
import { LegalContact } from "@/components/legal/LegalContact";
import { LegalSection } from "@/components/legal/LegalSection";
import { getFeatureFlags } from "@/config/features";
import { getLegalInfo } from "@/config/legal";

export const metadata: Metadata = {
	title: "Política de Privacidade",
	description: "Como os dados pessoais são tratados na plataforma, pela LGPD.",
};

export default function PrivacyPolicyPage() {
	const info = getLegalInfo();
	const features = getFeatureFlags();

	return (
		<main className="mx-auto max-w-3xl px-4 py-16">
			<h1 className="text-3xl font-black tracking-tight">
				Política de Privacidade
			</h1>

			<LegalSection title="1. Quem é o responsável">
				<p>
					A plataforma Saúde Fácil é operada por {info.companyName}, CPF/CNPJ{" "}
					{info.cnpj}. Ela é a controladora dos dados de conta e de assinatura.
				</p>
				<p>
					Do prontuário e dos demais dados clínicos, a clínica ou o profissional
					que atende você é o controlador, e a plataforma é operadora: trata
					esses dados em nome dele e conforme as instruções dele.
				</p>
			</LegalSection>

			<LegalSection title="2. Dados tratados">
				<p>
					Cadastro: nome, e-mail, CPF, data de nascimento, gênero, telefone e
					foto. Saúde (dado sensível): informações de saúde, anamneses,
					prontuário, vacinas, exames, receitas e documentos enviados. Uso:
					agendamentos, mensagens e registros de acesso. Pagamentos: valores e
					situação da cobrança. Os dados de cartão são informados ao Mercado
					Pago.
				</p>
			</LegalSection>

			<LegalSection title="3. Finalidades e bases legais">
				<p>
					Conta e assinatura: criar e manter a conta, agendar e cobrar (execução
					de contrato, art. 7º, V da LGPD) e guardar registros exigidos por lei
					(art. 7º, II).
				</p>
				<p>
					Dados de saúde: tutela da saúde, em procedimento realizado por
					profissionais e serviços de saúde (art. 11, II, f), e cumprimento de
					obrigação legal, como a guarda do prontuário (art. 11, II, a). O
					tratamento desses dados para o atendimento não depende de
					consentimento.
				</p>
			</LegalSection>

			<LegalSection title="4. Com quem os dados são compartilhados">
				<p>Não vendemos dados. Eles passam por estes fornecedores:</p>
				<ul className="list-disc space-y-1 pl-5">
					<li>
						{info.hostingProvider}: servidor da aplicação e banco de dados.
					</li>
					<li>
						Cloudflare R2: armazenamento de fotos, exames e documentos, fora do
						Brasil.
					</li>
					<li>{info.emailProvider}: envio de e-mails por SMTP.</li>
					<li>Mercado Pago: processamento de pagamentos.</li>
					<li>Google: login com conta Google e links de Google Meet.</li>
					{features.video && <li>Daily.co: chamadas de vídeo.</li>}
					{features.ai && (
						<li>
							Anthropic: assistente de IA que processa o que você informa.
						</li>
					)}
					{features.whatsapp && <li>Twilio: mensagens por WhatsApp.</li>}
					{features.monitoring && (
						<li>Grafana Cloud: monitoramento de erros e desempenho.</li>
					)}
				</ul>
				<p>
					Os profissionais ligados às suas consultas também acessam os dados.
				</p>
			</LegalSection>

			<LegalSection title="5. Transferência internacional">
				<p>
					Estes fornecedores podem tratar dados fora do Brasil: Cloudflare,
					Google
					{features.video ? ", Daily.co" : ""}
					{features.ai ? ", Anthropic" : ""}
					{features.whatsapp ? ", Twilio" : ""}
					{features.monitoring ? ", Grafana Cloud" : ""}. Isso é transferência
					internacional de dados, regulada pelo art. 33 da LGPD.
				</p>
			</LegalSection>

			<LegalSection title="6. Cookies e armazenamento no navegador">
				<p>
					Usamos o necessário para o funcionamento: cookie e armazenamento local
					para manter você conectado e um cookie que guarda o estado do menu
					lateral. Não usamos cookies de publicidade.
				</p>
				{features.monitoring && (
					<p>
						O monitoramento registra dados técnicos da sua navegação para
						identificar falhas.
					</p>
				)}
			</LegalSection>

			<LegalSection title="7. Encerramento da conta e guarda dos registros">
				<p>
					Prontuários e a identificação ligada a eles são guardados por no
					mínimo 20 anos a partir do último registro (Lei nº 13.787/2018), mesmo
					depois do encerramento da conta.
				</p>
				<p>
					Ao encerrar a conta, o acesso fica bloqueado e as sessões e a foto de
					perfil são apagadas. Sem registros clínicos, os dados de identificação
					da conta são anonimizados. Nos dois casos os registros são mantidos,
					incluindo documentos, dados de saúde, mensagens, endereço e
					atendimentos.
				</p>
			</LegalSection>

			<LegalSection title="8. Seus direitos">
				<p>
					Você pode pedir confirmação, acesso, correção, anonimização, bloqueio
					ou exclusão (quando a lei permitir), portabilidade, informação sobre
					compartilhamento e, quando o tratamento depender de consentimento, a
					revogação dele (art. 18 da LGPD).
				</p>
				<p>
					Os pedidos são feitos pelo canal do encarregado,{" "}
					<LegalContact email={info.privacyEmail} />, e respondidos em até 15
					dias, inclusive depois de encerrada a conta. Quando o pedido for sobre
					o prontuário, ele é encaminhado à clínica ou ao profissional
					controlador. Também é possível reclamar à ANPD.
				</p>
			</LegalSection>

			<LegalSection title="9. Segurança e incidentes">
				<p>
					Senhas são armazenadas em formato de hash e o acesso aos dados é
					restrito por perfil. Incidentes que possam causar risco ou dano
					relevante são comunicados à ANPD e aos titulares em até 3 dias úteis
					(Resolução CD/ANPD nº 15/2024). Nos dados em que a plataforma é
					operadora, ela avisa o controlador sem demora, para que o prazo possa
					ser cumprido.
				</p>
			</LegalSection>

			<LegalSection title="10. Encarregado e contato">
				<p>
					Canal do encarregado pelo tratamento de dados:{" "}
					<LegalContact email={info.privacyEmail} />
				</p>
			</LegalSection>
		</main>
	);
}
