// app/Fornecedores/Edita/page.js
'use server';

import { Fornecedors } from "../../../database/tables"; // Caminho corrigido
import { redirect } from "next/navigation";
import "../../CSS/cadastro.css";

async function editaFornecedor(formData) {
  'use server';

  const id = formData.get('id');
  const nome = formData.get('FNome');
  const anoInicio = formData.get('AnoDeInicioDeColaboracao');
  const anoFim = formData.get('AnoDeFimDeColaboracao');

  const fornecedor = await Fornecedors.findByPk(id);

  if (!fornecedor) {
    console.error(`Fornecedor com ID ${id} não encontrado.`);
    return;
  }

  fornecedor.FNome = nome;
  fornecedor.AnoDeInicioDeColaboracao = anoInicio;
  fornecedor.AnoDeFimDeColaboracao = anoFim;

  await fornecedor.save();

  redirect('/Fornecedores');
}

export default async function TelaEditaFornecedor({ searchParams }) {
  const id = searchParams.id;
  const fornecedor = await Fornecedors.findByPk(id);

  if (!fornecedor) {
    return <h1>Fornecedor não encontrado</h1>;
  }

  return (
    <>
      <h1>Editando o Fornecedor</h1>

      <form action={editaFornecedor}>
        <input type="hidden" name="id" defaultValue={fornecedor.id} />

        <label htmlFor="FNome">Nome</label><br/>
        <input type="text" name="FNome" defaultValue={fornecedor.FNome} /><br/>

        <label htmlFor="AnoDeInicioDeColaboracao">Ano de Início</label><br/>
        <input type="text" name="AnoDeInicioDeColaboracao" defaultValue={fornecedor.AnoDeInicioDeColaboracao} /><br/>

        <label htmlFor="AnoDeFimDeColaboracao">Ano de Fim</label><br/>
        <input type="text" name="AnoDeFimDeColaboracao" defaultValue={fornecedor.AnoDeFimDeColaboracao} /><br/>

        <button type="submit">Salvar</button>
      </form>
    </>
  );
}

