import {test} from "@playwright/test";

test("verify Dropdown and checkboxes",async({page}) => {

    await page.goto("https://jqueryui.com/droppable/");
    await page.waitForTimeout(3000);
   console.log("application opened");
   const frame = await page.frameLocator("//iframe[@class='demo-frame']");
   await frame.locator("#draggable").dragTo(frame.locator('#droppable'));
   await page.waitForTimeout(3000);
    


});

