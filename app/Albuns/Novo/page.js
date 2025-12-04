import { Albuns } from "../../../database/tables";
import { redirect } from 'next/navigation';

import "../../CSS/cadastro.css";

async function insereAlbun(formData) {
    'use server';
    const dados = {
        AlNome: formData.get('nome'),
        Ano: formData.get('ano')
    };
    await Albuns.create(dados);
    redirect('/Albuns');
}

function telaalbun() {
    return (
        <div>
 <form action={insereAlbun}>


<label htmlFor="nome">Nome</label><br />
<input type="text" name="nome" /><br />

<label htmlFor="ano">Ano</label><br />
<input type="text" name="ano" /><br />


<button className='bt-classico' >  Cadastrar</button>
</form>
        </div>
       
    )
}

export default telaalbun;