const q=[{q:"Anak senang bercerita atau bermain kata.",t:"Linguistik"},{q:"Anak suka berhitung atau memecahkan teka-teki.",t:"Logika-Matematika"},{q:"Anak mudah memahami gambar, peta, atau bentuk.",t:"Visual-Spasial"},{q:"Anak aktif bergerak dan suka olahraga atau menari.",t:"Kinestetik"},{q:"Anak peka terhadap musik dan ritme.",t:"Musikal"},{q:"Anak mudah bergaul dan bekerja sama dengan teman.",t:"Interpersonal"},{q:"Anak memahami perasaan dan kelebihan dirinya.",t:"Intrapersonal"},{q:"Anak menyukai hewan, tumbuhan, dan alam.",t:"Naturalis"},{q:"Anak sering bertanya tentang makna hidup atau Tuhan.",t:"Eksistensial"},{q:"Anak mampu mengendalikan emosi dengan baik.",t:"Emosional"}];
let i=0,s={};q.forEach(x=>s[x.t]=0);
const g=id=>document.getElementById(id),
Q=g("quiz"),R=g("result"),T=g("resultText"),P=g("progressBar"),H=g("question");
const load=()=>{H.innerText=(i+1)+". "+q[i].q;P.style.width=i/q.length*100+"%"};
const answer=v=>{s[q[i].t]+=v;++i<q.length?load():show()};
const show=()=>{Q.style.display="none";R.style.display="block";
T.innerHTML="<b>5 Kecerdasan Dominan Anak:</b><br><br>"+
Object.entries(s).sort((a,b)=>b[1]-a[1]).slice(0,5)
.map((x,n)=>`${n+1}. ${x[0]}`).join("<br>")+
"<br><br>Dukung anak sesuai potensi kecerdasannya 💡"};
const restart=()=>{i=0;for(let k in s)s[k]=0;Q.style.display="block";R.style.display="none";load()};
load();