const{test,expect} = require('@playwright/test')
test('validations',async({page,context})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    //radiobutton
    await page.locator('[value="radio3"]').check()
    //checkbox
    const checkoptions= ["option1","option3"]
    for(let ops of checkoptions){
        await page.locator(`input[value=${ops}]`).check()
    }
    //dropdown
    await page.locator("[id='dropdown-class-example']").selectOption('Option2')
   

    // alert
    page.on('dialog',async(location)=>{
        console.log(await location.message())
        await expect (location.message()).toBe
        ('Hello , share this practice page and share your knowledge')
        await location.accept()
    })
    await page.locator('[id="alertbtn"]').click()

//newtab
  const [newpage] = await Promise.all([
    context.waitForEvent('page'),
    await page.locator('[id="openwindow"]').click()
  ])
  const pagetitle = await newpage.title()
  console.log(pagetitle)

  //webtable

  const row = page.locator('.left-align table[id="product"] tr')
  const count = await row.count()
  console.log(count)
  for(let i =0;i<count;i++){
    const rowTxt =await row.nth(i).innerText()
    if(rowTxt.includes('JMETER')){
      const  price = await row.nth(i).locator('td').nth(2).innerText()
      expect(price).toBe("25")
    }
  }

  const rightRow= page.locator('.right-align table[id="product"] tr')
  const count2 = await row.count()
  //console.log(count2)
  for(let i =0;i<count;i++){
    const txtRow= await row.nth(i).innerText()
    if(txtRow.includes('Bangaluru')){
      const name = await row.nth(i).locator('td').nth(0).innerText()
      expect(name).toBe("Ben")
    }
//   }
  ///////////////////////////////////

const table = page.locator('.left-align table#product');

// wait until table exists
await table.waitFor();

const rows = table.locator('tr'); // don't force tbody

const courseNames = [];
const rowCount = await rows.count();

for (let i = 0; i < rowCount; i++) {
  const courseTxt = await rows
    .nth(i)
    .locator('td')
    .nth(1)
    .textContent();

  if (courseTxt) {
    courseNames.push(courseTxt.trim());
  }
}

const sorted = [...courseNames].sort((a, b) =>
  a.localeCompare(b)
);

expect(courseNames).toEqual(sorted);




  }
})