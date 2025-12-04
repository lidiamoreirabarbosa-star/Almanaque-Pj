import"../CSS/listagem.css";

import {Albuns} from "../../database/tables";
import { redirect } from "next/navigation";
import"../CSS/menu.css";

async function deletarAlbuns(formData){
    'use server';
    const id = formData.get('id');
    const albuns = await Albuns.findByPk(id);
    await albuns.destroy();
    redirect('/Albuns');
}

async function telaalbun() {
    const albuns = await Albuns.findAll();
    console.log(albuns);
    return (
        <div>
        <h1> Lista de Albuns </h1>
        <a href="/Albuns/Novo">Cadastrar Albuns</a>
        <table border ="1">
            <thead>
                <tr>
                    
                    <th>Nome</th>
                    <th>Ano</th>
                   
                </tr>
            </thead>
            <tbody>
                {
                    albuns.map(function(fil){
                         return (
                            <tr key = {fil.id}>
                                <td>{fil.AlNome}</td>
                                <td>{fil.Ano}</td>
                                <td> 
                                    
                                <form action = {'/Albuns/Edita'}>
                                 <input type="hidden" name = "id" defaultValue={fil.id} />
                                     <button>Editar</button>
                                     </form>
                                     
                                     <form action = {deletarAlbuns}>
                                        <input type = "hidden" name = "id" defaultValue={Albuns.id}/>
                                        <button >Exluir</button>
                                        </form>
                                    </td>
                               
                            </tr>
                         );

                    })
 }
            </tbody>
        </table>
        </div>
    );
}
export default telaalbun;