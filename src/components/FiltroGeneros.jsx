
export default function FiltroGeneros({
  generos,
  generoAtivo,
  definirGenero,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {generos.map((genero) => (
        <button
          key={genero}
          onClick={() => definirGenero(genero)}
          aria-pressed={generoAtivo === genero}
          className={`rounded-full px-5 py-2 text-sm font-medium transition
            ${
              generoAtivo === genero
                ? "bg-pink-500 text-white"
                : "bg-pink-100 text-pink-700 hover:bg-pink-200"
            }`}
        >
          {genero}
        </button>
      ))}
    </div>
  );
}
