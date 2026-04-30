'use client';

import { Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { SiInstagram, SiWhatsapp } from 'react-icons/si';

export default function Footer() {
	const phone = '5585987647858';

	const handleWhatsApp = () => {
		const message = `Olá! 👋

Vim pelo site e gostaria de mais informações sobre os produtos.`;

		const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
		window.open(url, '_blank');
	};

	return (
		<footer className="bg-background border-t border-border mt-16">
			<div className="container mx-auto px-4 py-12">
				{/* Topo */}
				<div className="grid md:grid-cols-3 gap-8 mb-10">
					{/* Marca */}
					<div>
						<h2 className="text-2xl font-bold mb-3">Sua Loja</h2>

						<p className="text-muted-foreground mb-4">
							Produtos selecionados com qualidade. Fale direto com a gente pelo
							WhatsApp.
						</p>

						<Button
							onClick={handleWhatsApp}
							className="bg-green-500 text-white hover:bg-green-600"
						>
							<SiWhatsapp className="h-5 w-5" />
							Falar no WhatsApp
						</Button>
					</div>

					{/* Navegação */}
					<div>
						<h3 className="font-semibold mb-3">Navegação</h3>

						<ul className="space-y-2 text-muted-foreground">
							<li>
								<Link href="/" className="hover:text-foreground">
									Início
								</Link>
							</li>
							<li>
								<Link href="/shop" className="hover:text-foreground">
									Produtos
								</Link>
							</li>
							<li>
								<Link href="/about" className="hover:text-foreground">
									Sobre
								</Link>
							</li>
						</ul>
					</div>

					{/* Contato */}
					<div>
						<h3 className="font-semibold mb-3">Contato</h3>

						<div className="space-y-2 text-muted-foreground text-sm">
							<div className="flex items-center gap-2">
								<Phone className="h-4 w-4" />
								<span>(85) 98764-7858</span>
							</div>

							<div className="flex items-center gap-2">
								<MapPin className="h-4 w-4" />
								<span>Fortaleza - CE</span>
							</div>
						</div>

						{/* Social */}
						<div className="flex gap-3 mt-4">
							<Link
								href="#"
								className="text-muted-foreground hover:text-foreground"
							>
								<SiInstagram className="h-5 w-5" />
							</Link>
						</div>
					</div>
				</div>

				<Separator />

				{/* Rodapé final */}
				<div className="pt-6 text-center text-sm text-muted-foreground">
					© {new Date().getFullYear()} Sua Loja — Atendimento via WhatsApp
				</div>
			</div>
		</footer>
	);
}
