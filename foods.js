// Approximate nutrition for ingredients, used to update a meal when its ingredients are changed.
// [name pattern, protein g, kcal, carbs g, fiber g — all per 100 g —, grams in one piece/slice, grams in one tablespoon]
// First match wins, so specific names come before general ones. Meat, fish, dals, rice and flour are raw/dry weights.
window.FOODS = [
// things that would otherwise match something else
[/egg whites?|^whites?$/, 10.9, 52, .7, 0, 33, 15],
[/coconut milk/, 1, 75, 2, 0, 0, 15],
[/coconut water/, .7, 19, 3.7, 1, 240, 15],
[/peanut butter/, 25, 590, 20, 6, 0, 16],
[/almond butter/, 21, 610, 19, 10, 0, 16],
[/ginger[- ]garlic/, 3, 90, 18, 2, 0, 15],
[/buttermilk|chaas/, 3.3, 40, 5, 0, 240, 15],
[/butter chicken/, 11, 150, 5, 1, 0, 15],
[/curry leaves|bay leaf/, 0, 0, 0, 0, 1, 2],
[/(green|red|dried|fresh|slit) chill?i(?!.*powder)|^chill?i(es)?$/, 2, 40, 9, 1.5, 5, 8],
[/mustard (paste|sauce)|^mustard$/, 4, 70, 6, 3, 0, 15],
[/green chutney|mint chutney|coriander chutney/, 2, 45, 7, 3, 0, 15],
[/tamarind|imli/, 1, 120, 30, 2, 0, 15],
[/soy(a)? sauce/, 8, 55, 5, 0, 0, 16],
[/sweet potato/, 1.6, 86, 20, 3, 130, 15],
[/spring onion/, 1.8, 32, 7, 2.6, 15, 6],
[/(cooked|boiled|canned).*(rajma|chickpeas?|chana|chole|lobia|beans)|(rajma|chickpeas?|chana|chole|lobia).*(boiled|cooked|canned)/, 8.9, 150, 26, 7.5, 0, 10],
[/(rajma|chickpeas?) \(boiled/, 8.9, 150, 26, 7.5, 0, 10],
[/(cooked|boiled).*(dal|lentil)/, 7, 105, 17, 5, 0, 15],
[/(cooked|boiled).*rice/, 2.7, 130, 28, .4, 0, 11],
[/cauliflower rice/, 1.9, 25, 5, 2, 0, 8],
[/protein powder|whey|plant protein/, 78, 395, 10, 2, 30, 8],
// meat, fish, eggs
[/chicken mince|chicken keema|minced chicken|^mince$/, 21, 130, 0, 0, 0, 15],
[/chicken breast/, 23, 110, 0, 0, 170, 15],
[/chicken/, 21, 116, 0, 0, 0, 15],
[/turkey/, 23, 115, 0, 0, 0, 15],
[/mutton|lamb|goat/, 20, 180, 0, 0, 0, 15],
[/beef/, 21, 190, 0, 0, 0, 15],
[/pork|bacon|ham\b/, 20, 220, 1, 0, 0, 15],
[/tuna/, 24, 110, 0, 0, 0, 15],
[/salmon/, 20, 200, 0, 0, 0, 15],
[/prawn|shrimp/, 20, 90, 0, 0, 10, 15],
[/fish|rohu|surmai|basa|pomfret|bangda|mackerel|tilapia/, 20, 100, 0, 0, 0, 15],
[/\beggs?\b/, 12.6, 143, .7, 0, 50, 15],
// dairy and soya
[/greek yogurt/, 10, 64, 4, 0, 0, 15],
[/paneer|cottage cheese/, 18, 180, 5, 0, 0, 12],
[/feta/, 14, 265, 4, 0, 0, 10],
[/cheese/, 23, 380, 3, 0, 20, 7],
[/tofu/, 14, 124, 2, 1, 0, 15],
[/soya|soy chunks|nutrela/, 52, 340, 33, 13, 0, 6],
[/curd|yogurt|yoghurt|dahi/, 4, 65, 5, 0, 0, 15],
[/cream/, 2.5, 250, 4, 0, 0, 15],
[/milk/, 3.3, 55, 5, 0, 0, 15],
// nuts, seeds, fats, sweet things
[/ghee/, 0, 890, 0, 0, 0, 14],
[/butter/, 1, 717, 0, 0, 0, 14],
[/\boil\b/, 0, 884, 0, 0, 0, 14],
[/mayo/, 1, 600, 3, 0, 0, 14],
[/peanut|groundnut/, 26, 570, 16, 8.5, 1, 9],
[/almond/, 21, 580, 21, 12, 1.2, 9],
[/cashew|kaju/, 18, 553, 30, 3, 1.5, 9],
[/walnut/, 15, 654, 14, 7, 4, 8],
[/chia|flax/, 17, 490, 42, 34, 0, 12],
[/sesame|til\b|pumpkin seeds|sunflower seeds/, 20, 570, 20, 10, 0, 9],
[/honey|sugar|jaggery|gur\b|maple/, 0, 340, 86, 0, 0, 15],
[/coconut/, 3.3, 354, 15, 9, 0, 6],
// grains and flours
[/(whole-?wheat|multigrain|wheat)? ?atta|flour|maida/, 12, 340, 72, 10, 0, 8],
[/paratha/, 6, 300, 42, 6, 80, 0],
[/\b(roti|rotis|chapati|chapatis|phulka|phulkas)\b/, 9, 260, 52, 7, 40, 0],
[/naan|kulcha/, 9, 300, 52, 2, 90, 0],
[/bread|toast|\bbun\b|\bpav\b/, 12.5, 250, 45, 6.5, 30, 0],
[/wrap|tortilla/, 9, 290, 48, 6, 50, 0],
[/pita/, 9, 270, 54, 5, 60, 0],
[/besan|gram flour|sattu/, 22, 385, 58, 11, 0, 8],
[/oats/, 13, 380, 66, 10, 0, 6],
[/poha/, 7, 350, 77, 2, 0, 5],
[/quinoa/, 14, 368, 64, 7, 0, 11],
[/pasta|noodles|spaghetti|macaroni/, 13, 350, 70, 6, 0, 8],
[/rava|semolina|suji|sooji|dalia|millet|ragi|jowar|bajra/, 10, 350, 72, 6, 0, 10],
[/rice/, 7, 355, 78, 1, 0, 12],
[/idli batter|dosa batter/, 4, 150, 30, 1.5, 0, 15],
[/\b(idli|idlis)\b/, 4, 135, 28, 1.5, 45, 0],
[/cornflour|corn starch|cornstarch/, 0, 370, 90, 1, 0, 8],
[/makhana|fox nut/, 10, 350, 76, 14, 0, 2],
// dals and beans
[/sprouts/, 4, 35, 6, 2, 0, 6],
[/edamame/, 11, 121, 9, 5, 0, 10],
[/roasted chana/, 20, 370, 58, 17, 0, 10],
[/rajma|kidney bean|chickpea|chole|kabuli|lobia|black-eyed/, 22, 345, 61, 19, 0, 12],
[/\bdal\b|lentil|moong|masoor|toor|urad|chana/, 24, 345, 60, 13, 0, 13],
// vegetables
[/potato|aloo/, 2, 77, 17, 2, 110, 10],
[/peas|matar/, 5.4, 81, 14, 5.5, 0, 10],
[/sweet ?corn|\bcorn\b/, 3.3, 86, 19, 2.5, 0, 10],
[/onion/, 1.1, 40, 9, 1.7, 90, 10],
[/tomato/, .9, 18, 3.9, 1.2, 90, 12],
[/garlic/, 6, 149, 33, 2, 4, 9],
[/ginger/, 1.8, 80, 18, 2, 8, 8],
[/capsicum|bell pepper|\bpeppers\b/, 1, 26, 6, 2, 120, 9],
[/carrot/, .9, 41, 10, 2.8, 70, 8],
[/cucumber/, .7, 15, 3.6, .5, 200, 8],
[/cauliflower|gobi/, 1.9, 25, 5, 2, 0, 8],
[/broccoli/, 2.8, 34, 7, 2.6, 0, 6],
[/cabbage/, 1.3, 25, 6, 2.5, 0, 5],
[/spinach|palak/, 2.9, 23, 3.6, 2.2, 0, 3],
[/methi|fenugreek leaves/, 4.4, 49, 6, 3, 0, 3],
[/lettuce|greens|romaine/, 1.4, 15, 2.9, 1.3, 0, 3],
[/mushroom/, 3, 22, 3.3, 1, 18, 5],
[/zucchini/, 1.2, 17, 3.1, 1, 200, 8],
[/celery/, .7, 16, 3, 1.6, 40, 7],
[/beans/, 1.8, 31, 7, 2.7, 0, 7],
[/lauki|bottle gourd|gourd|drumstick|pumpkin|vegetable|veggies|brinjal|eggplant|baingan|bhindi|okra|radish|beetroot/, 1.5, 30, 6, 2.5, 0, 8],
[/avocado/, 2, 160, 8.5, 6.7, 150, 14],
[/lemon|lime/, 1, 25, 8, 1, 35, 15],
// fruit
[/banana/, 1.1, 89, 23, 2.6, 110, 14],
[/apple/, .3, 52, 14, 2.4, 170, 8],
[/berries|strawberr|blueberr/, .7, 45, 11, 3, 5, 9],
[/mango/, .8, 60, 15, 1.6, 200, 10],
[/orange/, .9, 47, 12, 2.4, 130, 10],
[/papaya|melon|pineapple|guava|pomegranate|grapes|\bpears?\b|\bfruits?\b/, .7, 50, 12, 2, 0, 10],
[/dates?\b|raisin/, 2.5, 290, 77, 7, 8, 10],
// counted as nothing: spices, herbs, water
[/salt|pepper|masala|powder|turmeric|haldi|cumin|jeera|hing|ajwain|cinnamon|cardamom|clove|paprika|chill?i|oregano|herbs|thyme|basil|coriander|cilantro|parsley|mint|pudina|kasuri|mustard|vinegar|baking|eno|water|stevia|ice\b|coffee|\btea\b/, 0, 0, 0, 0, 1, 5]
];
// One ingredient line → its nutrition. status: "ok", "amount" (food known, amount missing) or "unknown"
window.nutr = (line) => {
 const zero={p:0,k:0,cb:0,f:0};
 let t=String(line).toLowerCase().replace(/½/g,"1/2").replace(/¼/g,"1/4").replace(/¾/g,"3/4").replace(/(\d),(\d)/g,"$1.$2").trim();
 if(!t)return{v:zero,status:"ok",food:-1};
 let n=null,unit="";
 const m=t.match(/^(\d+ \d+\/\d+|\d+\/\d+|\d*\.?\d+)(?:\s*[–-]\s*(\d*\.?\d+))?\s*/);
 if(m){const x=m[1].split(" ").reduce((a,q)=>{const[b,c]=q.split("/");return a+(c?(+c?b/c:0):+b)},0);n=m[2]?(x+ +m[2])/2:x;t=t.slice(m[0].length)}
 else{const w=t.match(/^(half|an?|one|two|three) (?:an? )?/);if(w){n={half:.5,two:2,three:3}[w[1]]||1;t=t.slice(w[0].length)}}
 const u=t.match(/^(kilograms?|kgs?|grams?|gms?|g|millilit(?:er|re)s?|ml|lit(?:er|re)s?|l|teaspoons?|tsps?|tablespoons?|tbsps?|cups?|katoris?|bowls?|glass(?:es)?|scoops?|slices?|pieces?|pcs?|cloves?|cm|inch(?:es)?|sticks?|bunch(?:es)?|handfuls?|pinch(?:es)?|few drops|few|squeeze|drops?)\b\.?\s*(?:of\s+)?/);
 if(u){unit=u[1];if(n==null)n=1;t=t.slice(u[0].length)}
 // what the line is about: the words before brackets, "or" and extra notes
 // a cup or katori of dal, rice or beans means cooked, unless it says dry
 if(/^(cup|katori|bowl)/.test(unit)&&/rice|\bdal\b|lentil|rajma|chickpea|chole|lobia/.test(t)&&!/cooked|boiled|raw|dry|batter/.test(t))t="cooked "+t;
 const name=t.replace(/^(extra|small|medium|large|big|ripe|fresh)\s+/,""),main=name.replace(/\(.*$/,"").split(/\s+or\s+/)[0].split(",")[0].trim(),F=window.FOODS;
 const food=/boiled|cooked|canned/.test(name)&&/rajma|chickpea|chana|chole|lobia|rice|dal\b|lentil/.test(name)&&!/uncooked/.test(name)?F.findIndex(f=>f[0].test(name)):[main,name].reduce((a,x)=>a>=0?a:F.findIndex(f=>x&&f[0].test(x)),-1);
 if(food<0)return{v:zero,status:"unknown",food};
 const[,p,k,cb,f,piece,tb]=F[food];
 if(!k)return{v:zero,status:"ok",food};
 if(n==null)return{v:zero,status:"amount",food};
 const T=tb||10,is=r=>r.test(unit);
 const g=!unit?piece:is(/^(kg|kilo)/)?1000:is(/^(g|gm|gms|grams?|ml|milli.*)$/)?1:is(/^(l|lit.*)$/)?1000:is(/^t(ea|sp)/)?T/3:is(/^t(able|bsp)/)?T:is(/^cup/)?T*16:is(/^(katori|bowl)/)?T*10:is(/^glass/)?T*16:is(/^scoop/)?30
  :is(/^(slice|piece|pc|clove|stick)/)?piece||20:is(/^(cm|inch)/)?5:is(/^bunch/)?100:is(/^handful/)?30:is(/^(squeeze|drop|few drops)/)?1:is(/^few/)?5:.5;
 if(!g)return{v:zero,status:"amount",food};
 const w=n*g/100;return{v:{p:p*w,k:k*w,cb:cb*w,f:f*w},status:"ok",food};
};
