let numgattitotali = 44;
let numgattiinfila = 6;

let numfile = Math.floor (numgattitotali / numgattiinfila); 
console.log(numfile);

let numrimastifuori = numgattitotali % numgattiinfila;
console.log(numrimastifuori);

let nummancanti= numgattiinfila - numrimastifuori;
console.log(nummancanti);

console.log(`ci sono ${numfile} file di gatti e ne mancano ${numeromancanti} per una nuova fila con un avanzo di ${numrimastifuori}`);
