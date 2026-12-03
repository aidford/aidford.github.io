(function(root,factory){const api=factory();if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.AidfordCore=api})(typeof globalThis!=="undefined"?globalThis:this,function(){"use strict";
const examples={
pizza:"Калькулятор теста для пиццы\n3 шарика по 250 г\nГидратация 65%\nСоль 2,5%\nДрожжи 0,3%",
garage:"Гараж — обслуживание авто\nПробег 79 450 км\nСледующее ТО 80 000 км",
budget:"Расходы на месяц\nБюджет 15 000 грн\nПродукты 6 000 грн\nДом 4 000 грн\nТранспорт 2 500 грн",
list:"Список покупок\n- Молоко\n- Яйца\n- Сыр"
};
const info={pizza:{title:"Тесто для пиццы",icon:"◒"},garage:{title:"Гараж",icon:"▱"},budget:{title:"Бюджет",icon:"◎"},list:{title:"Список",icon:"☷"}};
const num="(-?\\d+(?:[ \\u00a0\\u202f]\\d{3})*(?:[.,]\\d+)?)",numVal=s=>Number(s.replace(/[\s\u00a0\u202f]/g,"").replace(",","."));
const field=(key,label,min,max,step=1,unit="")=>({key,label,min,max,step,unit});
const pizzaFields=[field("n","Шарики",1,50,1,"шт."),field("weight","Вес шарика",50,1500,1,"г"),field("hyd","Гидратация",30,100,.1,"%"),field("salt","Соль",0,6,.1,"%"),field("yeast","Дрожжи",0,5,.01,"%")];
const garageFields=[field("odo","Текущий пробег",0,9999999,1,"км"),field("service","Следующее ТО",1,9999999,1,"км")];
const find=(text,pattern)=>{const m=text.match(new RegExp(pattern,"iu"));return m?numVal(m[1]):null};
const after=(t,labels,unit="")=>find(t,"(?:"+labels+")\\s*(?:[:=—–]\\s*)?"+num+"\\s*"+unit);
function validate(fields,values){for(const f of fields){const v=values[f.key];if(typeof v!=="number"||!Number.isFinite(v)||v<f.min||v>f.max||(f.step===1&&!Number.isInteger(v)))throw new Error(f.label+": допустимо "+f.min+"–"+f.max+(f.unit?" "+f.unit:"")+".")}return values}
function parse(text){text=String(text??"").trim();if(!text)throw new Error("Напишите заметку или выберите пример.");if(text.length>2500)throw new Error("Заметка слишком длинная.");const first=text.split(/\r?\n/)[0].trim(),q=text.toLowerCase();
let kind,fields,values,items=[];
if(/пицц|піц|(?:тест|тіст)[а-яіїєґ]*\s|гидратац|гідратац/i.test(q)){
kind="pizza";fields=pizzaFields;
const pair=text.match(new RegExp(num+"\\s*(?:[xх×*]\\s*|(?:шарик|кульк|шт\\.?|порци|заготовк)[\\p{L}]*\\s*(?:по\\s*)?)"+num+"\\s*(?:г(?:рамм[\\p{L}]*)?|g)(?![\\p{L}])","iu"));
values={n:pair?numVal(pair[1]):after(text,"(?:количество\\s+)?шарик[\\p{L}]*|кульк[\\p{L}]*|порци[\\p{L}]*"),weight:pair?numVal(pair[2]):after(text,"(?:вес|масса|маса)(?:\\s+(?:шарик|кульк)[\\p{L}]*)?","(?:г|g)"),hyd:after(text,"гидратац[\\p{L}]*|гідратац[\\p{L}]*|вода|воды","%"),salt:after(text,"соль|соли|сіль|солі","%"),yeast:after(text,"дрожжи|дрожжей|дріжджі|дріжджів","%")};
}else if(/гараж|пробег|пробіг|обслуживан|техобслуж|(?:^|\s)то(?:\s|$)/i.test(q)){
kind="garage";fields=garageFields;
values={odo:after(text,"(?:текущий\\s+)?пробег|пробіг|одометр","(?:км|km)"),service:after(text,"(?:следующее\\s+|наступне\\s+)?(?:то|сервис|сервіс|обслуживание)","(?:км|km)")};
}else if(/расход|витрат|бюджет|финанс|фінанс/i.test(q)){
kind="budget";fields=[field("limit","Бюджет",0,1e9,1,"₴")];values={limit:after(text,"бюджет|лимит|ліміт","(?:грн|₴|uah)?")};
for(const raw of text.split(/\r?\n/).slice(1)){const line=raw.trim().replace(/^[-•*]\s*/,"");if(!line||/^(бюджет|лимит|ліміт)/i.test(line))continue;const m=line.match(new RegExp("^(.+?)\\s*[:=—–]?\\s+"+num+"\\s*(?:грн|₴|uah)?$","iu"));if(m){const k="expense"+fields.length;fields.push(field(k,m[1].trim().replace(/[:=—–]+$/,"").trim().slice(0,60),0,1e9,1,"₴"));values[k]=numVal(m[2]);}}
if(fields.length===1)throw new Error("Добавьте строки расходов, например «Продукты 6000 грн».");
}else if(/список|покупк|чек.?лист|чекліст|список справ|задач/i.test(q)||/^[-•*]\s+/m.test(text)){
kind="list";fields=[];values={};items=text.split(/\r?\n/).slice(1).map(s=>s.trim()).filter(Boolean).map(s=>({text:s.replace(/^[-•*]\s*(?:\[[ xX]\]\s*)?/,"").trim().slice(0,150),done:/^[-•*]?\s*\[[xX]\]/.test(s)})).filter(x=>x.text).slice(0,40);if(!items.length)throw new Error("Добавьте хотя бы один пункт на новой строке.");
}else throw new Error("Пока демо создаёт четыре типа инструментов: тесто для пиццы, гараж, бюджет и список. Выберите пример или напишите заметку об одном из них.");
const missing=fields.filter(f=>values[f.key]===null).map(f=>f.label);if(missing.length)throw new Error("Не нашёл в заметке: "+missing.join(", ")+". Укажите числа и единицы, как в примере.");
validate(fields,values);return {kind,title:kind==="list"?first.replace(/^[-•*]\s*/,"").slice(0,70):info[kind].title,icon:info[kind].icon,fields,values,items,source:text};
}
function fmt(n){return Number(n).toLocaleString("ru-RU",{maximumFractionDigits:1})}
function results(app){const v=app.values;
if(app.kind==="pizza"){const total=v.n*v.weight,f=total/(1+(v.hyd+v.salt+v.yeast)/100);return [{label:"Общий вес",value:total,unit:"г",good:true},{label:"Мука",value:f,unit:"г"},{label:"Вода",value:f*v.hyd/100,unit:"г"},{label:"Соль",value:f*v.salt/100,unit:"г"},{label:"Дрожжи",value:f*v.yeast/100,unit:"г"}]}
if(app.kind==="garage"){const left=v.service-v.odo;return [{label:left<0?"Просрочено":left===0?"ТО сейчас":"До следующего ТО",value:Math.abs(left),unit:"км",good:left>0},{label:"Следующее ТО",value:v.service,unit:"км"}]}
if(app.kind==="budget"){const used=app.fields.filter(f=>f.key!=="limit").reduce((s,f)=>s+v[f.key],0);return [{label:"Расходы",value:used,unit:"₴"},{label:"Остаток",value:v.limit-used,unit:"₴",good:used<=v.limit}]}
return [{label:"Выполнено",value:app.items.filter(x=>x.done).length,unit:"из "+app.items.length,good:true}];
}
function describe(app){return app.fields.length?app.fields.map(f=>f.label+" "+fmt(app.values[f.key])+(f.unit?" "+f.unit:"")):app.items.map(x=>x.text)}
function ingredients(app){return app.kind==="pizza"?results(app).slice(1).map(x=>x.label+" "+fmt(x.value)+" "+x.unit):[]}
return {examples,info,parse,validate,results,describe,ingredients,fmt};
});