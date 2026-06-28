import * as xlsx from'xlsx';
import {test} from "@playwright/test";

test("verify the login page with excel data", async({page})=>{

    //Read the data from excel
let workbook = xlsx.readFile("C:/Users/EnugurthiPrathibha/OneDrive - Ramp Group Technologies/Documents/test.xlsx");
let sheet = workbook.Sheets["Sheet1"];
console.log(sheet);

//coverting Excel to json format
let data: any[] = xlsx.utils.sheet_to_json(sheet);
console.log(data);

//apply to application

let Excelusename = data[0].username;
let Excelpassword = data[0].Password;

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill(Excelusename);
    await page.locator("//input[@name='txtPassword']").fill(Excelpassword);
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");

});