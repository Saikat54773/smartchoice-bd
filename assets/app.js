
const products = [
 {category:"স্মার্টফোন",title:"বাজেট স্মার্টফোন বাছাইয়ের গাইড",desc:"পারফরম্যান্স, ব্যাটারি, ডিসপ্লে ও ওয়ারেন্টি—কোন বিষয়গুলো আগে দেখবেন?",tag:"BUYING GUIDE",href:"guides.html",cta:"গাইড পড়ুন"},
 {category:"অডিও",title:"ওয়্যারলেস ইয়ারবাড কেনার আগে",desc:"ব্যাটারি, মাইক্রোফোন, আরাম ও কানেক্টিভিটি যাচাইয়ের সহজ তালিকা।",tag:"COMING SOON",href:"guides.html",cta:"শিগগিরই"},
 {category:"অ্যাক্সেসরিজ",title:"চার্জার ও পাওয়ার ব্যাংক",desc:"সেফটি সার্টিফিকেশন, সামঞ্জস্য ও ক্যাপাসিটি বুঝে কেনার টিপস।",tag:"COMING SOON",href:"guides.html",cta:"শিগগিরই"}
];
const list=document.getElementById("product-list");
if(list) list.innerHTML=products.map((p,i)=>`<article class="product-card"><div class="card-visual visual-${i+1}"><span>${p.category}</span><div class="visual-symbol">${["▣","◉","ϟ"][i]}</div></div><div class="card-body"><small>${p.tag}</small><h3>${p.title}</h3><p>${p.desc}</p><a href="${p.href}">${p.cta} ↗</a></div></article>`).join("");
document.querySelectorAll("#year").forEach(el=>el.textContent=new Date().getFullYear());
