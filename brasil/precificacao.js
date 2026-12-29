(()=>{
const ids=['cost-flour','cost-egg','cost-filling','cost-extra','cost-yield'];
const fields=ids.map(id=>document.getElementById(id));
if(fields.some(f=>!f))return;
const marginField=document.getElementById('cost-margin'),markupField=document.getElementById('cost-markup');
const outputs=['cost-batch','cost-unit','cost-hundred','cost-sale','cost-surplus'].map(id=>document.getElementById(id));
const effective=document.getElementById('cost-effective'),guidance=document.getElementById('cost-guidance'),revenue=document.getElementById('cost-revenue'),saleLabel=document.getElementById('cost-sale-label'),limitLabel=document.getElementById('cost-limit-label'),limitValue=document.getElementById('cost-limit-value');
const modeButtons=[...document.querySelectorAll('[data-sale-mode]')],presetButtons=[...document.querySelectorAll('[data-markup]')];
const fmt=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),pct=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1,minimumFractionDigits:1})+'%';
const roundUp=n=>Math.ceil(n*100-1e-8)/100,cap=70,minUnit=.80;
let mode='avulso';
function invalid(f){return !Number.isFinite(f.valueAsNumber)||f.valueAsNumber<Number(f.min)||f.valueAsNumber>Number(f.max)}
function toggleGroup(group,selected,key){group.forEach(b=>{const yes=b.dataset[key]===String(selected);b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes))})}
function calculate(){
  const [flour,egg,filling,extra,yieldCount]=fields.map(f=>f.valueAsNumber);
  const avulso=mode==='avulso';
  const rate=avulso?markupField.valueAsNumber:marginField.valueAsNumber;
  limitLabel.textContent=avulso?'Preço mínimo avulso':'Preço máximo do cento';
  limitValue.textContent=avulso?'R$ 0,80 / unidade':'R$ 70,00 / cento';
  saleLabel.textContent=avulso?'Preço por salgado':'Preço sugerido do cento';
  toggleGroup(presetButtons,markupField.value,'markup');
  if(fields.some(invalid)||!Number.isInteger(yieldCount)||invalid(avulso?markupField:marginField)){
    outputs.forEach(o=>o.textContent='—');effective.textContent='Margem efetiva: —';revenue.textContent='—';guidance.textContent='Preencha valores válidos para calcular.';guidance.classList.remove('met');return;
  }
  const batch=.75*flour+5*egg+1.25*filling+extra;
  const unit=batch/yieldCount,hundred=unit*100;
  const target=avulso?roundUp(unit*(1+rate/100)):roundUp(hundred/(1-rate/100));
  const price=avulso?Math.max(minUnit,target):Math.min(cap,target),totalRevenue=avulso?price*100:price,surplus=totalRevenue-hundred;
  [batch,unit,hundred,price,surplus].forEach((n,i)=>outputs[i].textContent=fmt(n));
  effective.textContent='Margem efetiva: '+(totalRevenue>0?pct(100*surplus/totalRevenue):'—');
  revenue.textContent=avulso?'100 vendidos: '+fmt(totalRevenue):'Por salgado: '+fmt(price/100);
  if(avulso){
    guidance.classList.toggle('met',surplus>=0);
    if(target<minUnit)guidance.textContent='Com '+rate+'% sobre o custo, o cálculo seria '+fmt(target)+'. Aplica-se o mínimo de R$ 0,80.';
    else guidance.textContent='Com '+rate+'% sobre o custo, venda avulsa sugerida a '+fmt(price)+'. Confira a aceitação na sua região.';
  }else{
    const costMax=cap*(1-rate/100),gap=hundred-costMax,met=target<=cap&&price>0;
    guidance.classList.toggle('met',met);
    saleLabel.textContent=target>cap?'Preço no teto do exemplo':'Preço sugerido do cento';
    if(price<=0)guidance.textContent='Informe o custo real para obter um preço de venda.';
    else if(surplus<0)guidance.textContent='Atenção: R$ 70 não cobre os custos informados. Reduza os custos ou reavalie o preço.';
    else if(!met)guidance.textContent='Para atingir '+rate+'% vendendo a R$ 70, o custo do cento deve ser até '+fmt(costMax)+' (reduza '+fmt(gap)+').';
    else guidance.textContent='Meta de '+rate+'% atingida dentro do teto de R$ 70. Compare com a demanda da sua região.';
  }
}
modeButtons.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.saleMode;toggleGroup(modeButtons,mode,'saleMode');document.getElementById('markup-controls').hidden=mode!=='avulso';document.getElementById('margin-controls').hidden=mode!=='cento';calculate()}));
presetButtons.forEach(b=>b.addEventListener('click',()=>{markupField.value=b.dataset.markup;calculate()}));
[...fields,marginField,markupField].forEach(f=>f.addEventListener('input',calculate));calculate();
})();
