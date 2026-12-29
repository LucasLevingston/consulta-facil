import type { Metadata } from "next";
import { LEGAL_ENTITY_NAME, SUPPORT_EMAIL } from "@/lib/constants/site";

export const metadata: Metadata = {
	title: "Termos de Uso | Saúde Fácil",
	description: "Termos e condições de uso da plataforma Saúde Fácil.",
};

export default function TermsOfServicePage() {
	return (
		<main className="mx-auto max-w-3xl px-4 py-16">
			<h1 className="text-3xl font-black tracking-tight">Termos de Uso</h1>
			<p className="mt-2 text-sm text-muted-foreground">
				Atualizado em 14 de dezembro de 2024
			</p>

			<section className="mt-8">
				<h2 className="text-xl font-bold">1. Serviço</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					A Saúde Fácil é uma plataforma digital que conecta pacientes a
					profissionais de saúde, oferecendo agendamento online, prontuário
					eletrônico, telemedicina e gestão de clínicas. O serviço é prestado
					por {LEGAL_ENTITY_NAME}.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">2. Elegibilidade</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Podem utilizar o serviço: pacientes maiores de 18 anos ou menores
					assistidos por responsável legal; profissionais de saúde com registro
					ativo no respectivo conselho profissional (CRM, CRP, CRN, CRO, CREFITO
					etc.). Ao criar uma conta, você declara que as informações são
					verdadeiras.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">3. Responsabilidades</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					A Saúde Fácil é uma plataforma intermediária e não presta serviços de
					saúde. Os atendimentos, consultas e diagnósticos são de
					responsabilidade exclusiva dos profissionais. Profissionais são
					responsáveis pela veracidade de seus registros e pela qualidade do
					atendimento.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">4. Assinatura e pagamentos</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Planos pagos incluem 14 dias de teste grátis sem cobrança. Após o
					período de teste, a assinatura é renovada automaticamente. O
					cancelamento pode ser feito a qualquer momento nas configurações da
					conta. Pagamentos são processados pelo Mercado Pago.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">5. Conduta proibida</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					É vedado: usar a plataforma para fins ilegais, compartilhar
					credenciais, publicar informações falsas, praticar assédio ou tentar
					comprometer a segurança do sistema. Violações resultam em suspensão ou
					encerramento da conta.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">6. Limitação de responsabilidade</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					A Saúde Fácil não se responsabiliza por danos decorrentes de
					indisponibilidade temporária, atos de terceiros ou uso inadequado da
					plataforma. Nossa responsabilidade máxima está limitada ao valor pago
					nos últimos 3 meses de assinatura.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-bold">7. Foro e lei aplicável</h2>
				<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
					Estes Termos são regidos pela lei brasileira. Fica eleito o foro da
					Comarca de São Paulo/SP. Dúvidas:{" "}
					<a
						href={`mailto:${SUPPORT_EMAIL}`}
						className="text-primary underline-offset-4 hover:underline"
					>
						{SUPPORT_EMAIL}
					</a>
				</p>
			</section>
		</main>
	);
}
