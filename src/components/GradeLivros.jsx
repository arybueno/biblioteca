
import CartaoLivro from "./CartaoLivro";

export default function GradeLivros({ livros }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      {livros.map((livro) => (
        <CartaoLivro
          key={livro.id}
          livro={livro}
        />
      ))}
    </div>
  );
}
