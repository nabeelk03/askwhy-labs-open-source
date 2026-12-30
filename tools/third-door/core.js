/* Third Door – adapted from verified classroom cards. No external dependencies. */
(function (root) {
"use strict";
const shops = ["Tailor","Florist","Printer","Bakery","Grocer","Barber"], letters="ABCDEF";
const cases = {"Bell":[["left",5,2,[]],["left",3,0,[]],["left",4,1,[]],["left",1,5,[]],["left",2,3,[]],["left",0,4,[]]],"Quay":[["pair",0,2,[31,43,52,62,65]],["pair",0,1,[32,41,45,53,64]],["pair",1,3,[13,36,42,52,54]],["pair",0,4,[36,42,54,61,63]],["pair",3,5,[21,36,43,54]],["pair",0,3,[35,42,43,56,64]]],"Mill":[["sum",0,5,[6,7,9]],["pair",0,1,[23,32,45]],["sum",2,5,[4,6,9,10]],["pair",2,3,[13,26,32,56,61]],["sum",1,4,[4,11]],["sum",0,4,[8,10]]]};
const names=Object.keys(cases);
function validate(caseName,pack){return names.includes(caseName)&&typeof pack==="string"&&pack.length===1&&letters.includes(pack)}
function statement(r){const [kind,a,b,v]=r, x=shops[a],y=shops[b];
return kind==="left"?x+" stood left of "+y+".":kind==="sum"?x+" plus "+y+" totals "+v.join(" or ")+".":x+" and "+y+" occupy "+v.map(n=>"("+Math.floor(n/10)+", "+n%10+")").join(" or ")+".";
}
function rules(c){return c==="Bell"?"Left means anywhere to the left.": "For a pair, the first number belongs to the first shop and the second to the second shop. Choose one whole pair on each pair slip. The first shop can be farther right."+ (c==="Mill"?" For a total, add the two door numbers.":"")}
function slips(c,p){if(!validate(c,p))throw Error("Invalid case or pack");return cases[c].map((r,i)=>({letter:letters[i],text:statement(r)})).filter(r=>r.letter!==p)}
function validOrder(row){return Array.isArray(row)&&row.length===6&&new Set(row).size===6&&row.every(s=>shops.includes(s))}
function satisfies(row,r){const [k,a,b,v]=r,x=row.indexOf(shops[a])+1,y=row.indexOf(shops[b])+1;return k==="left"?x<y:v.includes(k==="pair"?10*x+y:x+y)}
function solve(c,p){if(!validate(c,p))throw Error("Invalid case or pack");const out=[];function walk(row,remaining){if(!remaining.length){if(cases[c].every((r,i)=>letters[i]===p||satisfies(row,r)))out.push(row);return}for(const s of remaining)walk([...row,s],remaining.filter(x=>x!==s))}walk([],shops);return out}
function assess(c,p,row){if(!validate(c,p)||!validOrder(row))throw Error("Invalid answer");return cases[c].map((r,i)=>({letter:letters[i],text:statement(r),pass:satisfies(row,r)})).filter(r=>r.letter!==p)}
function encode(c,p,row){if(!validate(c,p)||!validOrder(row))throw Error("Invalid answer");return "TD1-"+c+"-"+p+"-"+row.map(s=>shops.indexOf(s)+1).join("")}
function decode(code){if(typeof code!=="string")return null;const a=/^TD1-(Bell|Quay|Mill)-([A-F])-([1-6]{6})$/.exec(code.trim());if(!a)return null;const row=Array.from(a[3],s=>shops[Number(s)-1]);return validOrder(row)?{caseName:a[1],pack:a[2],row}:null}
function invite(c,p){if(!validate(c,p))throw Error("Invalid invitation");return "#case="+c+"&pack="+p}
function inviteURL(current,c,p){const u=new URL(current);u.search="";u.hash="";u.username="";u.password="";
const host=u.hostname;const canonical=host==="labs.theaskwhy.com"||host==="itch.io"||host.endsWith(".itch.io")||host==="itch.zone"||host.endsWith(".itch.zone")||u.protocol==="file:";
if(canonical)return "https://labs.theaskwhy.com/third-door/"+invite(c,p);
if(u.protocol!=="http:"&&u.protocol!=="https:")throw Error("Unsupported invite URL");
return u.href+invite(c,p)}
function parseInvite(hash){if(!hash)return null;const a=/^#case=(Bell|Quay|Mill)&pack=([A-F])$/.exec(hash);return a?{caseName:a[1],pack:a[2]}:null}
const api={shops,letters,names,validate,statement,rules,slips,validOrder,solve,assess,encode,decode,invite,inviteURL,parseInvite};root.ThirdDoor=api;if(typeof module!=="undefined")module.exports=api;
})(globalThis);
