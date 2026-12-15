import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
		<section className="border-b border-border py-20">
			<div className="container px-4 md:px-6">
				<div className="mb-10 text-center">
					<span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-primary">
						Especialidades
					</span>
					<h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
						Encontre o profissional certo
					</h2>
					<p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
						Descubra como o ConsultaFácil simplifica o agendamento de consultas
						médicas em diversas especialidades.
					</p>
				</div>
				<div className="mx-auto max-w-5xl">
					<Carousel opts={{ align: "start", loop: true }}>
						<CarouselContent className="-ml-2 md:-ml-4">
							{areasData
								.sort((a, b) => a.name.localeCompare(b.name))
								.map((area) => (
									<CarouselItem
										key={area.name}
										className="pl-4 md:basis-1/2 lg:basis-1/3"
									>
										<Card className="border-border transition-colors hover:bg-muted/30">
											<CardHeader className="flex flex-col items-center justify-center pb-4 pt-8">
												<div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
													<area.icon className="h-5 w-5" />
												</div>
												<CardTitle className="text-base text-center text-foreground">
													{area.name}
												</CardTitle>
											</CardHeader>
											<CardContent className="text-center">
												<p className="mb-4 text-sm text-muted-foreground">
													Encontre o melhor profissional da área de{" "}
													{area.name.toLowerCase()} para você
												</p>
												<Link
													href={`/professionals?specialty=${encodeURIComponent(area.name)}`}
												>
													<Button variant="outline" size="sm" className="gap-1">
														Ver profissionais
														<ChevronRight className="h-3.5 w-3.5" />
													</Button>
												</Link>
											</CardContent>
										</Card>
									</CarouselItem>
								))}
						</CarouselContent>
						<CarouselPrevious className="hidden md:flex" />
						<CarouselNext className="hidden md:flex" />
					</Carousel>
				</div>
			</div>
		</section>
	);
}
