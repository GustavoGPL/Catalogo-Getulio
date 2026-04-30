import ProductList from '@/components/home/ProductList';

export default function Home() {
	return (
		<div className="bg-background px-4 py-10 sm:py-14 lg:py-20 lg:px-8 min-h-screen">
			<div className="text-center mx-auto mb-14 space-y-4 max-w-4xl">
				<h1 className="text-primary text-4xl font-bold tracking-tight lg:text-5xl">
					Macs e peças Apple com quem entende.
				</h1>

				<p className="text-muted-foreground text-base sm:text-lg">
					Venda, reposição e manutenção de Macs com atendimento direto pelo
					WhatsApp.
				</p>
			</div>

			{/* Lista de produtos */}
			<div id="produtos">
				<ProductList />
			</div>
		</div>
	);
}
