//Servidor estatico.ts

import * as http from "http";
import * as fs from "fs";
import * as path from "path";

import { fileURLToPath } from "url";

const _filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(_filename);

//Crear servidor con arrow function
const servidor = http.createServer((req: any, res: any)=> {
    const archivo = path.join(__dirname, "..", "public", "saludo.html");

    fs.readFile(archivo, (error: any, contenido: any)=> {
        if(error){
            res.writeHead(404, {"Content-Type": "text/plain"});
            res.end("Archivo no encontrado");
            return;
        }
        //no se calcula nada simplemente se entrega el html tal cual.
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(contenido);
    });
});

servidor.listen(3005, ()=> console.log("Servidor escuchando en http://localhost:3005"))