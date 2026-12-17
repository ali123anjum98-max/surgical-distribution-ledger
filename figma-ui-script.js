await figma.loadFontAsync({family:"Inter",style:"Regular"});
await figma.loadFontAsync({family:"Inter",style:"Medium"});
await figma.loadFontAsync({family:"Inter",style:"Semi Bold"});
await figma.loadFontAsync({family:"Inter",style:"Bold"});
const page=figma.currentPage;
const C=h=>{const n=parseInt(h.slice(1),16);return{r:((n>>16)&255)/255,g:((n>>8)&255)/255,b:(n&255)/255}};
const solid=(h,o=1)=>({type:"SOLID",color:C(h),opacity:o});
const grad=(a,b)=>({type:"GRADIENT_LINEAR",gradientTransform:[[1,0,0],[0,1,0]],gradientStops:[{position:0,color:{...C(a),a:1}},{position:1,color:{...C(b),a:1}}]});
function frame(name,x){const f=figma.createFrame();f.name=name;f.x=x;f.y=0;f.resize(390,844);f.cornerRadius=48;f.clipsContent=true;f.fills=[solid("#17102b")];page.appendChild(f);return f}
function blob(p,x,y,s,a,b,o=0.9){const e=figma.createEllipse();e.x=x;e.y=y;e.resize(s,s);e.fills=[grad(a,b)];e.opacity=o;p.appendChild(e);return e}
function txt(p,s,x,y,size,style="Regular",color="#ffffff",w){const t=figma.createText();t.fontName={family:"Inter",style};t.characters=s;t.fontSize=size;t.fills=[solid(color)];t.x=x;t.y=y;if(w){t.resize(w,size*1.5);t.textAutoResize="HEIGHT"}p.appendChild(t);return t}
function rect(p,x,y,w,h,r,fill){const n=figma.createRectangle();n.x=x;n.y=y;n.resize(w,h);n.cornerRadius=r;n.fills=[fill];p.appendChild(n);return n}
function arrow(p,x,y){const c=figma.createEllipse();c.x=x;c.y=y;c.resize(38,38);c.fills=[solid("#ffffff")];p.appendChild(c);txt(p,"↗",x+11,y+7,18,"Semi Bold","#17102b")}
function pill(p,s,x,y,active){const w=s.length*8+34;rect(p,x,y,w,38,19,active?solid("#ffffff"):solid("#ffffff",0.14));txt(p,s,x+17,y+10,14,"Medium",active?"#17102b":"#e9e4ff");return w}
function input(p,label,val,y){txt(p,label,28,y,13,"Medium","#b9aede");rect(p,28,y+24,334,56,18,solid("#ffffff",0.09));txt(p,val,46,y+40,16,"Regular",val.includes("e.g")?"#8d84ad":"#ffffff")}
function bigBtn(p,s,y,fill="#ffffff",color="#17102b"){rect(p,28,y,334,60,30,typeof fill==="string"?solid(fill):fill);txt(p,s,28,y+19,17,"Semi Bold",color,334).textAlignHorizontal="CENTER"}
const ids=[];

/* 1 HOME */
let f=frame("1 · Home — Shop List",0);ids.push(f.id);
blob(f,190,-140,330,"#f9a8d4","#8b5cf6",0.85);blob(f,-150,520,320,"#fbbf24","#f472b6",0.55);
txt(f,"Assalam-o-Alaikum",28,54,14,"Regular","#cbbff5");txt(f,"Surgical Ledger",28,76,20,"Semi Bold");
const sc=figma.createEllipse();sc.x=318;sc.y=52;sc.resize(46,46);sc.fills=[solid("#ffffff",0.14)];f.appendChild(sc);txt(f,"⌕",334,62,22,"Regular");
txt(f,"Total bakaya\nkitna hai?",28,140,40,"Medium","#ffffff",334);
txt(f,"Rs 22,500",28,246,44,"Bold","#fcd34d");
pill(f,"All Shops",28,316,true);pill(f,"Bakaya Wale",140,316,false);pill(f,"Clear",268,316,false);
const shops=[["Abbas Medical Store","Main Bazaar","Rs 12,500","#c4b5fd","#818cf8"],["Al-Shifa Surgical","Hospital Road","Rs 10,000","#fde68a","#fb923c"],["Noor Pharmacy","Station Chowk","Clear ✓","#a7f3d0","#2dd4bf"],["City Medical","Bazaar Road","Rs 0","#fbcfe8","#f472b6"]];
shops.forEach((s,i)=>{const x=28+(i%2)*172,y=378+Math.floor(i/2)*178;
  rect(f,x,y,162,162,28,grad(s[3],s[4]));blob(f,x+70,y-40,130,s[4],s[3],0.5);arrow(f,x+112,y+12);
  txt(f,"Shop",x+16,y+74,11,"Medium","#3b2d5c");txt(f,s[0],x+16,y+90,16,"Semi Bold","#17102b",132);
  txt(f,s[1],x+16,y+122,12,"Regular","#4c3d75");txt(f,s[2],x+16,y+136,15,"Bold","#17102b")});
rect(f,95,758,200,58,29,solid("#ffffff"));txt(f,"＋  Create a Shop",95,776,16,"Semi Bold","#17102b",200).textAlignHorizontal="CENTER";

