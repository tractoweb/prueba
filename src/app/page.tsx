export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Bienvenido a la Aplicación de Inventario
        </h1>
        <p className="text-lg text-center text-gray-600 mb-8">
          Gestiona tu inventario de manera eficiente con nuestra plataforma intuitiva.
        </p>
        <div className="text-center">
          <a
            href="/inventory"
            className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Ir al Inventario
          </a>
        </div>
      </div>
    </div>
  );
}
