'use server';

import { Clientes } from "../../../database/tables"; // << Corrigido para três níveis acima
import { redirect } from "next/navigation";

// Função para editar cliente
async function editaCliente(formData) {
  'use server';
  const id = formData.get('id');
  const nome = formData.get('CNome');
  const numero = formData.get('Numero');
  const nascimento = formData.get('CDataDeNascimento');
  const email = formData.get('Email');

  const cliente = await Clientes.findByPk(id);
  if (!cliente) {
    console.error(`Cliente com ID ${id} não encontrado.`);
    return;
  }

  cliente.CNome = nome;
  cliente.Numero = numero;
  cliente.CDataDeNascimento = nascimento;
  cliente.Email = email;

  await cliente.save();
  redirect('/Clientes');
}

// Página de edição
export default async function TelaEditaCliente({ searchParams }) {
  const id = searchParams.id;
  const cliente = await Clientes.findByPk(id);

  if (!cliente) {
    return <h1>Cliente não encontrado</h1>;
  }

  return (
    <>
      <h1>Editando o Cliente</h1>
      <form action={editaCliente}>
        <input type="hidden" name="id" defaultValue={cliente.id} />

        <label htmlFor="CNome">Nome</label> <br />
        <input type="text" name="CNome" defaultValue={cliente.CNome} />
        <br />

        <label htmlFor="Numero">Número</label> <br />
        <input type="text" name="Numero" defaultValue={cliente.Numero} />
        <br />

        <label htmlFor="CDataDeNascimento">Data de Nascimento</label> <br />
        <input type="date" name="CDataDeNascimento" defaultValue={cliente.CDataDeNascimento} />
        <br />

        <label htmlFor="Email">Email</label> <br />
        <input type="email" name="Email" defaultValue={cliente.Email} />
        <br />

        <button type="submit">Salvar</button>
      </form>
    </>
  );
}
