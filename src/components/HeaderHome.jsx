import { Link } from "react-router-dom"
import { ThemeContext } from "../context/ThemeContent"
import { useContext } from "react"

import logoImg from "../assets/logo.png"
import LuaImg from "../assets/lua.png"
import SolImg from "../assets/sol.png"

export function HeaderHome() {
  const { theme, toggle } = useContext(ThemeContext)

  return (
    <header className="w-full border-b border-gray-300 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        

        <Link to="/Home" className="flex items-center gap-2">
          <img src={logoImg} alt="Logo JADIO" className="h-7 w-auto md:h-8" />
          <h1 className="text-black font-bold text-lg md:text-xl">JADIO</h1>
        </Link>

        <nav className="flex items-center gap-6">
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
        </nav>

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
      </div>
    </header>
  )
}
