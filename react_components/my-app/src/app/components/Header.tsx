import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 text-white p-4">
        <div className='container mx-auto flex justify-between items-center'>
            <Link href="/" className="flex items-center space-x-2">
                <Image src="/logo.png" alt="App's Logo" width={40} height={40} />
                <span className="text-xl font-bold">MiApp</span>
            </Link>
            <nav>
                <Link href="/" className='px-3 hover:text-gray-300'>Inicio</Link>
                <Link href="/acerca" className='px-3 hover:text-gray-300'>Acerca de</Link>
                <Link href="/contacto" className='px-3 hover:text-gray-300'>Contacto</Link>
            </nav>
        </div>
    </header>
  );
};

export default Header;
