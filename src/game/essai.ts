import { appliquerReponse } from "./scoring";

let e = { score: 0, combo: 0 };
e = appliquerReponse(e, false);
console.log(e);
e = appliquerReponse(e, true);
console.log(e);
e = appliquerReponse(e, true);
console.log(e);
e = appliquerReponse(e, false);
console.log(e);