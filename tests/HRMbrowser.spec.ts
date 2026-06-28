import {chromium, firefox, test} from '@playwright/test';

test("verify browser", async()=>{
        //--Test Steps
// const context = await browser.newContext(); //--New Browser Context
// const page = await context.newPage(); //--New Page
// await page.goto("https://ctcorphyd.com/SureshIT/login.php");
// console.log("Application Opened");



//   const browser = await firefox.launch({headless:false});
const browser = await chromium.launch({headless:false, channel:"msedge"});

  const page = await browser.newPage();
  await page.goto("https://ctcorphyd.com/SureshIT/login.php");
  console.log("Application Opened");
  await browser.close();

});