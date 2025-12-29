(function(){
  const KEY='gt_cart';
  function load(){ try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []} }
  function save(items){ localStorage.setItem(KEY, JSON.stringify(items)); updateCount(items); }
  function updateCount(items){ const n=items.reduce((a,i)=>a+i.qty,0); const b=document.getElementById('cart-count'); if(b) b.textContent=n; }
  function add(p,qty=1){ const items=load(); const i=items.find(x=>x.id===p.id); if(i) i.qty+=qty; else items.push({id:p.id,title:p.title,price:p.price,qty, img:p.img}); save(items); const t=document.getElementById('liveToast'); if(t){ new bootstrap.Toast(t).show(); } }
  function remove(id){ const items=load().filter(i=>i.id!==id); save(items); renderTable(); }
  function setQty(id,qty){ const items=load(); const i=items.find(x=>x.id===id); if(i){ i.qty=Math.max(1, qty|0); save(items); renderTable(); } }
  function total(){ return load().reduce((a,i)=>a+i.qty*i.price,0); }
  function list(){ return load(); }
  window.Cart={add,remove,setQty,list,total,updateCount:()=>updateCount(load())};
  window.renderTable=function(){
    const tbody=document.getElementById('cart-table'); if(!tbody) return;
    const items=list();
    tbody.innerHTML=items.map(i=>`<tr><td><img src="${i.img}" width="60" class="me-2 rounded"> ${i.title}</td><td>${window.formatPrice(i.price)}</td><td><input type="number" min="1" value="${i.qty}" class="form-control form-control-sm" style="width:90px" onchange="Cart.setQty(${i.id}, this.value)"></td><td>${window.formatPrice(i.qty*i.price)}</td><td><button class="btn btn-sm btn-outline-danger" onclick="Cart.remove(${i.id})"><i class="fa fa-trash"></i></button></td></tr>`).join('');
  };
  document.addEventListener('DOMContentLoaded', ()=>{ updateCount(load()); renderTable(); });
})();


