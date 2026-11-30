import {test,expect} from "@playwright/test";
import fs from "fs";
import path from "path"

//Single Data
// let dataFile = fs.readFileSync(path.join(__dirname,"../TestData/Singledata.json",),"utf-8"); //"D:/Downloads/PW/TestData/jsondata.json" (Single file data);
// let data = JSON.parse(dataFile)
// test("Reading single data",async()=>{
//   console.log(data.greet);
// })

//Multiple Data
// let datafile = fs.readFileSync(path.join(__dirname,"../TestData/MultipleData.json"),"utf-8");
// let datas = JSON.parse(datafile)
// test("Reading Multiple data",async()=>{
//     for (let data of datas){
//       console.log(data.greet);
//     }
// })


//Single data in Application
// let ApplicationDataFile = fs.readFileSync(path.join(__dirname,"../TestData/ApplicationSingleData.json"),"utf-8");
// let appData = JSON.parse(ApplicationDataFile);
// test("Application impimentation Single data",async({page})=>{
//   await page.goto(appData.url);
//   await page.getByLabel("Username",{exact:true}).fill(appData.username);
//   await page.getByLabel("Password",{exact:true}).fill(appData.password);
//   await page.getByRole("button",{name:"Submit",exact:true}).click()
//   let title = await page.title();
//   expect(title).toContain("Logged In Successfully | Practice Test Automation")
// })


//Multiple Data in application

let ApplicationMultipleDataFile = fs.readFileSync(path.join(__dirname,"../TestData/ApplicationMultipleData.json"),"utf-8");
let appMulData = JSON.parse(ApplicationMultipleDataFile);
test.only("Application impimentation Multiple data",async({page})=>{
  for(let data of appMulData){
    await page.goto(data.url);
    await page.getByLabel("Username",{exact:true}).fill(data.username);
    await page.getByLabel("Password",{exact:true}).fill(data.password);
    await page.getByRole("button",{name:"Submit",exact:true}).click();
    // await page.waitForTimeout(1000);
    let title = await page.title();
    if(title=="Logged In Successfully | Practice Test Automation"){
      console.log("Valid Cred")
    }else {
      console.log("Invlaid Cred ")
    }
  }
})



