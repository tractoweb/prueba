'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Botón para toggle el sidebar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-blue-500 text-white rounded-md md:hidden"
      >
        {isOpen ? 'Cerrar' : 'Abrir'} Menú
      </button>

      {/* Overlay para cerrar en móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-gray-800 text-white w-64 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 ease-in-out z-50 md:translate-x-0 md:static md:h-auto md:w-64`}
      >
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Menú</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="block p-2 hover:bg-gray-700 rounded">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/inventory" className="block p-2 hover:bg-gray-700 rounded">
                Inventario
              </Link>
            </li>
            {/* Agregar más enlaces si es necesario */}
          </ul>
        </div>
      </div>
    </>
  );
}