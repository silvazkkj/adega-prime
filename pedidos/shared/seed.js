// Catálogo inicial (marcas reais da Adega Prime, SEM preços inventados).
// preco: 0 = "preço a consultar" (não entra no carrinho até o João precificar no admin).
window.CATALOGO_SEED = [
  {nome:"Heineken Long Neck 330ml", categoria:"Cervejas", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Budweiser Long Neck 330ml", categoria:"Cervejas", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Skol Pilsen Lata 473ml", categoria:"Cervejas", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Brahma Chopp Lata 473ml", categoria:"Cervejas", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Antarctica Subzero Lata 473ml", categoria:"Cervejas", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Johnnie Walker Red Label", categoria:"Destilados", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"White Horse", categoria:"Destilados", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Chivas Regal 12 Anos", categoria:"Destilados", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Jack Daniel's", categoria:"Destilados", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Vodka (consultar marcas)", categoria:"Destilados", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Vinho (consultar rótulos)", categoria:"Vinhos", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Monster Energy", categoria:"Energéticos", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""},
  {nome:"Guaraná Antarctica", categoria:"Refrigerantes", preco:0, estoque:0, ativo:true, fotoUrl:"", descricao:""}
];
window.EMOJI_CATEGORIA = {"Cervejas":"🍺","Destilados":"🥃","Vinhos":"🍷","Energéticos":"⚡","Refrigerantes":"🥤","Outros":"🍾"};
window.fmtBRL = v => (v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
window.DEMO = new URLSearchParams(location.search).has("demo");
// Escape: tudo que vem do banco/cliente passa por aqui antes de ir pro HTML (anti-XSS no painel).
window.esc = v => String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.soDigitos = v => String(v||"").replace(/\D/g,"");
window.fotoSegura = u => /^https:\/\//i.test(u||"") ? u : "";
