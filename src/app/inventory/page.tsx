export default function Inventory() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">
          Inventario
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Aquí puedes gestionar tu inventario.
        </p>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Lista de Productos</h2>
          <ul className="space-y-2">
            <li className="flex justify-between items-center p-2 border-b">
              <span>Producto 1</span>
              <span>Cantidad: 10</span>
            </li>
            <li className="flex justify-between items-center p-2 border-b">
              <span>Producto 2</span>
              <span>Cantidad: 5</span>
            </li>
            <li className="flex justify-between items-center p-2 border-b">
              <span>Producto 3</span>
              <span>Cantidad: 20</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}