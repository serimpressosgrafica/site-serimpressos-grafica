(function(){
"use strict";
var cfg=window.SERIMPRESSOS_CONFIG||{};
var numero=cfg.whatsapp||"5598920027341";
function wa(texto){return "https://wa.me/"+numero+"?text="+encodeURIComponent(texto);}

/* Rastreamento de origem: identifica de onde o visitante veio
   (UTMs dos links de divulgação ou site de origem) e leva essa
   informação para a mensagem do WhatsApp e para os eventos de
   medição, quando os IDs estiverem configurados em config.js. */
var origem=(function(){
 var CHAVE_ORIGEM="serimpressos-origem-visita";
 var nomes={"instagram":"Instagram","facebook":"Facebook","google":"Google","google_perfil":"Perfil da Empresa no Google","google-meu-negocio":"Perfil da Empresa no Google","linkedin":"LinkedIn","youtube":"YouTube","tiktok":"TikTok","direct_prospeccao":"prospecção da Serimpressos","prospeccao":"prospecção da Serimpressos","whatsapp":"WhatsApp"};
 var params=new URLSearchParams(window.location.search);
 var fonte=(params.get("utm_source")||"").toLowerCase().trim();
 var dados=null;
 if(fonte){
   dados={source:fonte,medium:(params.get("utm_medium")||"").toLowerCase().trim(),campaign:(params.get("utm_campaign")||"").toLowerCase().trim()};
 }else{
   try{dados=JSON.parse(sessionStorage.getItem(CHAVE_ORIGEM)||"null");}catch(e){dados=null;}
   if(!dados&&document.referrer){
     var ref=document.referrer.toLowerCase();
     var mapa=[["instagram.","instagram"],["facebook.","facebook"],["google.","google"],["linkedin.","linkedin"],["youtube.","youtube"],["youtu.be","youtube"],["tiktok.","tiktok"]];
     for(var i=0;i<mapa.length;i++){
       if(ref.indexOf(mapa[i][0])>-1){dados={source:mapa[i][1],medium:"referencia",campaign:""};break;}
     }
   }
 }
 if(dados&&dados.source){
   try{sessionStorage.setItem(CHAVE_ORIGEM,JSON.stringify(dados));}catch(e){}
   dados.rotulo=nomes[dados.source]||dados.source;
 }
 return dados;
})();
function textoOrigem(){
 return origem&&origem.rotulo?" (vim pelo "+origem.rotulo+")":"";
}
function registrarEventoWhatsApp(destino){
 var dadosEvento={event:"clique_whatsapp",origem:origem?origem.source:"direto",meio:origem?origem.medium:"",campanha:origem?origem.campaign:"",destino:destino||""};
 if(cfg.googleAnalyticsId||cfg.googleTagManagerId||cfg.googleAdsId){
   window.dataLayer=window.dataLayer||[];
   window.dataLayer.push(dadosEvento);
   if(typeof window.gtag==="function"&&(cfg.googleAnalyticsId||cfg.googleAdsId)){
     window.gtag("event","clique_whatsapp",{origem:dadosEvento.origem,meio:dadosEvento.meio,campanha:dadosEvento.campanha});
   }
 }
 if(cfg.metaPixelId&&typeof window.fbq==="function"){
   window.fbq("trackCustom","CliqueWhatsApp",{origem:dadosEvento.origem,meio:dadosEvento.meio,campanha:dadosEvento.campanha});
 }
}
/* Acrescenta a origem à mensagem de todos os links de WhatsApp da página. */
document.querySelectorAll('a[href*="wa.me/"]').forEach(function(link){
 try{
   var url=new URL(link.href);
   var texto=url.searchParams.get("text")||"Olá, Serimpressos Gráfica! Quero pedir um orçamento.";
   if(textoOrigem()&&texto.indexOf("(vim pelo")===-1){
     url.searchParams.set("text",texto+textoOrigem());
     link.href=url.toString();
   }
 }catch(e){}
 link.addEventListener("click",function(){registrarEventoWhatsApp(link.textContent.trim());});
});

/* Lista de orçamento (sem preços, sem carrinho): selecionar vários produtos
   e enviar todos de uma vez numa única mensagem de WhatsApp. */
var CHAVE="serimpressos-lista-orcamento";
var lista=[];
try{lista=JSON.parse(localStorage.getItem(CHAVE)||"[]");}catch(e){lista=[];}
function salvar(){try{localStorage.setItem(CHAVE,JSON.stringify(lista));}catch(e){}}

var barra=document.createElement("div");
barra.className="barra-lista";barra.setAttribute("role","region");barra.setAttribute("aria-label","Lista de orçamento");
barra.innerHTML='<span class="contagem"></span><button type="button" class="ver">Ver lista</button><button type="button" class="enviar">Enviar pelo WhatsApp</button>';
document.body.appendChild(barra);

var painel=document.createElement("div");
painel.className="painel-lista";
painel.innerHTML='<div class="caixa" role="dialog" aria-modal="true" aria-labelledby="titulo-lista">'+
 '<h2 id="titulo-lista">Sua lista de orçamento</h2>'+
 '<p>Estes produtos serão enviados juntos, numa única mensagem, para o WhatsApp da Serimpressos Gráfica. Você pode remover itens antes de enviar.</p>'+
 '<ul class="itens"></ul>'+
 '<div class="acoes"><a class="btn enviar-todos" target="_blank" rel="noopener">Enviar lista pelo WhatsApp</a>'+
 '<button type="button" class="btn secundario fechar">Continuar escolhendo</button></div></div>';
document.body.appendChild(painel);

function mensagemLista(){
 var linhas=lista.map(function(p,i){return (i+1)+". "+p;});
 return "Olá, Serimpressos Gráfica! Quero pedir orçamento destes produtos:\n"+linhas.join("\n")+
  "\n\nPodem me passar valores, quantidades mínimas e prazos? Obrigado(a)!"+textoOrigem();
}
function atualizar(){
 document.querySelectorAll("[data-produto]").forEach(function(input){
   input.checked=lista.indexOf(input.getAttribute("data-produto"))>-1;
 });
 barra.querySelector(".contagem").textContent=lista.length===1?"1 produto selecionado":lista.length+" produtos selecionados";
 barra.classList.toggle("visivel",lista.length>0);
 var ul=painel.querySelector(".itens");ul.innerHTML="";
 if(!lista.length){ul.innerHTML="<li>Nenhum produto selecionado ainda.</li>";}
 lista.forEach(function(p){
   var li=document.createElement("li");
   var span=document.createElement("span");span.textContent=p;
   var btn=document.createElement("button");btn.type="button";btn.className="remover";btn.textContent="Remover";
   btn.setAttribute("aria-label","Remover "+p+" da lista de orçamento");
   btn.addEventListener("click",function(){lista=lista.filter(function(x){return x!==p;});salvar();atualizar();});
   li.appendChild(span);li.appendChild(btn);ul.appendChild(li);
 });
 var enviar=painel.querySelector(".enviar-todos");
 enviar.href=wa(mensagemLista());
 enviar.style.display=lista.length?"":"none";
}
document.querySelectorAll("[data-produto]").forEach(function(input){
 input.addEventListener("change",function(){
   var p=input.getAttribute("data-produto");
   if(input.checked){if(lista.indexOf(p)===-1)lista.push(p);}
   else{lista=lista.filter(function(x){return x!==p;});}
   salvar();atualizar();
 });
});
barra.querySelector(".ver").addEventListener("click",function(){painel.classList.add("aberto");});
barra.querySelector(".enviar").addEventListener("click",function(){registrarEventoWhatsApp("Lista de orçamento");window.open(wa(mensagemLista()),"_blank","noopener");});
painel.querySelector(".fechar").addEventListener("click",function(){painel.classList.remove("aberto");});
painel.querySelector(".enviar-todos").addEventListener("click",function(){registrarEventoWhatsApp("Lista de orçamento");});
painel.addEventListener("click",function(e){if(e.target===painel)painel.classList.remove("aberto");});
document.addEventListener("keydown",function(e){if(e.key==="Escape")painel.classList.remove("aberto");});
atualizar();

/* Cookies / LGPD: medição só depois do consentimento e só com IDs preenchidos. */
var CHAVE_COOKIES="serimpressos-consentimento-cookies";
function carregarMedicao(){
 if(cfg.googleAnalyticsId||cfg.googleAdsId){
   var id=cfg.googleAnalyticsId||cfg.googleAdsId;
   var s=document.createElement("script");s.async=true;
   s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id);
   document.head.appendChild(s);
   window.dataLayer=window.dataLayer||[];
   window.gtag=function(){window.dataLayer.push(arguments);};
   window.gtag("js",new Date());
   if(cfg.googleAnalyticsId)window.gtag("config",cfg.googleAnalyticsId);
   if(cfg.googleAdsId)window.gtag("config",cfg.googleAdsId);
 }
 if(cfg.googleTagManagerId){
   window.dataLayer=window.dataLayer||[];
   window.dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});
   var g=document.createElement("script");g.async=true;
   g.src="https://www.googletagmanager.com/gtm.js?id="+encodeURIComponent(cfg.googleTagManagerId);
   document.head.appendChild(g);
 }
 if(cfg.metaPixelId){
   /* Pixel da Meta: carregado somente após consentimento. */
   var f=document.createElement("script");
   f.textContent="!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','"+cfg.metaPixelId+"');fbq('track','PageView');";
   document.head.appendChild(f);
 }
}
var consentimento=null;
try{consentimento=localStorage.getItem(CHAVE_COOKIES);}catch(e){}
if(consentimento==="aceito"){carregarMedicao();}
else if(consentimento!=="recusado"){
 var caixa=document.createElement("div");
 caixa.className="cookies visivel";caixa.setAttribute("role","region");caixa.setAttribute("aria-label","Aviso de cookies");
 var prefixo=document.body.getAttribute("data-prefixo")||"";
 caixa.innerHTML="<strong>Nós usamos cookies</strong><p>Usamos cookies para entender como o site é usado e melhorar nosso atendimento, conforme a LGPD. Leia a <a href=\""+prefixo+"privacidade.html\">política de privacidade</a>.</p>"+
  '<div class="acoes"><button type="button" class="btn aceitar">Aceitar</button><button type="button" class="btn secundario recusar">Recusar</button></div>';
 document.body.appendChild(caixa);
 caixa.querySelector(".aceitar").addEventListener("click",function(){
   try{localStorage.setItem(CHAVE_COOKIES,"aceito");}catch(e){}
   caixa.remove();carregarMedicao();
 });
 caixa.querySelector(".recusar").addEventListener("click",function(){
   try{localStorage.setItem(CHAVE_COOKIES,"recusado");}catch(e){}
   caixa.remove();
 });
}
})();

