
export default function CartaoLivro({ livro }) {
  const {
    titulo,
    autor,
    genero,
    paginas,
    disponivel,
  } = livro;

  return (
    <article className="group rounded-2xl border border-pink-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className="mb-4 flex h-40 items-center justify-center rounded-xl bg-pink-100 transition group-hover:scale-[1.02]"
      >
        <span className="text-5xl font-bold text-pink-400">
          {titulo.charAt(0)}
        </span>
      </div>

      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
        {genero}
      </span>

      <h2 className="mt-3 text-lg font-bold text-gray-800">
        {titulo}
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        {autor}
      </p>

      <p className="mt-3 text-sm text-gray-500">
        {paginas} páginas
      </p>

      <p
        className={`mt-4 text-sm font-medium ${
          disponivel ? "text-green-600" : "text-red-500"
        }`}
      >
        {disponivel
          ? "Disponível para empréstimo"
          : "Indisponível no momento"}
      </p>
    </article>
  );
}
