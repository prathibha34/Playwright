import {test} from "@playwright/test"

test("verify the web table", async({page}) =>{
    await page.goto("file:///C:/Users/EnugurthiPrathibha/Downloads/WebTable.html");
    await page.waitForTimeout(3000);
    console.log("login successfully");

    //count the row,col
    const rows = await page.locator("//table[@id='idCourse']/tbody/tr").count();
    await page.waitForTimeout(3000);
    const col = await page.locator("//table[@id='idCourse']/tbody/tr[1]/td").count();
    await page.waitForTimeout(3000);
    const row_cols = await page.locator("//table[@id='idCourse']/tbody/tr/td").count();
    await page.waitForTimeout(3000);
    console.log("rows count"+ "  "+ rows);
    await page.waitForTimeout(3000);
    console.log("col count"+ "  "+col);
    await page.waitForTimeout(3000);
    console.log("row_cols count"+ "  "+row_cols);
    await page.waitForTimeout(3000);

    //retrive the text data from particular data

    const data = await page.locator("//table[@id='idCourse']/tbody/tr[2]/td[2]").textContent();
    await page.waitForTimeout(3000);
    console.log("retrieve the data"+ "  "+data?.trim());

     //retrive the text data from particular data

     for(let i=0;i<=rows; i++){
        const Tabledata = await page.locator("//table[@id='idCourse']/tbody/tr["+i+"]/td[2]").allTextContents();
        console.log(Tabledata);
     }



})