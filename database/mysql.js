import { Sequelize } from "sequelize";
import pg from 'pg';

const mysql = new Sequelize({
  dialect: 'postgres',
  dialectModule:pg,
  host: 'dpg-d4oujsq4i8rc73b14n1g-a',
  port: '5432',
  database: 'almanaque',
  username: 'almanaque_user',
password: 'd1o6fvJ51LWxbaZ6sDaAiSFqkXIT7xi5',

});
/*import mysql2 from 'mysql2';

const mysql = new Sequelize({
  dialect: 'mysql',
  dialectModule:mysql2,
  host: 'localhost',
  port: '3306',
  database: 'Almanaque',
  username: 'root',
password: 'root',

});*/

export default mysql;