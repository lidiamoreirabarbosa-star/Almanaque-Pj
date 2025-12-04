'use server';

import { Clientes } from "../../database/tables";
import { redirect } from "next/navigation";

// Função para deletar cliente
async function deletarCliente(formData) {
  'use server';
  const id = formData.get('id');
  const cliente = await Clientes.findByPk(id);

  if (!cliente) {
    console.error(`Cliente com ID ${id} não encontrado.`);
    return;
  }

  await cliente.destroy();
  redirect('/Clientes');
}

// Página da lista de clientes
export default async function TelaClientes() {
  const clientes = await Clientes.findAll();

  return (
    <>
      <h1>Lista de Clientes</h1>
      <a href="/Clientes/Novo">Cadastrar Cliente</a>

      <table border="1">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Número</th>
            <th>Data de Nascimento</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.id}>
              <td>{cliente.CNome}</td>
              <td>{cliente.Numero}</td>
              <td>{cliente.CDataDeNascimento}</td>
              <td>{cliente.Email}</td>
              <td>
                {/* Botão de editar */}
                <form action="/Clientes/Edita">
                  <input type="hidden" name="id" defaultValue={cliente.id} />
                  <button type="submit">Editar</button>
                </form>

                {/* Botão de excluir */}
                <form action={deletarCliente}>
                  <input type="hidden" name="id" defaultValue={cliente.id} />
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
