import { Clientes } from "../../../database/tables";
import { redirect } from 'next/navigation';

async function insereClientes(formData) {
    'use server';
    const dados = {
        CNome: formData.get('nome'),
        Email: formData.get('email'),
        Numero: formData.get('numero'),
        CDataDeNascimento: formData.get('datadenascimento')
    };
    await Clientes.create(dados);
    redirect('/Clientes');
}

function telacliente() {
    return (
        <form action={insereClientes}>


            <label htmlFor="nome">Nome</label><br />
            <input type="text" name="nome" /><br />

            <label htmlFor="email">Email</label><br />
            <input type="text" name="email" /><br />

            <label htmlFor="numero">Numero</label><br />
            <input type="text" name="numero" /><br />

            <label htmlFor="datadenascimento">DataDeNascimento</label><br />
            <input type="text" name="datadenascimento" /><br />


            <button>Cadastrar</button>
        </form>
    )
}

export default telacliente;