/* 2 CREATE SHOP */
f=frame("2 · Create a Shop",450);ids.push(f.id);
blob(f,210,-120,300,"#f9a8d4","#a78bfa",0.8);blob(f,-140,640,280,"#fbbf24","#fb7185",0.5);
txt(f,"‹",34,52,30,"Regular");txt(f,"Create\na Shop",28,120,42,"Medium","#ffffff",334);
txt(f,"Shop ka naam likho, khata ban jayega",28,226,15,"Regular","#cbbff5");
input(f,"Shop Name","Abbas Medical Store",286);
input(f,"Owner Name","e.g. Abbas Bhai",396);
input(f,"Phone","e.g. 0300-1234567",506);
input(f,"Area / Address","e.g. Main Bazaar",616);
bigBtn(f,"Shop Banao  →",724);

/* 3 SHOP DETAIL */
f=frame("3 · Shop Detail — Bakaya",900);ids.push(f.id);
blob(f,200,-130,320,"#a78bfa","#f472b6",0.8);
txt(f,"‹",34,52,30,"Regular");arrow(f,324,50);
txt(f,"Abbas Medical\nStore",28,116,38,"Medium","#ffffff",334);
txt(f,"Main Bazaar  •  0300-1234567",28,210,14,"Regular","#cbbff5");
rect(f,28,248,334,150,30,grad("#c4b5fd","#818cf8"));blob(f,240,300,170,"#6366f1","#a5b4fc",0.55);arrow(f,312,262);
txt(f,"Bakaya",48,272,13,"Medium","#3b2d5c");txt(f,"Rs 12,500",48,294,40,"Bold","#17102b");
txt(f,"Maal diya Rs 14,500   •   Mila Rs 2,000",48,352,14,"Semi Bold","#31235c");
txt(f,"Kya cheezein di",28,430,20,"Semi Bold");
const rows=[["📦 Surgical Gloves (Box)","20 × Rs 850","Rs 17,000"],["💵 Paisa Mila","Cash","− Rs 2,000"],["📦 Face Masks (Box)","30 × Rs 350","Rs 10,500"]];
rows.forEach((r,i)=>{const y=470+i*74;rect(f,28,y,334,62,20,solid("#ffffff",0.08));
  txt(f,r[0],46,y+10,15,"Semi Bold");txt(f,r[1],46,y+34,12,"Regular","#b9aede");
  txt(f,r[2],236,y+20,15,"Bold",i===1?"#6ee7b7":"#fcd34d",108).textAlignHorizontal="RIGHT"});
rect(f,28,706,160,58,29,solid("#ffffff",0.14));txt(f,"📦 Maal Diya",28,724,15,"Semi Bold","#ffffff",160).textAlignHorizontal="CENTER";
rect(f,202,706,160,58,29,solid("#ffffff"));txt(f,"💵 Paisa Mila",202,724,15,"Semi Bold","#17102b",160).textAlignHorizontal="CENTER";

/* 4 ADD MAAL */
f=frame("4 · Add Maal Diya",1350);ids.push(f.id);
blob(f,-120,-120,300,"#fde68a","#fb923c",0.75);blob(f,240,660,260,"#a7f3d0","#2dd4bf",0.45);
txt(f,"‹",34,52,30,"Regular");txt(f,"Maal\nDiya",28,120,42,"Medium","#ffffff",334);
txt(f,"Abbas Medical Store",28,226,15,"Regular","#cbbff5");
input(f,"Product Name","Surgical Gloves (Box)",286);
txt(f,"Quantity",28,396,13,"Medium","#b9aede");rect(f,28,420,160,56,18,solid("#ffffff",0.09));txt(f,"20",46,436,16,"Regular");
txt(f,"Rate (Rs)",202,396,13,"Medium","#b9aede");rect(f,202,420,160,56,18,solid("#ffffff",0.09));txt(f,"850",220,436,16,"Regular");
input(f,"Total Amount","Rs 17,000",506);
input(f,"Date","17 Dec 2026",616);
bigBtn(f,"Save Karo  →",724,grad("#fde68a","#fb923c"));

/* 5 ADD PAISA */
f=frame("5 · Add Paisa Mila",1800);ids.push(f.id);
blob(f,210,-120,300,"#a7f3d0","#34d399",0.8);blob(f,-140,650,280,"#f9a8d4","#a78bfa",0.5);
txt(f,"‹",34,52,30,"Regular");txt(f,"Paisa\nMila",28,120,42,"Medium","#ffffff",334);
txt(f,"Abbas Medical Store  •  Bakaya Rs 12,500",28,226,15,"Regular","#cbbff5");
input(f,"Amount (Rs)","2,000",300);
pill(f,"Cash",28,430,true);pill(f,"Bank",112,430,false);pill(f,"JazzCash",196,430,false);
input(f,"Date","17 Dec 2026",516);
txt(f,"Save karte hi bakaya kam ho jayega: Rs 10,500",28,640,14,"Medium","#a7f3d0",334);
bigBtn(f,"Save Karo  →",724,grad("#a7f3d0","#34d399"));

figma.viewport.scrollAndZoomIntoView(page.children);
return {screens:ids,count:ids.length};