/* Carrossel de banners do topo: rotação automática suave, setas, bolinhas
   e deslize (swipe) no celular. Pausa ao passar o mouse, tocar ou focar,
   e não gira sozinho para quem prefere movimento reduzido. */
(function(){
"use strict";
var carrossel=document.querySelector(".carrossel");
if(!carrossel)return;
var trilho=carrossel.querySelector(".carrossel-trilho");
var slides=Array.prototype.slice.call(carrossel.querySelectorAll(".carrossel-slide"));
var bolinhas=Array.prototype.slice.call(carrossel.querySelectorAll(".carrossel-bolinha"));
var anterior=carrossel.querySelector(".carrossel-seta.anterior");
var proxima=carrossel.querySelector(".carrossel-seta.proxima");
if(!trilho||slides.length<2)return;
var atual=0;
var movimentoReduzido=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var temporizador=null;
var pausado=false;

function marcar(){
 bolinhas.forEach(function(b,i){
   b.classList.toggle("ativa",i===atual);
   if(i===atual)b.setAttribute("aria-current","true");
   else b.removeAttribute("aria-current");
 });
 slides.forEach(function(s,i){
   if(i===atual){s.removeAttribute("aria-hidden");s.removeAttribute("inert");}
   else{s.setAttribute("aria-hidden","true");s.setAttribute("inert","");}
 });
}
function irPara(i,suave){
 atual=(i+slides.length)%slides.length;
 trilho.scrollTo({left:slides[atual].offsetLeft,behavior:(suave&&!movimentoReduzido)?"smooth":"auto"});
 marcar();
}
function parar(){if(temporizador){clearInterval(temporizador);temporizador=null;}}
function girar(){
 parar();
 if(movimentoReduzido||pausado||document.hidden)return;
 temporizador=setInterval(function(){irPara(atual+1,true);},5500);
}
function pausar(){pausado=true;parar();}
function retomar(){pausado=false;girar();}

if(anterior)anterior.addEventListener("click",function(){irPara(atual-1,true);girar();});
if(proxima)proxima.addEventListener("click",function(){irPara(atual+1,true);girar();});
bolinhas.forEach(function(b,i){
 b.addEventListener("click",function(){irPara(i,true);girar();});
});

/* Deslize no celular: ao parar de rolar, sincroniza bolinha e slide ativo. */
var rolagem=null;
trilho.addEventListener("scroll",function(){
 if(rolagem)clearTimeout(rolagem);
 rolagem=setTimeout(function(){
   var i=Math.round(trilho.scrollLeft/trilho.clientWidth);
   if(i!==atual&&i>=0&&i<slides.length){atual=i;marcar();}
 },120);
},{passive:true});

carrossel.addEventListener("mouseenter",pausar);
carrossel.addEventListener("mouseleave",retomar);
carrossel.addEventListener("focusin",pausar);
carrossel.addEventListener("focusout",function(e){
 if(!carrossel.contains(e.relatedTarget))retomar();
});
trilho.addEventListener("touchstart",pausar,{passive:true});
trilho.addEventListener("touchend",function(){setTimeout(retomar,4000);},{passive:true});
document.addEventListener("visibilitychange",function(){
 if(document.hidden)parar();else girar();
});
window.addEventListener("resize",function(){irPara(atual,false);});

marcar();
girar();
})();

