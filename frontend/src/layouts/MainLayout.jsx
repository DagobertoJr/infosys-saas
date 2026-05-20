import { Link } from "react-router-dom"

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      
      <aside className="w-64 bg-slate-900 p-6">
        <h2 className="text-2xl font-bold mb-10">
          InfoSys
        </h2>

        <nav className="space-y-4">

          <Link 
            to="/"
            className="block text-slate-300 hover:text=white"
            >
            Dashboard
          </Link>

          <Link 
            to="/clientes"
            className="block text-slate-300 hover:text=white"
            >
            Clientes
          </Link>

          <Link 
            to="/produtos"
            className="block text-slate-300 hover:text=white"
            >
            Produtos
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}

export default MainLayout