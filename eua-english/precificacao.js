/* Localized pricing engine: no FX conversions. */
function calculatePricing(data){
 const {prices,coeff,extra,hours,wage,yieldCount,fee,margin,markup,manual,mode,method}=data;
 const vals=[...Object.values(prices),extra,hours,wage,yieldCount,fee,margin,markup,manual];
 if(vals.some(v=>!Number.isFinite(v)||v<0)||!Number.isInteger(yieldCount)||yieldCount<1||fee>=100||margin>=100||method==='margin'&&margin+fee>=100)return null;
 const ingredients=Object.entries(coeff).reduce((sum,[id,ratio])=>sum+prices[id]*ratio,0);
 const material=ingredients+extra,labor=hours*wage,batch=material+labor,unit=batch/yieldCount,hundred=unit*100;
 const base=mode==='avulso'?unit:hundred;
 const raw=method==='margin'?base/(1-(margin+fee)/100):method==='markup'?base*(1+markup/100)/(1-fee/100):manual/(mode==='avulso'?100:1);
 const sale=Math.ceil(raw*100-1e-8)/100,revenue=mode==='avulso'?sale*100:sale,fees=revenue*fee/100,net=revenue-fees,surplus=net-hundred;
 return {ingredients,material,labor,batch,unit,hundred,sale,revenue,fees,net,surplus,effective:revenue?surplus/revenue*100:0};
}
if(typeof module!=='undefined'&&module.exports)module.exports=calculatePricing;
if(typeof document!=='undefined')(()=>{
const cfg={"locale":"en-US","currency":"USD","prefix":"$","coeff":{"flour":0.33069339327731634,"egg":0.4166666666666667,"filling":0.5511556554621939,"potato":0.27557782773109696,"butter":0.27557782773109696,"crumbs":0.7054792389916081,"oil":0.5283441047162968},"text":{"units":"Finished, saleable pieces","other":"Remaining ingredients + utilities + packaging","hours":"Hours of your work","rate":"Value of one hour of work","fees":"Sales fees / taxes charged on revenue (%)","feeHint":"Editable example: payment or marketplace fees; add applicable taxes","invalid":"Check values, yield, and percentages. Margin + fees must be below 100%.","saleunit":"Selling price per piece","sale100":"Selling price per 100 pieces","estimated":"If 100 pieces sell: ","netrev":"Revenue after entered fees: ","effective":"Effective margin: ","actualprice":"Your price entered · test local demand.","based":"Calculated price for your selected target · compare with market menus.","negative":"At this price, the entered costs are not covered."}};
const $=id=>document.getElementById('cost-'+id),keys=Object.keys(cfg.coeff);
const ids=[...keys,'extra','hours','wage','yield','fee','margin','markup','manual'], fields=ids.map($);
const outputs=['material','labor','batch','unit','hundred','sale','surplus'];
const fmt=n=>n.toLocaleString(cfg.locale,{style:'currency',currency:cfg.currency,maximumFractionDigits:2}),pct=n=>n.toLocaleString(cfg.locale,{maximumFractionDigits:1})+'%';
let mode='cento',method='margin';
const groups=[...document.querySelectorAll('[data-sale-mode]')],methods=[...document.querySelectorAll('[data-price-method]')],markupButtons=[...document.querySelectorAll('[data-markup]')],marginButtons=[...document.querySelectorAll('[data-margin]')];
const set=(group,key,value)=>group.forEach(b=>{const yes=b.dataset[key]===String(value);b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes))});
const get=id=>$(id).valueAsNumber;
function recalc(){
 set(markupButtons,'markup',get('markup'));set(marginButtons,'margin',get('margin'));
 $('sale-label').textContent=mode==='avulso'?cfg.text.saleunit:cfg.text.sale100;
 const invalid=fields.some(f=>!Number.isFinite(f.valueAsNumber)||f.valueAsNumber<Number(f.min)||f.valueAsNumber>Number(f.max));
 const data={prices:Object.fromEntries(keys.map(id=>[id,get(id)])),coeff:cfg.coeff,extra:get('extra'),hours:get('hours'),wage:get('wage'),yieldCount:get('yield'),fee:get('fee'),margin:get('margin'),markup:get('markup'),manual:get('manual'),mode,method};
 const result=invalid?null:calculatePricing(data);
 if(!result){outputs.forEach(id=>$(id).textContent='—');$('effective').textContent=cfg.text.effective+'—';$('revenue').textContent='—';$('net').textContent='—';$('guidance').textContent=cfg.text.invalid;$('guidance').classList.remove('met');return;}
 outputs.forEach(id=>$(id).textContent=fmt(result[id]));
 $('effective').textContent=cfg.text.effective+(result.revenue?pct(result.effective):'—');
 $('revenue').textContent=cfg.text.estimated+fmt(result.revenue);
 $('net').textContent=cfg.text.netrev+fmt(result.net);
 $('guidance').classList.toggle('met',result.surplus>=0&&result.revenue>0);
 $('guidance').textContent=result.surplus<0?cfg.text.negative:method==='manual'?cfg.text.actualprice:cfg.text.based;
}
groups.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.saleMode;set(groups,'saleMode',mode);recalc()}));
methods.forEach(b=>b.addEventListener('click',()=>{method=b.dataset.priceMethod;set(methods,'priceMethod',method);for(const k of ['margin','markup','manual'])document.getElementById(k+'-controls').hidden=k!==method;recalc()}));
marginButtons.forEach(b=>b.addEventListener('click',()=>{$('margin').value=b.dataset.margin;recalc()}));
markupButtons.forEach(b=>b.addEventListener('click',()=>{$('markup').value=b.dataset.markup;recalc()}));
fields.forEach(f=>f.addEventListener('input',recalc));recalc();
})();
