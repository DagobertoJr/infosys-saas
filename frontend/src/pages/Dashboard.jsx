function Dashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-slate-400">
            Vendas
          </h2>

          <p className="text-3xl font-bold mt-2">
            R$ 12.500
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-slate-400">
            Clientes
          </h2>

          <p className="text-3xl font-bold mt-2">
            320
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-slate-400">
            Produtos
          </h2>

          <p className="text-3xl font-bold mt-2">
            85
          </p>
        </div>

      </div>
    </div>
  )
}

export default Dashboard