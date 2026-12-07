let cart=[],wish=[];try{cart=JSON.parse(store.get('cart','[]'));wish=JSON.parse(store.get('wish','[]'))}catch(e){}
cart=cart.filter(i=>products.some(p=>p.id==i.id));wish=wish.filter(w=>products.some(p=>p.id==w));
const save=()=>{store.set('cart',JSON.stringify(cart));store.set('wish',JSON.stringify(wish))};
const count=()=>cart.reduce((n,i)=>n+i.qty,0),sub=()=>cart.reduce((n,i)=>n+i.qty*(q=>q.salePrice||q.price)(products.find(p=>p.id==i.id)),0),shipping=()=>sub()>0&&sub()<800?35:0;
function addCart(id,size,qty=1){const i=cart.find(c=>c.id==id&&c.size==size);i?i.qty+=qty:cart.push({id,size,qty});save();toast(t('added'));const c=document.getElementById('cc');if(c){c.textContent=count();c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}}
function setQty(id,size,d){const i=cart.find(c=>c.id==id&&c.size==size);i.qty+=d;if(i.qty<1)cart=cart.filter(c=>c!==i);save()}
function toggleWish(id){wish=wish.includes(id)?wish.filter(w=>w!=id):[...wish,id];save()}
function toast(m){const e=document.getElementById('toast');e.textContent=m;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)}
