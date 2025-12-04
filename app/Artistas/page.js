'use server';

import { Artista } from "../../database/tables"; // caminho corrigido
import { redirect } from "next/navigation";

// Função para deletar artista
async function deletarArtista(formData) {
  'use server';
  const Artista_Id = formData.get('id');

  // Busca o artista no banco
  const artista = await Artista.findByPk(Artista_Id);

  // Verifica se existe
  if (!artista) {
    console.error(`Artista com ID ${Artista_Id} não encontrado.`);
    return;
  }

  await artista.destroy();
  redirect('/Artistas');
}

// Página de listagem de artistas
export default async function TelaArtista() {
  const artistas = await Artista.findAll();

  if (!artistas || artistas.length === 0) {
    return <h1>Nenhum artista cadastrado</h1>;
  }

  return (
    <>
      <h1>Lista de Artistas</h1>
      <a href="/Artistas/Novo">Cadastrar Artista</a>

      <table border="1">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Biografia</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {artistas.map((fil) => (
            <tr key={fil.Artista_Id}>
              <td>{fil.Nome}</td>
              <td>{fil.Biografia}</td>
              <td>
                {/* Formulário para editar */}
                <form action="/Artistas/Edita">
                  <input type="hidden" name="id" defaultValue={fil.Artista_Id} />
                  <button type="submit">Editar</button>
                </form>

                {/* Formulário para deletar */}
                <form action={deletarArtista}>
                  <input type="hidden" name="id" defaultValue={fil.Artista_Id} />
                  <button type="submit">Excluir</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
