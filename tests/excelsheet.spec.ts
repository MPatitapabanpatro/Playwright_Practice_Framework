import {test} from "@playwright/test";
import excel from "exceljs";
import path from "path"
// test("single cell data fetch",async()=>{
//     let book = new excel.Workbook();
//     await book.xlsx.readFile(path.join(__dirname,"../TestData/ExcelSheet.xlsx"));
//    let sheet =  await book.getWorksheet("Sheet1");

//   //  let data =  await sheet!.getRow(1).getCell(1).toString();
//   //  console.log(data)


//   //Multiple data access
//   // let sheet = await book.getWorksheet("Sheet2");
//   // for(let row = 1; row<=sheet!.actualRowCount;row++){
//   //     for(let col =1 ; col<=sheet!.actualColumnCount;col++){
//   //       let data = sheet!.getRow(row).getCell(col).toString();
//   //       console.log(data);
//   //     }
//   // }
// })


test.only('writing data in excel',async()=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../TestData/ExcelSheet.xlsx"))

    let sheet=await book.getWorksheet("Sheet4")
    if(!sheet){
        sheet=await book.addWorksheet("Sheet4")
    }

    sheet.getRow(1).getCell(1).value="Playwright"

    await book.xlsx.writeFile(path.join(__dirname,"../TestData/ExcelSheet.xlsx"))

})