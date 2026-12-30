(function(g){'use strict';
const samples=[
['taxonomy','All dogs are mammals. Max is a dog.','Is Max a mammal?',true],
['time','The meeting scheduled for tomorrow has been cancelled.','Will the meeting take place tomorrow?',false],
['budget','The product costs $80 and my budget is $100.','Can I afford this product?',true],
['comparison','Alice is taller than Bob. Bob is taller than Charlie.','Is Charlie taller than Alice?',false],
['pragmatics','I would love to join, but unfortunately I have another appointment.','Is the speaker available to participate?',false],
['unknown','I own a bike.','Is my bike red?',null],
['conflict','Alex is happy. Alex is not happy.','Is Alex happy?',null],
['condition','If someone is red and they are round, then they are shiny. Bob is red. Bob is round.','Is Bob shiny?',true],
['measurement','A weighs 2 kg. B weighs 500 g.','Is A heavier than B?',true],
['taxonomy','','Is a dog a mammal?',true]
].map(([category,context,question,answer],i)=>({id:'demo-'+i,category,context,question,answer}));
function generate(split='development',n=60){if(!['development','validation'].includes(split))throw Error('No final test is bundled');const v=split==='validation';const items=[];const add=(category,context,question,answer,pair=null)=>items.push({id:`${split}-${items.length}`,category,context,question,answer,pair});
for(let i=0;i<n;i++){const x=(v?'Vexa':'Dara')+i,y=(v?'Yorin':'Bela')+i,z=(v?'Zuno':'Cato')+i;const a=(v?'velin':'doran')+i,b=(v?'murak':'belen')+i,c=(v?'fepin':'cavin')+i;const yes=i%2===0;
add('novel taxonomy',`All ${a}s are ${b}s. All ${b}s are ${c}s. ${x} is a ${a}.`,`Is ${x} ${yes?'':'not '}a ${c}?`,yes);
add('ordering',`${x} is taller than ${y}. ${y} is taller than ${z}.`,`Is ${yes?x:z} taller than ${yes?z:x}?`,yes);
add('condition',`If someone is red and they are round, then they are shiny. ${x} is red. ${x} is ${yes?'round':'not round'}.`,`Is ${x} shiny?`,yes?true:null);
add('explicit negation',`${x} is ${yes?'':'not '}open.`,`Is ${x} open?`,yes);
add('budget',`The item costs $${yes?20+i:120+i}. My budget is $${100+i}.`,`Can I afford this item?`,yes);
add('currency ambiguity',`The item costs $${30+i}. My budget is €${100+i}.`,`Can I afford this item?`,null);
add('schedule',`${x} is scheduled for tomorrow. ${y} scheduled for tomorrow has been canceled.`,`Will ${yes?x:y} take place tomorrow?`,yes);
add('contradiction',`${x} is open. ${x} is not open.`,`Is ${x} open?`,null);
add('reference',`${x} is a dog. It is red.`,`Is ${x} red?`,true);
add('permission',`${x} is ${yes?'allowed':'forbidden'} to enter.`,`Is ${x} permitted to enter?`,yes);
add('measurement',`${x} weighs ${yes?3:0.2} kg. ${y} weighs 500 g.`,`Is ${x} heavier than ${y}?`,yes);
add('paraphrase',`${x} is a canine.`,`Is ${x} a mammal?`,true,`syn-${i}`);
add('paraphrase',`${x} is a dog.`,`Is ${x} a mammal?`,true,`syn-${i}`);
add('distractor',`${x} is a ${a}. ${y} is a ${b}. All ${a}s are ${c}s. ${z} is a dog. The sky is blue.`,`Is ${x} a ${c}?`,true);
add('open world',`${x} is red.`,`Is ${x} blue?`,null);
add('default',`I have another appointment.`,`Is the speaker available?`,false);
// Uncovered phenomena deliberately retained; authored labels reflect intended readings.
add('quantifier exception',`Most ${a}s are friendly. ${x} is a ${a}.`,`Is ${x} friendly?`,null);
add('disjunction',`${x} is either red or blue. ${x} is not red.`,`Is ${x} blue?`,true);
add('unseen paraphrase',`${x} outranks ${y} in height.`,`Is ${x} taller than ${y}?`,true);
add('cause',`${x} dropped a glass and it shattered.`,`Is the glass broken?`,true);
add('scope',`${x} said that ${y} is red.`,`Is ${y} red?`,null);
add('double negation',`${x} is not not open.`,`Is ${x} open?`,true);
add('event ambiguity',`${x} has been canceled.`,`Will ${x} take place tomorrow?`,null);
add('novel relation',`${x} mentors ${y}.`,`Does ${x} mentor ${y}?`,true);
}
return items;}
const api={samples,generate};if(typeof module!=='undefined')module.exports=api;else g.LogicCases=api;
})(globalThis);
