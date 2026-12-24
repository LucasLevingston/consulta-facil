import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { areasData } from "@/utils/constants/area";

export function FeaturesSection() {
	return (
		<section className="border-b border-border py-24">
			<div className="container px-4 md:px-6">
				<div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
					<div className="max-w-xl">
						<span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
							Especialidades
						</span>
						<h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
							Encontre o{" "}
							<span
								className="bg-clip-text text-transparent"
								style={{
									backgroundImage:
										"linear-gradient(135deg, var(--brand-blue), var(--brand-mid))",
								}}
							>
								profissional certo
							</span>
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Diversas especialidades para cuidar de você e da sua família.
						</p>
					</div>
					<Link
						href="/professionals"
						className="group hidden shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline sm:flex"
					>
						Ver todos
						<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
					</Link>
				</div>

				<div className="mx-auto max-w-6xl">
					<Carousel opts={{ align: "start", loop: true }}>
						<CarouselContent className="-ml-3 md:-ml-4">
							{areasData
								.sort((a, b) => a.name.localeCompare(b.name))
								.map((area) => (
									<CarouselItem
										key={area.name}
										className="pl-3 md:basis-1/2 md:pl-4 lg:basis-1/3 xl:basis-1/4"
									>
										<div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md">
											<div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
												<area.icon className="h-5 w-5" />
											</div>
											<h3 className="mb-2 font-semibold text-foreground">
												{area.name}
											</h3>
											<p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
												Especialistas em {area.name.toLowerCase()} disponíveis
												para consulta online ou presencial.
											</p>
											<Link
												href={`/professionals?specialty=${encodeURIComponent(area.name)}`}
											>
												<Button
													variant="ghost"
													size="sm"
													className="h-8 gap-1 px-0 text-primary hover:bg-transparent hover:text-primary/80"
												>
													Ver profissionais
													<ChevronRight className="h-3.5 w-3.5" />
												</Button>
											</Link>
										</div>
									</CarouselItem>
								))}
						</CarouselContent>
						<CarouselPrevious className="hidden md:flex" />
						<CarouselNext className="hidden md:flex" />
					</Carousel>
				</div>

				<div className="mt-8 flex justify-center sm:hidden">
					<Link href="/professionals">
						<Button variant="outline" size="sm" className="gap-1.5">
							Ver todas as especialidades
							<ArrowRight className="h-3.5 w-3.5" />
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
}
