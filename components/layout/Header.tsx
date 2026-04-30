'use client';

import products from '@/data/products.json';
import { Menu, Search, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
// import { Button } from '../ui/button';

export default function Header() {
	const [isMobileOpen, setIsMobileOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');
	const [isSearchOpen, setIsSearchOpen] = useState(false);

	const pathname = usePathname();
	const searchRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				searchRef.current &&
				!searchRef.current.contains(event.target as Node)
			) {
				setSearchQuery('');
				setIsSearchOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	useEffect(() => {
		setIsMobileOpen(false);
	}, [pathname]);

	const toggleMobileMenu = useCallback(() => {
		setIsMobileOpen(prev => !prev);
	}, []);

	const isActivePath = (path: string) => pathname === path;

	const navItems = [
		{ href: '/about', label: 'Sobre' },
		{ href: '/contact', label: 'Contato' },
	];

	const filteredProducts = products
		.filter(product =>
			product.name.toLowerCase().includes(searchQuery.toLowerCase()),
		)
		.slice(0, 5);

	return (
		<header
			className={`sticky top-0 z-50 transition-all duration-300 ${
				isScrolled
					? 'bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-lg'
					: 'bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm'
			}`}
		>
			<div className="container mx-auto px-4 sm:px-6 py-4">
				<div className="flex items-center justify-between">
					{/* Logo */}
					<div className="flex items-center space-x-8 lg:space-x-12">
						<Link className="text-2xl tracking-tight text-gray-900" href="/">
							MINHA<span className="text-primary">LOJA</span>
						</Link>

						<nav className="hidden md:flex items-center space-x-1">
							{navItems.map(({ href, label }) => (
								<Link
									key={href}
									href={href}
									className={`py-2 px-4 rounded-lg text-sm font-medium ${
										isActivePath(href)
											? 'bg-orange-100'
											: 'text-gray-700 hover:bg-gray-100'
									}`}
								>
									{label}
								</Link>
							))}
						</nav>
					</div>

					{/* SEARCH DESKTOP */}
					<div
						ref={searchRef}
						className="hidden md:block relative w-full max-w-md"
					>
						<div className="flex items-center border rounded-full px-3 py-2 bg-white">
							<Search className="h-4 w-4 mr-2" />
							<input
								type="text"
								placeholder="Buscar produtos..."
								value={searchQuery}
								onChange={e => setSearchQuery(e.target.value)}
								className="w-full outline-none text-sm"
							/>
						</div>

						{searchQuery && filteredProducts.length > 0 && (
							<div className="absolute top-full mt-2 w-full bg-white border rounded-xl shadow-lg z-50">
								{filteredProducts.map(product => (
									<Link
										key={product.id}
										href={`/product/${product.id}`}
										className="flex items-center gap-3 p-3 hover:bg-gray-100"
										onClick={() => setSearchQuery('')}
									>
										<Image
											src={product.image}
											alt={product.name}
											width={48}
											height={48}
											className="w-12 h-12 object-cover rounded-lg"
										/>
										<div>
											<p className="text-sm font-medium">{product.name}</p>
											<p className="text-xs text-muted-foreground">
												R$ {product.price.toFixed(2)}
											</p>
										</div>
									</Link>
								))}
							</div>
						)}

						{searchQuery && filteredProducts.length === 0 && (
							<div className="absolute top-full mt-2 w-full bg-white border rounded-xl shadow-lg p-3 text-sm text-muted-foreground">
								Nenhum produto encontrado
							</div>
						)}
					</div>

					{/* AÇÕES */}
					<div className="flex items-center space-x-2 sm:space-x-4">
						<button
							onClick={() => setIsSearchOpen(!isSearchOpen)}
							className="lg:hidden p-2 rounded-full hover:bg-gray-100"
						>
							<Search />
						</button>

						<button
							onClick={toggleMobileMenu}
							className="md:hidden p-2 rounded-full hover:bg-gray-100"
						>
							{isMobileOpen ? <X /> : <Menu />}
						</button>

						{/* <div className="hidden sm:flex items-center space-x-2">
							<Link href="/contact">
								<Button size="sm" className="cursor-pointer">
									Fale conosco
								</Button>
							</Link>
						</div> */}
					</div>
				</div>

				{/* SEARCH MOBILE */}
				{isSearchOpen && (
					<div ref={searchRef} className="lg:hidden mt-4 relative">
						<div className="flex items-center border rounded-lg px-3 py-2 bg-white">
							<Search className="h-4 w-4 mr-2" />
							<input
								type="text"
								placeholder="Buscar produtos..."
								value={searchQuery}
								onChange={e => setSearchQuery(e.target.value)}
								className="w-full outline-none"
								autoFocus
							/>
						</div>

						{searchQuery && filteredProducts.length > 0 && (
							<div className="absolute top-full mt-2 w-full bg-white border rounded-xl shadow-lg z-50">
								{filteredProducts.map(product => (
									<Link
										key={product.id}
										href={`/product/${product.id}`}
										className="flex items-center gap-3 p-3 hover:bg-gray-100"
										onClick={() => {
											setSearchQuery('');
											setIsSearchOpen(false);
										}}
									>
										<Image
											src={product.image}
											alt={product.name}
											width={48}
											height={48}
											className="w-12 h-12 object-cover rounded-lg"
										/>
										<div>
											<p className="text-sm font-medium">{product.name}</p>
											<p className="text-xs text-muted-foreground">
												R$ {product.price.toFixed(2)}
											</p>
										</div>
									</Link>
								))}
							</div>
						)}

						{searchQuery && filteredProducts.length === 0 && (
							<div className="absolute top-full mt-2 w-full bg-white border rounded-xl shadow-lg p-3 text-sm text-muted-foreground">
								Nenhum produto encontrado
							</div>
						)}
					</div>
				)}

				{/* MENU MOBILE */}
				{isMobileOpen && (
					<nav className="md:hidden mt-4">
						<div className="flex flex-col space-y-2">
							{navItems.map(item => (
								<Link key={item.href} href={item.href}>
									{item.label}
								</Link>
							))}
						</div>
					</nav>
				)}
			</div>
		</header>
	);
}
