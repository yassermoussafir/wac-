const store={get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function applyTheme(t){document.documentElement.dataset.theme=t;store.set('theme',t)}
function applyLang(l){document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';store.set('lang',l)}
applyTheme(store.get('theme','dark'));applyLang(store.get('lang','en'));
const t=k=>(T[store.get('lang','en')]||T.en)[k]||T.en[k]||k;