/* Boas-vindas em áudio com a voz da mascote: os navegadores bloqueiam som
   automático ao abrir a página, então a mensagem toca no primeiro
   toque/clique da visita, uma única vez por sessão. Tocar na mascote
   repete a saudação. */
(function(){
"use strict";
var CHAVE="serimpressos-boas-vindas-audio-v3";
var audio=new Audio("assets/audio/boas-vindas-serimpressos-grafica-v2.mp3");
audio.preload="auto";
var mascote=document.querySelector(".atendente-terninho");
function animar(ligado){
 if(mascote)mascote.classList.toggle("falando",ligado);
}
audio.addEventListener("play",function(){animar(true);});
audio.addEventListener("ended",function(){animar(false);});
audio.addEventListener("pause",function(){animar(false);});
function falar(){
 try{audio.currentTime=0;}catch(e){}
 var p=audio.play();
 if(p&&p.catch)p.catch(function(){animar(false);});
}
var jaFalou=false;
try{jaFalou=!!sessionStorage.getItem(CHAVE);}catch(e){}
function primeiraVez(){
 if(jaFalou)return;
 jaFalou=true;
 try{sessionStorage.setItem(CHAVE,"1");}catch(e){}
 falar();
}
document.addEventListener("pointerdown",primeiraVez,{once:true,passive:true});
document.addEventListener("keydown",primeiraVez,{once:true});
if(mascote){
 mascote.title="Toque para ouvir a saudação";
 mascote.addEventListener("click",function(e){e.preventDefault();falar();});
}
})();
