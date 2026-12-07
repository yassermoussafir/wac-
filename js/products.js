// Catalog built from the files in assets/images/products/. Each product's name and image come from the image FILENAME.
// Add a product: drop the image in assets/images/products/ and add a row. Row = [file, category, price MAD, salePrice|0, collection, limited, sizes]
// Prices and sizes are placeholders: confirm them before launch.
const FALLBACK='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#1a0000"/><text x="200" y="260" fill="#e31b23" font-size="40" text-anchor="middle" font-family="sans-serif">WINNERS</text></svg>');
const DIR='assets/images/products/',S6=['S','M','L','XL','2XL'],ONE=['One Size'],SH=['38','39','40','41','42','43','44'];
const R=[
['wac-jellaba-jacket.jpg','jackets',850,0,'WAC',0,S6],
['wydad-red-mug.jpg','accessories',149,0,'WAC',0,ONE],
['derby-scarf.jpg','scarves',180,0,'Winners',0,ONE],
['supremacy-black-jersey.jpg','shirts',450,0,'WAC',1,S6],
['wydad-37-red-cap.jpg','caps',160,0,'Winners',0,ONE],
['late-night-wac-summer-jacket.jpg','jackets',850,0,'WAC',0,S6],
['socks-black.jpg','accessories',90,0,'WAC',0,ONE],
['wac-signature-hat.jpg','caps',160,0,'WAC',0,ONE],
['birthday-scarf.jpg','scarves',180,0,'Winners',0,ONE],
['lunettes-wac-x-clory.jpg','accessories',250,0,'WAC',0,ONE],
['waac.jpg','shirts',450,0,'WAC',0,S6],
['slipper-wac.jpg','shoes',180,0,'WAC',0,SH],
['wac-family-tee.jpg','shirts',370,0,'WAC',0,S6],
['the-wydadism-tee.jpg','shirts',370,0,'Winners',0,S6],
['mouqawama-box.jpg','accessories',300,0,'WAC',1,ONE],
['red-hoodie-wac-logo.jpeg','hoodies',570,0,'WAC',0,S6],
['the-full-burgundy-edition-pack-of-12.jpg','accessories',650,0,'Winners',1,ONE],
['bob-hamroun.jpg','accessories',200,0,'Winners',0,ONE],
['burgundy-89-long-sleeve.jpg','shirts',450,0,'WAC',1,S6],
['the-scarf.jpg','scarves',180,0,'Winners',0,ONE],
['white-tenu-wac.jpeg','shirts',450,0,'WAC',0,S6],
['red-wac-monogram-polo.jpg','shirts',420,0,'WAC',0,S6],
['wac-jellaba-pant.jpg','pants',500,0,'WAC',0,S6],
['wac-black-premuim-notebook.jpg','accessories',120,0,'WAC',0,ONE]];
const products=R.map(([file,category,price,sale,collection,limited,sizes],i)=>{const name=file.replace(/\.[^.]+$/,'').split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');const images=[DIR+file];return{id:i+1,name,category,price,salePrice:sale||null,currency:'MAD',collection,limited:!!limited,available:true,sizes,featured:i%2==0||!!limited,images,image:images[0],description:`${name} — ${collection} collection. Exclusive piece from the Winners Collection, Casablanca.`}});
