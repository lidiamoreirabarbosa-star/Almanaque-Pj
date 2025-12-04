import { Fornecedors } from "../../database/tables";
import { redirect } from "next/navigation";

async function deletarFornecedor(formData) {
  'use server';
  const id = formData.get('id');
  const fornecedor = await Fornecedors.findByPk(id);

  if (!fornecedor) {
    console.error(`Fornecedor com id ${id} não encontrado.`);
    return;
  }

  await fornecedor.destroy();
  redirect('/Fornecedores');
}

async function telafornecedor() {
  const fornecedors = await Fornecedors.findAll();

  return (
    <>
      <h1>Lista de Fornecedores</h1>
      <a href="/Fornecedores/Novo">Cadastrar Fornecedor</a>
      <table border="1">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Ano de Início de Colaboração</th>
            <th>Ano de Fim de Colaboração</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {fornecedors.map((fil) => (
            <tr key={fil.id}>
              <td>{fil.FNome}</td>
              <td>{fil.AnoDeInicioDeColaboracao}</td>
              <td>{fil.AnoDeFimDeColaboracao}</td>
              <td>
                {/* Editar */}
                <form action="/Fornecedores/Edita">
                  <input type="hidden" name="id" defaultValue={fil.id} />
                  <button type="submit">Editar</button>
                </form>

                {/* Excluir */}
                <form action={deletarFornecedor}>
                  <input type="hidden" name="id" defaultValue={fil.id} />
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

export default telafornecedor;
