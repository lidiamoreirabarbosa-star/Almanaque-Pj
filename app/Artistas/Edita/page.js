'use server';

import { Artista } from "../../../database/tables";
import { redirect } from "next/navigation";

async function editaArtista(formData) {
  // Indica que essa função roda no servidor
  'use server';

  const id = formData.get('id');
  const nome = formData.get('Nome');
  const biografia = formData.get('Biografia');

  // Busca o artista no banco
  const artista = await Artista.findByPk(id);

  if (!artista) {
    console.error(`Artista com ID ${id} não encontrado.`);
    return;
  }

  // Atualiza os campos
  artista.Nome = nome;
  artista.Biografia = biografia;

  await artista.save();

  // Redireciona após salvar
  redirect('/Artistas');
}

export default async function TelaEditaArtista({ searchParams }) {
  const id = searchParams.id; // Pega o ID da URL (ex: /Artistas/edita?id=1)
  const artista = await Artista.findByPk(id);

  if (!artista) {
    return <h1>Artista não encontrado</h1>;
  }

  return (
    <>
      <h1>Editando o Artista</h1>

      <form action={editaArtista}>
        {/* Campo oculto com o ID */}
        <input type="hidden" name="id" defaultValue={artista.Artista_Id} />

        <label htmlFor="Nome">Nome</label> <br />
        <input
          type="text"
          name="Nome"
          defaultValue={artista.Nome}
        />
        <br />

        <label htmlFor="Biografia">Biografia</label> <br />
        <textarea
          name="Biografia"
          defaultValue={artista.Biografia}
          rows="4"
          cols="40"
        />
        <br />

        <button type="submit">Salvar</button>
      </form>
    </>
  );
}
