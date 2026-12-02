
import { useState } from "react";
import { livros, generos } from "./data/books";
import FiltroGeneros from "./components/FiltroGeneros";
import GradeLivros from "./components/GradeLivros";

export default function App() {
  const [generoAtivo, definirGenero] = useState("Todos");

  const livrosFiltrados =
    generoAtivo === "Todos"
      ? livros
      : livros.filter(
          (livro) => livro.genero === generoAtivo
        );

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800">
      <header className="border-b border-pink-100 bg-white px-6 py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-pink-600">
              ✿ Biblioteca Aurora
            </h1>

            <p className="hidden text-sm text-gray-500 sm:inline">
              Um lugar para encontrar sua próxima leitura
            </p>
          </div>

          <span className="rounded-full bg-pink-100 px-4 py-2 text-sm text-pink-700">
            {livros.length} livros
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold">
            Nosso catálogo
          </h2>

          <p className="mb-8 text-gray-500">
            Explore histórias de diferentes gêneros.
          </p>

          <FiltroGeneros
            generos={generos}
            generoAtivo={generoAtivo}
            definirGenero={definirGenero}
          />
        </section>

        <GradeLivros livros={livrosFiltrados} />
      </main>

      <footer className="mt-12 border-t border-pink-100 bg-white px-6 py-6 text-center text-sm text-gray-500">
        Biblioteca Aurora · Segunda a sexta, das 8h às 17h
      </footer>
    </div>
  );
}
