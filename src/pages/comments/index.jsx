export default function Comments() {
  return (
    <section id="comments">
      <div className="title">
        Comentarios sobre o resultado do Projeto FiltraMar
      </div>
      <form className="form" action="#">
        <input
          id="name"
          type="text"
          placeholder="Digite o seu nome..."
          required
        />
        <input
          id="comment"
          type="text"
          placeholder="Digite o seu comentario..."
          required
        />
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}
