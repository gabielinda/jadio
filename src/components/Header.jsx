import { Link } from "react-router-dom"
import { ThemeContext } from "../context/ThemeContent"
import { useContext, useState } from "react"

import logoImg from "../assets/logo.png"
import LuaImg from "../assets/lua.png"
import SolImg from "../assets/sol.png"

export function Header() {
  const { theme, toggle } = useContext(ThemeContext)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="w-full border-b border-gray-300 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
       
        <Link to="/Home" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src={logoImg} alt="Logo JADIO" className="h-7 w-auto md:h-8" />
          <h1 className="text-black font-bold text-lg md:text-xl">JADIO</h1>
        </Link>

        
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/Materiais" 
            className="text-[#686F82] text-sm md:text-base hover:text-black transition"
          >
            Materiais
          </Link>
          <Link 
            to="/Instrucoes" 
            className="text-[#686F82] text-sm md:text-base hover:text-black transition"
          >
            Instruções
          </Link>
          <Link 
            to="/Sobre" 
            className="text-[#686F82] text-sm md:text-base hover:text-black transition"
          >
            Sobre
          </Link>
          <Link 
            to="/Jogo" 
            className="text-[#686F82] text-sm md:text-base hover:text-black transition"
          >
            Jogo
          </Link>
          <Link 
            to="/Referencias" 
            className="text-[#686F82] text-sm md:text-base hover:text-black transition"
          >
            Referências
          </Link>

          
          <button
            onClick={toggle}
            className="flex items-center justify-center w-8 h-8 rounded-full cursor-pointer"
          >
            {theme === "dark" ? (
              <img className="h-5 w-5" src={SolImg} alt="Light Mode" />
            ) : (
              <img className="h-5 w-5" src={LuaImg} alt="Dark Mode" />
            )}
          </button>
        </nav>

        
        <div className="md:hidden flex items-center gap-3">
          
          <button
            onClick={toggle}
            className="flex items-center justify-center w-8 h-8 rounded-full cursor-pointer"
          >
            {theme === "dark" ? (
              <img className="h-5 w-5" src={SolImg} alt="Light Mode" />
            ) : (
              <img className="h-5 w-5" src={LuaImg} alt="Dark Mode" />
            )}
          </button>

          
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col justify-between w-7 h-6 focus:outline-none"
          >
            <span className="w-full h-[2px] bg-gray-700 rounded"></span>
            <span className="w-full h-[2px] bg-gray-700 rounded"></span>
            <span className="w-full h-[2px] bg-gray-700 rounded"></span>
          </button>
        </div>
      </div>

    
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 py-4 border-t border-gray-200 bg-white">
          <Link onClick={() => setMenuOpen(false)} to="/Materiais" className="text-[#686F82] text-base hover:text-black transition">
            Materiais
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/Instrucoes" className="text-[#686F82] text-base hover:text-black transition">
            Instruções
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/Sobre" className="text-[#686F82] text-base hover:text-black transition">
            Sobre
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/Jogo" className="text-[#686F82] text-base hover:text-black transition">
            Jogo
          </Link>
          <Link onClick={() => setMenuOpen(false)} to="/Referencias" className="text-[#686F82] text-base hover:text-black transition">
            Referências
          </Link>
        </div>
      )}
    </header>
  )
}
