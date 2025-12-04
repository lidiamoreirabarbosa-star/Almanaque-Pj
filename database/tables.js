import { DataTypes } from "sequelize";
import mysql from "./mysql.js";


const Albuns = mysql.define('Albuns',{

    AlNome: DataTypes.STRING,
    Ano: DataTypes.SMALLINT,
    

});
const Artista = mysql.define('Artista',{
    Artista_Id: {
        type: DataTypes.INTEGER, primaryKey: true,autoIncrement: true
    },
    Nome: DataTypes.STRING,
    Biografia: DataTypes.STRING    

}, {timestamps:false});
const Fornecedors = mysql.define('Fornecedors',{
    
    FNome: DataTypes.STRING,
    AnoDeInicioDeColaboracao: DataTypes.DOUBLE,
    AnoDeFimDeColaboracao: DataTypes.DOUBLE

});
const Clientes = mysql.define('Clientes',{
    Numero: DataTypes.DOUBLE,
    Email: DataTypes.STRING,
    CNome: DataTypes.STRING,
    CDataDeNascimento : DataTypes.DATE
   
});
const Pedido = mysql.define('Pedido',{
    DatadePedido: DataTypes.DATEONLY,
    Status: DataTypes.STRING
});
const Entrega = mysql.define('Entrega',{
    DataPrevista: DataTypes.DATEONLY,
    DataEntrega: DataTypes.DATEONLY,
    DataDeSaida: DataTypes.DATEONLY,
   StatusEnttrega: DataTypes.STRING
});
const Endereco = mysql.define('Endereco',{
    Rua: DataTypes.STRING,
    Bairro: DataTypes.STRING,
    UF: DataTypes.STRING,
    NumeroImovel: DataTypes.INTEGER,
    Referencia: DataTypes.TEXT,
    CPE: DataTypes.INTEGER
    
});
Pedido.belongsToMany(Albuns, { through: 'Pedido_Albuns' });
Albuns.belongsToMany(Pedido, { through: 'Pedido_Albuns' });

Artista.belongsToMany(Albuns,{through: 'Artista_Albuns'});
Albuns.belongsToMany(Artista,{through: 'Artista_Albuns'});

Clientes.belongsToMany(Endereco,{through: 'Endereco_Cliente'});
Endereco.belongsToMany(Clientes,{through: 'Endereco_Cliente'});

Clientes.hasMany(Pedido);
Pedido.belongsTo(Clientes);

Fornecedors.hasMany(Albuns);
Albuns.belongsTo(Fornecedors);

Pedido.hasOne(Entrega);
Entrega.belongsTo(Pedido);

mysql.sync();
export { Albuns,Artista,Fornecedors,Clientes,Pedido,Entrega,Endereco };
