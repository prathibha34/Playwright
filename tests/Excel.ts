import * as xlsx from'xlsx';

let workbook = xlsx.readFile("C:/Users/EnugurthiPrathibha/OneDrive - Ramp Group Technologies/Documents/test.xlsx");
let sheet = workbook.Sheets["test"];
console.log(sheet);

//coverting Excel to json format
let data: any[] = xlsx.utils.sheet_to_json(sheet);
console.log(data);

let rowcount =data.length;
for(let r=0; r<rowcount; r++){


let empid = data[r].EmpID;
let name = data[r].EmpName;
let email = data[r].EmpEmail;
let num = data[r].EmpNo;

console.log(empid +"||"+ name +"||"+ email+ "||" + num);

}
//write the data
xlsx.utils.sheet_add_aoa(sheet,[["pravalika"]],{origin:"B6"});
//save the data
xlsx.writeFile(workbook, "C:/Users/EnugurthiPrathibha/OneDrive - Ramp Group Technologies/Documents/test.xlsx");
console.log("write the data")