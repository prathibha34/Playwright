import {test} from "@playwright/test";

// test.beforeAll(async () =>{
//     console.log("Application opened");

// });

// test.afterAll(async () =>{
//     console.log("Application closed");

// });
test.beforeEach(async () =>{
    console.log("Application opened");

});

test.afterEach(async () =>{
    console.log("Application closed");

});

test("sample method1", async ()=>{
    console.log("login Application");

});
test("sample method2", async ()=>{
    console.log("logout Application");

})