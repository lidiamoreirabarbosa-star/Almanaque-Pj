import { Artista } from "../../../database/tables";
import { redirect } from 'next/navigation';

async function insereArtistas(formData) {
    'use server';
    const dados = {
        ANome: formData.get('nome'),
        ADatadeNascimento: formData.get('datadenascimento')
    };
    await Artista.create(dados);
    redirect('/Artistas');
}

function telaartista() {
    return (
        <form action={insereArtistas}>


            <label htmlFor="nome">Nome</label><br />
            <input type="text" name="nome" /><br />

            <label htmlFor="datadenascimento">DataDeNascimento</label><br />
            <input type="text" name="datadenascimento" /><br />


            <button>Cadastrar</button>
        </form>
    )
}

export default telaartista;