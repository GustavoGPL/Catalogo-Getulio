'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
	return (
		<div className="bg-background">
			{/* HERO */}
			<section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
					<Badge className="mb-6 text-white">Sobre nós</Badge>

					<h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
						Especialistas em produtos Apple e manutenção
					</h1>

					<p className="text-lg text-muted-foreground">
						Trabalhamos com venda de MacBooks, desktops e peças originais, além
						de oferecer serviços especializados de manutenção.
					</p>
				</div>
			</section>

			{/* SOBRE */}
			<section className="py-16 lg:py-20">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
					<Card>
						<CardContent className="p-8 space-y-6 text-muted-foreground leading-relaxed">
							<p>
								Somos uma loja especializada em produtos Apple, com foco em
								qualidade, confiança e atendimento personalizado. Nosso objetivo
								é oferecer soluções completas, seja para compra de equipamentos
								ou manutenção.
							</p>

							<p>
								Trabalhamos com MacBooks, desktops e uma variedade de peças de
								reposição, sempre buscando garantir a melhor experiência para
								nossos clientes.
							</p>

							<p>
								Além disso, contamos com serviços técnicos para manutenção,
								diagnóstico e suporte, ajudando você a manter seu equipamento
								sempre em perfeito funcionamento.
							</p>
						</CardContent>
					</Card>
				</div>
			</section>

			{/* DIFERENCIAIS */}
			<section className="py-16 lg:py-20 bg-muted/30">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-12">
						<h2 className="text-3xl font-bold text-foreground">
							Por que escolher a gente?
						</h2>
					</div>

					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: 'Especialização Apple',
								description:
									'Foco total em produtos e manutenção de dispositivos Apple.',
							},
							{
								title: 'Atendimento rápido',
								description:
									'Suporte direto e ágil via WhatsApp e outros canais.',
							},
							{
								title: 'Peças de qualidade',
								description:
									'Trabalhamos com peças confiáveis para maior durabilidade.',
							},
						].map((item, index) => (
							<Card key={index} className="text-center">
								<CardContent className="p-6 space-y-3">
									<h3 className="font-semibold text-foreground">
										{item.title}
									</h3>
									<p className="text-sm text-muted-foreground">
										{item.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* CTA FINAL */}
			<section className="py-16 lg:py-20">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl">
					<h2 className="text-3xl font-bold text-foreground mb-4">
						Precisa de ajuda com seu equipamento?
					</h2>

					<p className="text-muted-foreground mb-6">
						Entre em contato com a gente e tire suas dúvidas ou solicite um
						orçamento.
					</p>

					<a
						href="/contact"
						className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition text-white"
					>
						Fale conosco
					</a>
				</div>
			</section>
		</div>
	);
}
