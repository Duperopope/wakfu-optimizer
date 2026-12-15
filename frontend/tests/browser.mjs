import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const base=process.env.TEST_URL || 'http://127.0.0.1:18927';
const browser=await chromium.launch();
try {
 for(const width of [390,1440]) {
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  const page=await context.newPage();page.setDefaultTimeout(8000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);
  await page.getByText(/items affiches/).waitFor();
  assert.equal(await page.getByRole('button',{name:/^Équiper /}).count(),40);
  await page.getByRole('button',{name:'Afficher 40 objets supplémentaires'}).click();
  assert.match(await page.getByText(/items affiches/).innerText(),/^80 items/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),'Page must fit viewport');
  await page.getByRole('button',{name:'Choisir une classe',exact:true}).focus();await page.keyboard.press('Enter');
  await page.getByRole('dialog',{name:'Choisir une classe'}).waitFor();
  await page.getByRole('button',{name:/^cra( cra)?$/i}).click();
  assert.equal(await page.locator('dialog[open]').count(),0);
  await page.getByRole('button',{name:/Niveau 200/}).click();
  await page.getByRole('spinbutton',{name:'Niveau du personnage'}).fill('220');await page.keyboard.press('Enter');
  const data=await (await page.request.get(base+'/api/data?file=all_items.json')).json();
  const item=data.find(i=>i.level>=186&&i.level<=230&&i.equipment_position?.includes('HEAD'));
  assert.ok(item);
  await page.getByRole('textbox',{name:'Rechercher des objets',exact:true}).fill(String(item.id));
  await page.getByRole('button',{name:'Équiper '+item.name,exact:true}).click();
  await page.getByRole('button',{name:'Retirer '+item.name,exact:true}).waitFor();
  const ring=data.find(i=>i.level>=186&&i.level<=230&&i.equipment_position?.includes('LEFT_HAND')&&i.equipment_position?.includes('RIGHT_HAND'));
  assert.ok(ring);
  await page.getByRole('textbox',{name:'Rechercher des objets',exact:true}).fill(String(ring.id));
  await page.getByRole('button',{name:'Équiper '+ring.name,exact:true}).click();
  await page.getByRole('dialog',{name:'Choisir l’emplacement de l’anneau'}).waitFor();
  await page.getByRole('button',{name:/Anneau gauche/}).click();
  await page.getByRole('button',{name:'Retirer '+ring.name,exact:true}).waitFor();
  const hpTotal=page.locator('[data-stat="HP"]');
  const hpBefore=Number(await hpTotal.innerText());
  await page.getByRole('button',{name:'Bonus de Guilde',exact:true}).click();
  await page.getByRole('button',{name:'Enchantements',exact:true}).click();
  await page.getByRole('button',{name:/^Priorité Feu/}).focus();await page.keyboard.press('ArrowRight');
  await page.getByRole('button',{name:'enchantement',exact:true}).click();
  await page.getByRole('button',{name:'Augmenter PV',exact:true}).click();
  await page.getByRole('button',{name:'Augmenter PV',exact:true}).click();
  assert.equal(Number(await hpTotal.innerText()),hpBefore+55+2);
  await page.getByRole('button',{name:'Enchantements',exact:true}).click();
  assert.equal(Number(await hpTotal.innerText()),hpBefore+55);
  await page.getByRole('button',{name:'Enchantements',exact:true}).click();
  assert.equal(Number(await hpTotal.innerText()),hpBefore+55+2);
  await page.getByRole('button',{name:'items',exact:true}).click();
  await page.getByRole('button',{name:'enchantement',exact:true}).click();
  assert.match(await page.getByText('Somme des bonus:',{exact:false}).innerText(),/2/);
  await page.getByRole('textbox',{name:'Nom du build'}).fill('Recette clavier');
  const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Exporter le build'}).click();const download=await pending;
  const saved=await fs.readFile(await download.path());const model=JSON.parse(saved);assert.equal(model.name,'Recette clavier');assert.equal(model.level,220);assert.equal(model.characterClass,'cra');assert.ok(Object.values(model.equipment).includes(item.id));assert.equal(model.version,2);assert.deepEqual(model.settings.bonusIds,[1]);assert.equal(model.settings.enchantEnabled,true);assert.equal(model.settings.elementPriority[1],'fire');assert.equal(model.settings.runes.helmet.HP,2);
  await page.reload();await page.getByText(/items affiches/).waitFor();
  await page.getByLabel('Importer un build',{exact:true}).setInputFiles({name:'build.json',mimeType:'application/json',buffer:saved});
  await page.getByText('Build importé.',{exact:true}).waitFor();
  assert.equal(await page.getByRole('textbox',{name:'Nom du build'}).inputValue(),'Recette clavier');
  assert.equal(await page.getByRole('button',{name:'Bonus de Guilde',exact:true}).getAttribute('aria-pressed'),'true');
  assert.equal(await page.getByRole('button',{name:'Enchantements',exact:true}).getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'enchantement',exact:true}).click();
  assert.match(await page.getByText('Somme des bonus:',{exact:false}).innerText(),/2/);
  assert.equal(Number(await hpTotal.innerText()),hpBefore+55+2);
  await page.getByRole('button',{name:'Enchantements',exact:true}).click();
  assert.equal(Number(await hpTotal.innerText()),hpBefore+55);
  await page.getByRole('button',{name:'Enchantements',exact:true}).click();
  assert.equal(Number(await hpTotal.innerText()),hpBefore+55+2);
  await page.getByRole('button',{name:'items',exact:true}).click();
  const remove=page.getByRole('button',{name:'Retirer '+item.name,exact:true});await remove.focus();await page.keyboard.press('Enter');assert.equal(await remove.count(),0);
  await page.getByLabel('Importer un build',{exact:true}).setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...model,level:999}))});
  await page.getByText('Format de build invalide.',{exact:true}).waitFor();assert.equal(await page.getByRole('textbox',{name:'Nom du build'}).inputValue(),'Recette clavier');
  for (const [buffer,message] of [
    [Buffer.alloc(20001,32),'Fichier trop volumineux.'],
    [Buffer.from(JSON.stringify({...model,settings:{...model.settings,runes:{helmet:{HP:999}}}})),'Réglages du build invalides.'],
    [Buffer.from(JSON.stringify({...model,equipment:{helmet:999999999}})),'Objet incompatible ou absent des données.'],
    [Buffer.from(JSON.stringify({...model,equipment:{invalid:1}})),'Emplacement invalide.']
  ]) {
    await page.getByLabel('Importer un build',{exact:true}).setInputFiles({name:'invalid.json',mimeType:'application/json',buffer});
    await page.getByText(message,{exact:true}).waitFor();
    assert.equal(await page.getByRole('textbox',{name:'Nom du build'}).inputValue(),'Recette clavier');
  }
  const checkDownload=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter le build'}).click();
  const unchanged=JSON.parse(await fs.readFile(await (await checkDownload).path()));
  assert.deepEqual(unchanged.settings,model.settings,'Invalid imports must preserve all settings');
  const legacy={...model,version:1};delete legacy.settings;
  await page.getByLabel('Importer un build',{exact:true}).setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(legacy))});
  await page.getByText('Build v1 importé avec les réglages par défaut.',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Bonus de Guilde',exact:true}).getAttribute('aria-pressed'),'false');
  assert.equal(await page.getByRole('button',{name:'Enchantements',exact:true}).getAttribute('aria-pressed'),'false');
  await page.getByRole('button',{name:'Choisir une classe',exact:true}).click();await page.keyboard.press('Escape');assert.equal(await page.locator('dialog[open]').count(),0);
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const violations=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});return r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});
  assert.deepEqual(violations,[]);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,'layout, keyboard, class, level, equip/remove, export/import, invalid import, modal escape');
  if(process.env.CAPTURE_DIR) await page.screenshot({path:process.env.CAPTURE_DIR+'/optimizer-'+width+'.png',fullPage:false});
  await context.close();
 }
} finally {await browser.close();}
