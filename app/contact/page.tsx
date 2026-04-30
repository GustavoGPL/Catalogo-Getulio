'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { SiWhatsapp } from 'react-icons/si';

export default function Contact() {
	const [formData, setFormData] = useState({
		name: '',
		message: '',
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		const phone = '5585987647858';

		const text = `Olá!

Nome: ${formData.name}

Mensagem:
${formData.message}`;

		const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
		window.open(url, '_blank');
	};

	const faqs = [
		{
			question: 'Vocês trabalham com quais produtos?',
			answer:
				'Trabalhamos com MacBooks, desktops Apple, peças de reposição e serviços de manutenção.',
		},
		{
			question: 'Os produtos são novos ou usados?',
			answer:
				'Temos opções novas e seminovas. Consulte pelo WhatsApp para disponibilidade atual.',
		},
		{
			question: 'Vocês fazem manutenção?',
			answer: 'Sim! Realizamos manutenção especializada em equipamentos Apple.',
		},
		{
			question: 'Como faço para comprar?',
			answer:
				'Entre em contato pelo WhatsApp para verificar disponibilidade e finalizar a compra.',
		},
	];

	return (
		<div className="bg-background min-h-screen">
			{/* HERO */}
			<section className="py-16 text-center max-w-2xl mx-auto px-4">
				<h1 className="text-3xl sm:text-4xl font-bold mb-4">
					Fale com a gente
				</h1>
				<p className="text-muted-foreground">
					Precisa de um MacBook, peça de reposição ou manutenção? Entre em
					contato e vamos te ajudar.
				</p>
			</section>

			{/* CONTEÚDO */}
			<section className="max-w-4xl mx-auto px-4 pb-16 grid md:grid-cols-2 gap-8">
				{/* FORM */}
				<Card>
					<CardContent className="p-6 space-y-4">
						<h2 className="text-xl font-semibold">Enviar mensagem</h2>

						<form onSubmit={handleSubmit} className="space-y-4">
							<Input
								placeholder="Seu nome"
								value={formData.name}
								onChange={e =>
									setFormData({ ...formData, name: e.target.value })
								}
								required
							/>

							<Textarea
								placeholder="Como podemos te ajudar?"
								rows={5}
								value={formData.message}
								onChange={e =>
									setFormData({ ...formData, message: e.target.value })
								}
								required
							/>

							<Button type="submit" className="w-full text-white">
								<Send className="h-4 w-4 mr-2" />
								Enviar via WhatsApp
							</Button>
						</form>
					</CardContent>
				</Card>

				{/* CONTATO DIRETO */}
				<div className="space-y-4">
					<Card>
						<CardContent className="p-6 space-y-3">
							<h2 className="text-xl font-semibold">Contato direto</h2>

							<div className="flex items-center gap-3">
								<Phone className="h-5 w-5 text-primary" />
								<span>(85) 99689-0795</span>
							</div>

							<div className="flex items-center gap-3">
								<Mail className="h-5 w-5 text-primary" />
								<span>seuemail@email.com</span>
							</div>

							<Button
								className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white"
								onClick={() =>
									window.open('https://wa.me/5585987647858', '_blank')
								}
							>
								<SiWhatsapp className="h-5 w-5" />
								Falar no WhatsApp
							</Button>
						</CardContent>
					</Card>

					<p className="text-sm text-muted-foreground text-center">
						Atendimento rápido e direto pelo WhatsApp 🚀
					</p>
				</div>
			</section>

			{/* FAQ */}
			<section className="max-w-4xl mx-auto px-4 pb-16">
				<h2 className="text-2xl font-bold mb-6 text-center">
					Perguntas frequentes
				</h2>

				<div className="grid md:grid-cols-2 gap-4">
					{faqs.map((faq, index) => (
						<Card key={index} className="hover:shadow-sm transition">
							<CardContent className="p-4">
								<h3 className="font-semibold mb-2">{faq.question}</h3>
								<p className="text-sm text-muted-foreground">{faq.answer}</p>
							</CardContent>
						</Card>
					))}
				</div>
			</section>
		</div>
	);
}
