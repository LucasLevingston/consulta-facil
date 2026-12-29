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
					{info.cnpj}. Os profissionais e clínicas que atendem você também são
					responsáveis pelos dados clínicos que registram.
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
					Criar e manter a conta, agendar e registrar atendimentos e cobrar
					(execução de contrato, art. 7º, V da LGPD); guardar registros exigidos
					por lei (art. 7º, II); tratar dados de saúde para o atendimento (art.
					11, II, f) ou com o seu consentimento (art. 11, I).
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
					Parte desses fornecedores trata dados fora do Brasil, o que envolve
					transferência internacional (art. 33 da LGPD).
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
					Ao encerrar a conta, o acesso fica bloqueado e as sessões e a foto de
					perfil são apagadas. Se houver prontuário, ele e a identificação
					ligada a ele são mantidos pelo prazo legal (mínimo de 20 anos, Lei nº
					13.787/2018). Sem registros clínicos, os dados de identificação da
					conta são anonimizados.
				</p>
				<p>
					Nos dois casos os registros são mantidos, incluindo documentos, dados
					de saúde, mensagens, endereço e atendimentos.
				</p>
			</LegalSection>

			<LegalSection title="8. Seus direitos">
				<p>
					Você pode pedir confirmação, acesso, correção, anonimização, exclusão,
					portabilidade, informação sobre compartilhamento e revogação do
					consentimento (art. 18 da LGPD). Pedidos:{" "}
					<LegalContact email={info.privacyEmail} />. Também é possível reclamar
					à ANPD.
				</p>
			</LegalSection>

			<LegalSection title="9. Segurança">
				<p>
					Senhas são armazenadas em formato de hash e o acesso aos dados é
					restrito por perfil. Incidentes com risco relevante são comunicados à
					ANPD e aos titulares, como exige a LGPD.
				</p>
			</LegalSection>

			<LegalSection title="10. Encarregado e contato">
				<p>
					<LegalContact email={info.privacyEmail} />
				</p>
			</LegalSection>
		</main>
	);
}
