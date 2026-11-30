import {test,expect} from "@playwright/test";
import data from "../TestData/ValidAndInvalidData.json" 
// Here no need of parsing the json obect to Typescript obejct it is implicitly parsed and whole data is present in data 

// let ValidAndInValidDataFile = fs.readFileSync(path.join(__dirname,"../TestData/ApplicationMultipleData.json"),"utf-8");
// let VaINVData = JSON.parse(ValidAndInValidDataFile);

/**Instade of doing like this 
 * taking the file
 * parsing the json object to Typescript object 
 * we have one more way and the suggested way is the next one  */

test.only("Application impimentation with separate Valid and invalid data",async({page})=>{
    

  // Code is repeted twice once for valid and once for invalid 

    // for(let d of data.valid){
    //   await page.goto(d.url);
    //   await page.getByLabel("Username",{exact:true}).fill(d.username);
    //   await page.getByLabel("Password",{exact:true}).fill(d.password);
    //   await page.getByRole("button",{name:"Submit",exact:true}).click();
    //   // await page.waitForTimeout(1000);
    //   let title = await page.title();
    //   if(title=="Logged In Successfully | Practice Test Automation"){
    //     console.log("Valid Cred")
    //   }else {
    //     console.log("Invlaid Cred ")
    //   }
    // }

    // for(let d of data.invalid){
    //   await page.goto(d.url);
    //   await page.getByLabel("Username",{exact:true}).fill(d.username);
    //   await page.getByLabel("Password",{exact:true}).fill(d.password);
    //   await page.getByRole("button",{name:"Submit",exact:true}).click();
    //   // await page.waitForTimeout(1000);
    //   let title = await page.title();
    //   if(title=="Logged In Successfully | Practice Test Automation"){
    //     console.log("Valid Cred")
    //   }else {
    //     console.log("Invlaid Cred ")
    //   }
    // }


    //No need of teaching this

    // only once for both
    for(let key in data){
      console.log(key);
     let akey = key as keyof typeof data;
      for(let d of data[akey]){
        await page.goto(d.url);
        await page.getByLabel("Username",{exact:true}).fill(d.username);
        await page.getByLabel("Password",{exact:true}).fill(d.password);
        await page.getByRole("button",{name:"Submit",exact:true}).click();
        // await page.waitForTimeout(1000);
      let title = await page.title();
      if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("Valid Cred")
      }else {
        console.log("Invlaid Cred ")
      }
      }
    }
})