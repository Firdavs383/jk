let o_soni = prompt("Sinifdagi oquvchilar sonini kiriting");
let o_ismi = prompt("O'qituvchi ismi");
let guruh = prompt("Guruh raqami");

if (o_soni.length > 0) {
  o_soni;
} else {
  alert("Oquvchilar soni notogri kiritilgan");
}
if (o_ismi.length > 0) {
  o_ismi = o_ismi.toLowerCase();
} else {
  alert("O'qituvchi ismi notogri kiritilgan");
}
if (guruh.length > 0) {
  guruh;
} else {
  alert("Guruh soni notogri kiritilgan");
}

let kurs = {
  Oqituvchi_ismi: o_ismi,
  Oquvchilar_soni: o_soni,
  Guruh_raqami: guruh,
};
console.log("kurs=>>>>>", kurs);
