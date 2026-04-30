'use client';

import ProductBreadcrumb from '@/components/product/ProductBreadcrumb';
import ProductNotFound from '@/components/product/ProductNotFound';
import RelatedProducts from '@/components/product/RelatedProducts';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import products from '@/data/products.json';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';

export default function Product() {
	const { productId } = useParams();
	const [quantity, setQuantity] = useState(1);

	const product = products.find(p => p.id === parseInt(productId as string));

	if (!product) {
		return <ProductNotFound />;
	}

	const phone = '5585987647858';

	const handleWhatsApp = () => {
		const message = `Olá! 👋

    Tenho interesse no produto:

    🛍️ Produto: ${product.name}
    💰 Preço: R$ ${product.price}
    📦 Quantidade: ${quantity}

    Pode me passar mais detalhes?`;

		const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
		window.open(url, '_blank');
	};

	const handleQuantityChange = (type: 'increment' | 'decrement') => {
		if (type === 'increment') {
			setQuantity(prev => prev + 1);
		} else if (type === 'decrement' && quantity > 1) {
			setQuantity(prev => prev - 1);
		}
	};

	return (
		<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<ProductBreadcrumb />

			<div className="grid lg:grid-cols-2 gap-12 mb-16">
				{/* Imagem */}
				<div className="w-full max-w-[500px] mx-auto">
					<div className="rounded-xl shadow-lg overflow-hidden">
						<Image
							src={product.image}
							alt={product.name}
							width={600}
							height={600}
							priority
							className="object-cover w-full h-auto max-h-[500px]"
						/>
					</div>
				</div>

				{/* Info */}
				<div className="space-y-6">
					<h1 className="text-3xl lg:text-4xl font-bold">{product.name}</h1>

					<span className="text-3xl font-bold">
						R$ {product.price.toFixed(2)}
					</span>

					<p className="text-muted-foreground">{product.description}</p>

					<Separator />

					{/* Quantidade */}
					<div>
						<label className="text-sm font-medium mb-2 block">Quantidade</label>

						<div className="flex items-center gap-3">
							<Button
								variant="outline"
								onClick={() => handleQuantityChange('decrement')}
								disabled={quantity <= 1}
							>
								-
							</Button>

							<span className="min-w-[40px] text-center font-medium">
								{quantity}
							</span>

							<Button
								variant="outline"
								onClick={() => handleQuantityChange('increment')}
							>
								+
							</Button>
						</div>
					</div>

					{/* Botão principal */}
					<Button
						size="lg"
						onClick={handleWhatsApp}
						className="w-full bg-green-500 text-white hover:bg-green-600"
					>
						Pedir pelo WhatsApp
					</Button>
				</div>
			</div>

			<RelatedProducts product={product} />
		</div>
	);
}
