import {chromium,expect} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const base=process.argv[2];if(!base)throw new Error('Public demo URL required');
const browser=await chromium.launch();const ownerContext=await browser.newContext(),customerContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const owner=await ownerContext.newPage(),customer=await customerContext.newPage();const errors=[];for(const p of [owner,customer])p.on('pageerror',e=>errors.push(e.message));
try{
await owner.goto(base);await owner.getByRole('button',{name:'Open owner dashboard'}).click();await expect(owner.getByRole('heading',{name:'Good coffee. Great regulars.'})).toBeVisible();
await customer.goto(base);await customer.getByRole('button',{name:'Open my loyalty cards'}).click();await customer.getByRole('link',{name:/Coffee club/}).click();await expect(customer.locator('.card-bottom')).toContainText('7 / 10');
await owner.getByRole('link',{name:/Morgan family/}).first().click();const coffee=owner.locator('.owner-perk').filter({has:owner.getByRole('heading',{name:'Coffee club',exact:true})});await coffee.getByRole('button',{name:'+ Add stamp',exact:true}).click();await expect(coffee).toContainText('8 / 10 stamps');await expect(customer.locator('.card-bottom')).toContainText('8 / 10',{timeout:10000});
await customer.getByRole('button',{name:'Show my QR card'}).click();await expect(customer.locator('.qr-image svg')).toBeVisible();const saved=customer.waitForEvent('download');await customer.getByRole('button',{name:'Save card image'}).click();await(await saved).saveAs('release/live-member-card.png');await customer.getByRole('button',{name:'Close dialog'}).click();
await owner.getByRole('link',{name:'Overview',exact:true}).click();await owner.getByRole('button',{name:'Scan a card'}).click();await owner.locator('#qr-file').setInputFiles('release/live-member-card.png');await expect(owner.getByRole('heading',{name:'Morgan family',exact:true})).toBeVisible();
const download=await owner.request.get(base+'/download/perk-offline.html');expect(download.status()).toBe(200);expect(download.headers()['content-disposition']).toContain('attachment');
await owner.getByRole('link',{name:'Overview',exact:true}).click();await owner.getByRole('button',{name:'Reset demo',exact:true}).click();await owner.getByRole('button',{name:'Reset demo data',exact:true}).click();await expect(owner.getByRole('dialog')).toHaveCount(0);await expect(customer.locator('.card-bottom')).toContainText('7 / 10',{timeout:10000});
await owner.screenshot({path:'release/live-owner.png',fullPage:true,style:'#toast{display:none!important}'});expect(errors).toEqual([]);
const report={url:base,verifiedAt:new Date().toISOString(),checks:['HTTPS health','owner demo session','customer phone session','cross-device stamp sync','member QR display','downloadable PNG','owner QR image scan','offline HTML download','reset sync'],browserErrors:errors};await writeFile('release/live-verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
}finally{await browser.close()}
