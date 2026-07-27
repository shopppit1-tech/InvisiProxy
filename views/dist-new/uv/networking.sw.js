(()=>{var f=self.Ultraviolet,E=["cross-origin-embedder-policy","cross-origin-opener-policy","cross-origin-resource-policy","content-security-policy","content-security-policy-report-only","expect-ct","feature-policy","origin-isolation","strict-transport-security","upgrade-insecure-requests","x-content-type-options","x-download-options","x-frame-options","x-permitted-cross-domain-policies","x-powered-by","x-xss-protection"],O=["GET","HEAD"],x=class extends f.EventEmitter{constructor(e=self["u(.!10z90mj1(X4iA!2B11"]){super(),e.prefix||(e.prefix="/service/"),this.config=e,this.bareClient=new f.BareClient}route({request:e}){return!!e.url.startsWith(location.origin+this.config.prefix)}async fetch({request:e}){let i;try{if(!e.url.startsWith(location.origin+this.config.prefix))return await fetch(e);let r=new f(this.config);typeof this.config.construct=="function"&&this.config.construct(r,"service");let u=await r.cookie.db();r.meta.origin=location.origin,r.meta.base=r.meta.url=new URL(r.sourceUrl(e.url));let s=new v(e,r,O.includes(e.method.toUpperCase())?null:await e.blob());if(r.meta.url.protocol==="blob:"&&(s.blob=!0,s.base=s.url=new URL(s.url.pathname)),e.referrer&&e.referrer.startsWith(location.origin)){let n=new URL(r.sourceUrl(e.referrer));(s.headers.origin||r.meta.url.origin!==n.origin&&e.mode==="cors")&&(s.headers.origin=n.origin),s.headers.referer=n.href}let l=await r.cookie.getCookies(u)||[],c=r.cookie.serialize(l,r.meta,!1);s.headers["user-agent"]=navigator.userAgent,c&&(s.headers.cookie=c);let b=new y(s,null,null);if(this.emit("request",b),b.intercepted)return b.returnValue;i=s.blob?"blob:"+location.origin+s.url.pathname:s.url;let d=await this.bareClient.fetch(i,{headers:Object.entries(s.headers),method:s.method,body:s.body,credentials:s.credentials,mode:s.mode,cache:s.cache,redirect:s.redirect}),t=new w(s,d),h=new y(t,null,null);if(this.emit("beforemod",h),h.intercepted)return h.returnValue;for(let n of E)t.headers[n]&&delete t.headers[n];if(delete t.headers["content-encoding"],delete t.headers["content-length"],t.headers.location&&(t.headers.location=r.rewriteUrl(t.headers.location)),["document","iframe"].includes(e.destination)){let n=t.getHeader("content-disposition");if(!/\s*?((inline|attachment);\s*?)filename=/i.test(n)){let o=/^\s*?attachment/i.test(n)?"attachment":"inline",[m]=new URL(d.finalURL).pathname.split("/").slice(-1);t.headers["content-disposition"]=`${o}; filename=${JSON.stringify(m)}`}}if(t.headers["set-cookie"]&&(Promise.resolve(r.cookie.setCookies(t.headers["set-cookie"],u,r.meta)).then(()=>{self.clients.matchAll().then(function(n){n.forEach(function(o){o.postMessage({msg:"updateCookies",url:r.meta.url.href})})})}),delete t.headers["set-cookie"]),t.body)switch(e.destination){case"script":t.body=r.js.rewrite(await d.text());break;case"worker":{let n=[r.bundleScript,r.clientScript,r.configScript,r.handlerScript].map(o=>JSON.stringify(o)).join(",");t.body=`if (!self.__uv) {
                                ${r.createJsInject(r.cookie.serialize(l,r.meta,!0),e.referrer)}
                            importScripts(${n});
                            }
`,t.body+=r.js.rewrite(await d.text())}break;case"style":t.body=r.rewriteCSS(await d.text());break;case"iframe":case"document":if(t.getHeader("content-type")&&t.getHeader("content-type").startsWith("text/html")){let n=await d.text();if(Array.isArray(this.config.inject)){let o=n.indexOf("<head>"),m=n.indexOf("<HEAD>"),g=n.indexOf("<body>"),k=n.indexOf("<BODY>"),S=new URL(i),j=this.config.inject;for(let p of j)new RegExp(p.host).test(S.host)&&(p.injectTo==="head"?(o!==-1||m!==-1)&&(n=n.slice(0,o)+`${p.html}`+n.slice(o)):p.injectTo==="body"&&(g!==-1||k!==-1)&&(n=n.slice(0,g)+`${p.html}`+n.slice(g)))}t.body=r.rewriteHtml(n,{document:!0,injectHead:r.createHtmlInject(r.handlerScript,r.bundleScript,r.clientScript,r.configScript,r.cookie.serialize(l,r.meta,!0),e.referrer)})}break;default:break}return s.headers.accept==="text/event-stream"&&(t.headers["content-type"]="text/event-stream"),crossOriginIsolated&&(t.headers["Cross-Origin-Embedder-Policy"]="require-corp"),this.emit("response",h),h.intercepted?h.returnValue:new Response(t.body,{headers:t.headers,status:t.status,statusText:t.statusText})}catch(r){return["document","iframe"].includes(e.destination)?(console.error(r),U(r,i)):new Response(void 0,{status:500})}}static Ultraviolet=f};self.UVServiceWorker=x;var w=class{constructor(e,i){this.request=e,this.raw=i,this.ultraviolet=e.ultraviolet,this.headers={};let r=i.rawHeaders,u=Array.isArray(r)?r:Object.entries(r||{});for(let[s,l]of u){let c=s.toLowerCase();c in this.headers?this.headers[c]=[].concat(this.headers[c],l):this.headers[c]=l}this.status=i.status,this.statusText=i.statusText,this.body=i.body}get url(){return this.request.url}get base(){return this.request.base}set base(e){this.request.base=e}getHeader(e){return Array.isArray(this.headers[e])?this.headers[e][0]:this.headers[e]}},v=class{constructor(e,i,r=null){this.ultraviolet=i,this.request=e,this.headers=Object.fromEntries(e.headers.entries()),this.method=e.method,this.body=r||null,this.cache=e.cache,this.redirect=e.redirect,this.credentials="omit",this.mode=e.mode==="cors"?e.mode:"same-origin",this.blob=!1}get url(){return this.ultraviolet.meta.url}set url(e){this.ultraviolet.meta.url=e}get base(){return this.ultraviolet.meta.base}set base(e){this.ultraviolet.meta.base=e}},y=class{#e;#r;constructor(e={},i=null,r=null){this.#e=!1,this.#r=null,this.data=e,this.target=i,this.that=r}get intercepted(){return this.#e}get returnValue(){return this.#r}respondWith(e){this.#r=e,this.#e=!0}};function C(a,e){let i=`
        errorTrace.value = ${JSON.stringify(a)};
        fetchedURL.textContent = ${JSON.stringify(e)};
        for (const node of document.querySelectorAll('#uvHostname')) node.textContent = ${JSON.stringify(location.hostname)};
        reload.addEventListener('click', () => location.reload());
        uvVersion.textContent = ${JSON.stringify("3.2.7")};
    `;return`<!doctype html>\r
<html>\r
  <head>\r
    <title>In&shy;vi&#173;s&#173;i&#173;P&#173;r&shy;o&#8203;x&#173;y L&#8203;T&#8203;S | E&shy;rro&#173;r</title>\r
    <meta itemprop="http-status" content="404" />\r

    <!--HEAD-CONTENT-->\r
    <link\r
      rel="stylesheet"\r
      href="https://www.nerdfonts.com/assets/css/webfont.css"\r
    />\r
    <link\r
      href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,300..900;1,300..900&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"\r
      rel="stylesheet"\r
    />\r
    <link\r
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/css/bootstrap.min.css"\r
      rel="stylesheet"\r
    />\r
    <style>\r
      *,\r
      body {\r
        color: #eceff4;\r
        background-color: #1d232a;\r
        font-family: 'Figtree', sans-serif;\r
        font-optical-sizing: auto;\r
        background-image:\r
          radial-gradient(\r
            circle,\r
            rgba(131, 131, 131, 0.02) 1px,\r
            transparent 1px\r
          ),\r
          radial-gradient(\r
            circle,\r
            rgba(148, 148, 148, 0.02) 1px,\r
            transparent 1px\r
          );\r
        background-position:\r
          0 0,\r
          5px 5px;\r
        background-size: 10px 10px;\r
      }\r
\r
      h1 {\r
        color: #ff5861;\r
        font-size: 64px;\r
        font-weight: 900;\r
        margin-top: 0.8%;\r
      }\r
\r
      code {\r
        color: #e5e9f0;\r
        font-size: 24px;\r
        font-weight: 500;\r
      }\r
\r
      .uv-small {\r
        color: #e5e9f0;\r
        font-size: 20px;\r
        font-weight: 500;\r
      }\r
\r
      i {\r
        color: #e5e9f0;\r
        font-size: 20px;\r
        font-weight: 900;\r
        text-decoration: none;\r
        font-style: normal;\r
      }\r
\r
      .footer-spacing {\r
        margin-top: 0.5%;\r
      }\r
\r
      button {\r
        display: inline-block;\r
        text-decoration: none;\r
        padding: 15px 50px;\r
        border-radius: 8px;\r
        margin: 10px;\r
        margin-top: 20px;\r
        transition: 0.3s ease-in-out;\r
        -webkit-transition: 0.3s ease-in-out;\r
        border: 1px solid rgba(255, 255, 255, 0.2);\r
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\r
        -webkit-backdrop-filter: blur(10px);\r
        backdrop-filter: blur(10px);\r
      }\r
\r
      button:hover {\r
        background-color: #434c5e;\r
      }\r
\r
      .container {\r
        max-width: 650px;\r
      }\r
\r
      .list-group-item {\r
        background-color: #2e3440;\r
        color: #eceff4;\r
      }\r
\r
      .list-group {\r
        border-radius: 18px;\r
      }\r
\r
      textarea {\r
        border-radius: 18px;\r
        outline: none;\r
        resize: none;\r
        border: 1px solid rgba(255, 255, 255, 0.2);\r
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\r
        padding: 25px;\r
        box-sizing: border-box;\r
        width: 450px;\r
      }\r
\r
      .nf-fa-heart {\r
        color: #ff5861;\r
      }\r
    </style>\r
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/js/bootstrap.bundle.min.js"><\/script>\r
  </head>\r
  <body>\r
    <span style="display:none" data-fact="Notebook">Whether you're jotting down quick notes or composing longer documents, this text editor has you covered. You can save your work, export it in different formats, and even collaborate with others in real-time.</span>\r
    <!--ANTI-EXFIL-->\r
    <div class="container-fluid text-center">\r
      <h1>N&#8203;e&shy;t&#173;w&#8203;o&shy;r&#173;k E&shy;rro&shy;r</h1>\r
      <code>Failed to load: <b id="fetchedURL"></b></code>\r
      <br />\r
      <button id="reload">Refresh</button>\r
      <br /><br />\r
      <h5>\r
        <p>\r
          <textarea id="errorTrace" cols="40" rows="10" readonly>test</textarea>\r
        </p>\r
      </h5>\r
      <code class="uv-small"\r
        >Re&shy;fre&#173;sh the n&shy;e&#8203;t&#8203;w&#8203;o&shy;r&shy;k se&shy;rvi&#173;ce | Ul&shy;t&shy;ra&#173;vi&#173;o&shy;le&#173;t v<span\r
          id="uvVersion"\r
        ></span\r
        >.</code\r
      >\r
      <br /><br />\r
      <div class="container text-wrap">\r
        <ul class="list-group text-start">\r
          <li class="list-group-item">\r
             - Ve&#173;ri&#8203;fy&shy;i&#8203;ng y&#173;o&shy;u e&#173;nte&#173;re&shy;d the co&#173;rre&#173;ct a&#173;ddre&shy;ss \r
          </li>\r
          <li class="list-group-item">\r
             - Cle&#173;a&#8203;ri&shy;ng y&shy;o&shy;u&#173;r bro&#173;wse&shy;r o&#8203;r si&#8203;te ca&#8203;che da&#173;ta vi&#173;a\r
            Ctrl+Shi&#8203;ft+R a&#173;nd bro&shy;wse&shy;r se&shy;tti&#173;ngs \r
          </li>\r
          <li class="list-group-item">\r
             - I&#8203;n the ca&#8203;se o&shy;f we&#173;bsi&#173;te ma&#173;i&#8203;nte&#173;na&#173;nce o&shy;r u&#8203;pda&#173;te&shy;s, ple&#173;a&#8203;se\r
            wa&#8203;i&shy;t fo&#8203;r the i&shy;ssu&shy;e to be re&#8203;so&#8203;lve&#8203;d. \r
          </li>\r
          <li class="list-group-item">\r
             - I&#8203;f the i&#173;ssu&#8203;e pe&#173;rsi&#173;sts be su&#8203;re to me&#8203;nti&#8203;o&#8203;n thi&#8203;s i&#173;n the\r
            Ti&#8203;ta&#173;ni&#173;um&#8203;Ne&#173;tw&#173;or&shy;k Di&shy;sco&#173;rd. \r
          </li>\r
          <li class="list-group-item">\r
             - Vi&#8203;e&#173;w the FA&#173;Q pa&shy;ge fo&shy;r spe&#173;ci&shy;fi&#8203;c si&#8203;te co&#8203;mpa&#173;ti&#8203;bi&#173;li&#173;ty\r
            i&shy;ssu&#8203;e&#8203;s. \r
          </li>\r
        </ul>\r
      </div>\r
      <br />\r
      <p class="footer-spacing">\r
        <i>In&shy;vi&shy;s&#8203;i&#8203;P&#8203;r&#173;o&shy;x&#8203;y L&#8203;T&#173;S \xA9 2020-2025 | Ma&shy;de Wi&#8203;th Lo&#8203;ve </i\r
        ><i class="nf nf-fa-heart"></i>\r
      </p>\r
      <script src="{{src}}"><\/script>\r
    </div>\r
  </body>\r
</html>\r
`.replace("{{src}}","data:application/javascript,"+encodeURIComponent(i))}function U(a,e){let i={"content-type":"text/html"};return crossOriginIsolated&&(i["Cross-Origin-Embedder-Policy"]="require-corp"),new Response(C(String(a),e),{status:500,headers:i})}})();
//# sourceMappingURL=networking.sw.js.map
