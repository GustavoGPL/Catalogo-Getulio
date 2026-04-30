'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SiWhatsapp } from 'react-icons/si';

interface Product {
	id: number;
	image: string;
	name: string;
	price: number;
	category?: string;
}

export default function ProductCard({ product }: { product: Product }) {
	const [imageError, setImageError] = useState(false);

	const phone = '5585987647858';

	const handleWhatsApp = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();

		const message = `Olá, tenho interesse neste produto:

${product.name}
Valor: R$ ${product.price}

Pode me dar mais informações?`;

		const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
		window.open(url, '_blank');
	};

	return (
		<Card className="group overflow-hidden bg-card border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
			<Link href={`/product/${product.id}`} className="block">
				<div className="aspect-square overflow-hidden bg-muted">
					{!imageError ? (
						<Image
							src={product.image}
							alt={product.name}
							width={400}
							height={400}
							className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
							onError={() => setImageError(true)}
						/>
					) : (
						<div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
							Imagem indisponível
						</div>
					)}
				</div>
			</Link>

			<CardContent className="p-4 space-y-3">
				<Link href={`/product/${product.id}`}>
					<h2 className="font-semibold line-clamp-2 hover:text-primary transition-colors">
						{product.name}
					</h2>
				</Link>

				<div className="flex items-center gap-2">
					<span className="text-lg font-bold text-foreground">
						R${product.price.toFixed(2)}
					</span>
				</div>

				<Button
					onClick={handleWhatsApp}
					className="cursor-pointer w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
				>
					<SiWhatsapp className="h-5 w-5" />
					Falar no WhatsApp
				</Button>
			</CardContent>
		</Card>
	);
}
