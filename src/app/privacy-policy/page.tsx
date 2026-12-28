import type { Metadata } from "next";
import { PRIVACY_EMAIL } from "@/lib/constants/site";

export const metadata: Metadata = {
	title: "Política de Privacidade | Saúde Fácil",
	description:
		"Como coletamos, usamos e protegemos seus dados conforme a LGPD.",
};

export default function PrivacyPolicyPage() {
	return (
		<main className="mx-auto max-w-3xl px-4 py-16">
			<h1 className="text-3xl font-black tracking-tight">
				Política de Privacidade
			</h1>
			<p className="mt-2 text-sm text-muted-foreground">
				Atualizado em 14 de dezembro de 2024
			</p>

			<section className="mt-8">
				<h2 className="text-xl font-bold">1. Dados coletados</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Coletamos: nome completo, e-mail, CPF, data de nascimento, telefone,
					dados de saúde inseridos voluntariamente (histórico de saúde,
					anamneses), dados de pagamento (processados pelo Mercado Pago) e dados
					de uso (logs de acesso, agendamentos).
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">2. Finalidade e base legal</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Os dados são tratados com base no consentimento (Art. 7º, I da LGPD),
					execução de contrato (Art. 7º, V) e tutela da saúde (Art. 11, II, f).
					Usamos seus dados para: prestação do serviço de agendamento e
					prontuário eletrônico, processamento de pagamentos, comunicações
					transacionais e melhoria da plataforma.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">3. Compartilhamento</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Compartilhamos dados somente com: Mercado Pago S.A. (pagamentos),
					Amazon Web Services (armazenamento), e profissionais de saúde
					vinculados às suas consultas. Não vendemos seus dados.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">4. Retenção</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Dados são mantidos pelo tempo necessário à prestação do serviço e por
					até 5 anos após o encerramento da conta para fins legais e fiscais.
					Prontuários seguem os prazos legais de guarda (mínimo de 20 anos, Lei
					nº 13.787/2018).
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">5. Seus direitos (LGPD)</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Você pode solicitar: confirmação e acesso aos seus dados, correção de
					dados incorretos, anonimização ou exclusão, portabilidade e revogação
					de consentimento. Acesse suas configurações ou envie e-mail para{" "}
					<a
						href={`mailto:${PRIVACY_EMAIL}`}
						className="text-primary underline-offset-4 hover:underline"
					>
						{PRIVACY_EMAIL}
					</a>
					.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">6. Segurança</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Adotamos criptografia em trânsito (TLS 1.2+) e em repouso, controle de
					acesso por papéis, monitoramento de incidentes e backups regulares. Em
					caso de incidente, notificaremos a ANPD e os titulares afetados
					conforme exige a LGPD.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">7. Contato (DPO)</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					<a
						href={`mailto:${PRIVACY_EMAIL}`}
						className="text-primary underline-offset-4 hover:underline"
					>
						{PRIVACY_EMAIL}
					</a>
				</p>
			</section>
		</main>
	);
}
