const xlsx = require('xlsx');
const wb = xlsx.readFile('MAPAO_PROFESSORA_MARIA_BERNADETE_AMGARTEN_PERES_6°_ANO_A_INTEGRAL_7H_T1_ANUAL_CONSELHO_PRIMEIRO_BIMESTRE_11052026_0717.xlsx');
const sheetName = wb.SheetNames[0];
const sheet = wb.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(sheet, {header: 1});
for(let i=0; i<Math.min(20, data.length); i++) {
  console.log(data[i]);
}
