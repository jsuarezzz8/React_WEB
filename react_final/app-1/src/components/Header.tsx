import React from "react";
import Image from "next/image";
import Link from "next/link";

export const Header: React.FC = () => {
    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center px-12">
                <Link href="/" className="flex items-center space-x-2">
                    <Image src="/logo.png" alt="Logo" width={40} height={40} />
                    <span className="text-xl font-bold">App Componentes</span>
                </Link>
                <nav>
                    <Link href="/" className="px-3 hover:text-gray-300">Inicio</Link>
                    <Link href="/about" className="px-3 hover:text-gray-300">Sobre</Link>
                    <Link href="/contact" className="px-3 hover:text-gray-300">Contacto</Link>
                </nav>
            </div>
        </header>
    );
};