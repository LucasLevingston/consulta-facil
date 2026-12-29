import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact } from "@/components/legal/LegalContact";
import { LegalSection } from "@/components/legal/LegalSection";
import { getFeatureFlags } from "@/config/features";
import { getLegalInfo } from "@/config/legal";

export const metadata: Metadata = {
	title: "Termos de Uso",
	description: "Termos e condições de uso da plataforma Saúde Fácil.",
};

export default function TermsOfServicePage() {
	const info = getLegalInfo();
	const features = getFeatureFlags();

	return (
		<main className="mx-auto max-w-3xl px-4 py-16">
			<h1 className="text-3xl font-black tracking-tight">Termos de Uso</h1>

			<LegalSection title="1. Serviço">
				<p>
					A Saúde Fácil é uma plataforma digital para agendamento, prontuário
					eletrônico e gestão de atendimentos de saúde
					{features.video ? ", com atendimento por vídeo" : ""}. É operada por{" "}
					{info.companyName}, CPF/CNPJ {info.cnpj}.
				</p>
			</LegalSection>

			<LegalSection title="2. Elegibilidade">
				<p>
					Podem utilizar o serviço pacientes maiores de 18 anos ou menores
					assistidos por responsável legal, e profissionais de saúde com
					registro ativo no respectivo conselho (CRM, CRP, CRN, CRO, CREFITO
					etc.). Ao criar uma conta, você declara que as informações são
					verdadeiras.
				</p>
			</LegalSection>

			<LegalSection title="3. Responsabilidades">
				<p>
					A plataforma é intermediária e não presta serviços de saúde.
					Atendimentos, consultas e diagnósticos são de responsabilidade dos
					profissionais, que também respondem pela veracidade dos seus
					registros. Em emergência, procure um serviço de urgência ou ligue 192.
				</p>
			</LegalSection>

			<LegalSection title="4. Assinatura e pagamentos">
				<p>
					Profissionais têm 14 dias de teste a partir da criação do perfil
					profissional. Os valores e limites de cada plano são os informados na
					página de planos no momento da contratação. Pagamentos são processados
					pelo Mercado Pago. O cancelamento pode ser solicitado a qualquer
					momento pelo canal de contato abaixo. O direito de arrependimento do
					Código de Defesa do Consumidor é respeitado.
				</p>
			</LegalSection>

			<LegalSection title="5. Conduta proibida">
				<p>
					É vedado usar a plataforma para fins ilegais, compartilhar
					credenciais, publicar informações falsas, praticar assédio ou tentar
					comprometer a segurança do sistema. Violações podem resultar em
					suspensão ou encerramento da conta.
				</p>
			</LegalSection>

			<LegalSection title="6. Privacidade">
				<p>
					O tratamento de dados pessoais segue a{" "}
					<Link href="/privacy-policy" className="text-primary hover:underline">
						Política de Privacidade
					</Link>
					. Ao encerrar a conta, o acesso é bloqueado e os registros são
					mantidos, como descrito nela.
				</p>
			</LegalSection>

			<LegalSection title="7. Tratamento de dados dos pacientes">
				<p>
					Quanto ao prontuário e aos demais dados clínicos, a clínica ou o
					profissional é o controlador e a plataforma é operadora. A plataforma
					se compromete a:
				</p>
				<ul className="list-disc space-y-1 pl-5">
					<li>
						tratar os dados conforme as instruções do controlador e a lei;
					</li>
					<li>manter sigilo sobre eles;</li>
					<li>adotar medidas de segurança para protegê-los;</li>
					<li>
						avisar o controlador de qualquer incidente de segurança sem demora,
						para que a ANPD e os titulares sejam comunicados no prazo;
					</li>
					<li>
						devolver os dados ou disponibilizá-los para exportação quando o
						controlador pedir pelo canal{" "}
						<LegalContact email={info.privacyEmail} />, respeitados os prazos
						legais de guarda.
					</li>
				</ul>
			</LegalSection>

			<LegalSection title="8. Limitação de responsabilidade">
				<p>
					Nos limites permitidos por lei, não há responsabilidade por danos
					decorrentes de indisponibilidade temporária, atos de terceiros ou uso
					inadequado. A responsabilidade máxima é limitada ao valor pago nos
					últimos 3 meses de assinatura.
				</p>
			</LegalSection>

			<LegalSection title="9. Lei e foro">
				<p>
					Estes Termos são regidos pela lei brasileira. Fica eleito o foro da
					Comarca de {info.forum}, sem prejuízo do foro do domicílio do
					consumidor. Dúvidas: <LegalContact email={info.contactEmail} />
				</p>
			</LegalSection>
		</main>
	);
}
