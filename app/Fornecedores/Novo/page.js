import { Fornecedors } from "../../../database/tables";
import { redirect } from 'next/navigation';

async function insereFornecedores(formData) {
  'use server';

  const dados = {
    FNome: formData.get('nome'),
    AnoDeInicioDeColaboracao: formData.get('anoDeInicioDeColaboracao'),
    AnoDeFimDeColaboracao: formData.get('anoDeFimDeColaboracao'),
  };

  await Fornecedors.create(dados);
  redirect('/Fornecedores');
}

function telafornecedor() {
  return (
    <form action={insereFornecedores}>
      <label htmlFor="nome">Nome</label><br />
      <input type="text" name="nome" /><br />

      <label htmlFor="anoDeInicioDeColaboracao">Ano Início de Colaboração</label><br />
      <input type="text" name="anoDeInicioDeColaboracao" /><br />

      <label htmlFor="anoDeFimDeColaboracao">Ano Fim de Colaboração</label><br />
      <input type="text" name="anoDeFimDeColaboracao" /><br />

      <button>Cadastrar</button>
    </form>
  );
}

export default telafornecedor;
