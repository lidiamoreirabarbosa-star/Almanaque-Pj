'use server';

import { Albuns } from "../../../database/tables";
import { redirect } from "next/navigation";
import "../../CSS/cadastro.css";

async function editaAlbum(formData) {
  // Indica que essa função roda no servidor
  'use server';

  const id = formData.get('id');
  const nome = formData.get('AlNome');
  const ano = formData.get('Ano');

  // Busca o álbum no banco
  const album = await Albuns.findByPk(id);

  if (!album) {
    console.error(`Álbum com ID ${id} não encontrado.`);
    return;
  }

  // Atualiza os campos
  album.AlNome = nome;
  album.Ano = ano;

  await album.save();

  // Redireciona após salvar
  redirect('/Albuns');
}

export default async function TelaEditaAlbum({ searchParams }) {
  const id = searchParams.id; // Recebe o ID vindo da query string (ex: /Albuns/edita?id=1)
  const album = await Albuns.findByPk(id);

  if (!album) {
    return <h1>Álbum não encontrado</h1>;
  }

  return (
    <div>
      <h1>Editando o Álbum</h1>

      <form action={editaAlbum}>
        {/* Campo oculto com o ID */}
        <input type="hidden" name="id" defaultValue={album.id} />

        <label htmlFor="AlNome">Nome</label> <br />
        <input
          type="text"
          name="AlNome"
          defaultValue={album.AlNome}
        />
        <br />

        <label htmlFor="Ano">Ano</label> <br />
        <input
          type="text"
          name="Ano"
          defaultValue={album.Ano}
        />
        <br />

        <button className='bt-classico'>Salvar</button>
      </form>
   
    </div>
  );
}
