import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
export function testDb(){const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync(new URL('../drizzle/0000_menus.sql',import.meta.url),'utf8'));return {prepare(sql){const prep=db.prepare(sql);return {bind(...v){return{async first(){return prep.get(...v)},async all(){return{results:prep.all(...v)}},async run(){const r=prep.run(...v);return{meta:{changes:Number(r.changes)}}}}}}},close(){db.close()}}}
