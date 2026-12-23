/* ==================== TELAS v76: Status, Perfil e Objetivos em cena inteira ==================== */
const V3_CSS = ".v3{position:fixed;inset:0;z-index:45;overflow:hidden;background:#08070f;font-family:'Barlow Semi Condensed','Arial Narrow',sans-serif;font-weight:500;color:#fff4dc;user-select:none;-webkit-user-select:none}\n.v3 *{box-sizing:border-box}\n.v3 button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:left;transition:scale .13s ease-out}\n.v3 button:active{scale:.96}\n.v3 button:focus-visible{outline:2px solid #ffd08a;outline-offset:2px}\n.v3 .a{position:absolute}\n.v3 .gt{font-family:'Grenze Gotisch',Georgia,serif;font-weight:600}\n.v3 .s{text-shadow:0 1px 2px #000a,0 0 10px #0006}\n.v3 .palco{position:absolute;left:0;top:0;width:390px;height:844px;transform-origin:0 0}\n.v3 .topo{position:absolute;left:0;top:0;width:390px;height:0;transform-origin:0 0;z-index:5}\n.v3 .bts{position:absolute;right:12px;top:8px;display:flex;gap:12px;align-items:center}\n.v3 nav{position:absolute;left:0;right:0;bottom:0;height:54px;display:flex;padding:0 2px;z-index:6}\n.v3 nav button{flex:1;text-align:center;font-size:14px;font-weight:600;color:#c9bfd6;position:relative;padding-top:10px;height:54px;text-shadow:0 1px 3px #000}\n.v3 nav .on{color:#fff4dc}\n.v3 nav .on::before{content:\"\";position:absolute;left:50%;top:0;width:11px;height:14px;margin-left:-5.5px;background:var(--tema);clip-path:path(\"M5.5 14C1.6 14 0 11.4 0 9 0 6.2 2 5.2 2.6 2.9 3.6 3.8 4 4.8 4 5.6 5.4 4.4 5.8 2.2 5.2 0 8.6 1.6 11 5.2 11 8.8 11 12 9 14 5.5 14Z\")}\n.v3 .tag em{position:absolute;bottom:4px;translate:-50% 0;font-style:normal;font-size:12px;line-height:14px;font-weight:700;color:#f4f1ea;text-shadow:0 1px 2px #000,0 0 5px #000a}.v3 .tag.h em{color:#ffc155}\n.v3 .espera{position:absolute;top:14px;width:18px;height:18px;border-radius:50%;background:radial-gradient(#ffd27a,#ff8a2ecc 32%,#ff7a1e00 70%);animation:v3es 2.2s ease-in-out infinite}\n@keyframes v3es{0%,100%{opacity:.45}50%{opacity:1}}\n.v3 .leg{position:absolute;translate:-50% 0;white-space:nowrap;font-weight:700;font-size:14px;line-height:17px;color:#ffd98f;pointer-events:none}\n.v3 .ceu{display:flex;align-items:center;gap:10px;padding-left:4px;height:74px}\n.v3 .ceu b{font:600 76px/.8 'Grenze Gotisch',serif;margin-top:-8px}.v3 .ceu span{font-size:17px;line-height:20px;font-weight:600}.v3 .ceu small{display:block;font-size:14px;line-height:18px;font-weight:500}\n.v3 .ordem{left:10px;top:716px;width:370px;height:68px;filter:drop-shadow(0 4px 5px #0008)}\n.v3 .papel{position:absolute;left:26px;top:4px;width:252px;height:56px;color:#2a1a0c;display:flex;flex-direction:column;justify-content:center}\n.v3 .papel b,.v3 .corta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.v3 .papel b{font-size:17px;line-height:20px;font-weight:700}.v3 .papel span{font-size:14px;font-weight:600;line-height:18px;color:#583c1c}\n.v3 .cc{display:block;position:absolute;right:26px;top:4px;width:58px;height:58px}\n.v3 .lk{font-size:14px;font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;height:44px}\n.v3 .nivel{position:absolute;left:14px;text-shadow:0 1px 3px #000c,0 0 12px #000a}\n.v3 .nivel b{display:block;font-size:17px;line-height:21px;font-weight:700}\n.v3 .nivel span{display:block;font-size:14px;line-height:17px;color:#d6c8d4}\n.v3 .selo{display:inline-block;width:24px;height:28px;clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%);flex:none;font:600 16px/21px 'Cormorant Garamond',serif;text-align:center;color:#fff3dc;text-shadow:none;background-image:linear-gradient(90deg,#0004,#fff1 30%,#0002 60%,#fff1 80%,#0004)}\n.v3 .fin{position:absolute;left:18px;height:34px;max-width:260px;display:flex;align-items:center;gap:9px;font-size:16.5px;font-weight:700;color:#fff3dc;text-shadow:0 1px 3px #000,0 0 12px #000a;z-index:3}\n.v3 .placa{position:absolute;left:14px;height:38px;width:250px;display:flex;align-items:center;gap:9px;padding:0 30px 0 9px;font-size:16px;font-weight:600;color:#f1dfc0;filter:drop-shadow(0 3px 4px #0008);text-shadow:0 1px 2px #0009;z-index:1}\n.v3 .placa>svg{position:absolute;inset:0;z-index:-1}\n.v3 .placa::before{content:\"\";position:absolute;inset:-3px 0}\n.v3 .perg{position:absolute;left:12px;right:12px;top:601px;height:172px;padding:8px 12px 8px 8px;color:#26161a;filter:drop-shadow(0 6px 12px #000a)}\n.v3 .perg>svg.papelao{position:absolute;inset:-6px;width:378px;height:184px;z-index:-1}\n.v3 .linha{display:flex;align-items:center;width:100%;height:52px;gap:10px;font-size:17px;line-height:18px;font-weight:600;border-top:1px solid #6b4d3344}\n.v3 .linha:first-of-type{border-top:0}\n.v3 .linha .cx{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:50%}\n.v3 .linha .cx::before{content:\"\";width:27px;height:27px;border-radius:50%;border:2px solid #4a2f25}\n.v3 .linha.agora .cx,.v3 .linha.ok .cx{border-radius:47% 53% 50% 50%/52% 48% 54% 46%}\n.v3 .linha.agora .cx::before,.v3 .linha.ok .cx::before{display:none}\n.v3 .linha.agora .cx{background:radial-gradient(circle at 38% 30%,color-mix(in srgb,var(--tema) 80%,#fff),var(--tema) 38%,color-mix(in srgb,var(--tema) 58%,#000));box-shadow:inset 0 0 0 5px color-mix(in srgb,var(--tema) 78%,#0000),inset 0 0 0 6px #0004,0 3px 5px #0007}\n.v3 .linha.ok .cx{background:#5a3c3033;color:#4a2f25}\n.v3 .linha .t{flex:1;min-width:0;height:52px;display:flex;flex-direction:column;justify-content:center;text-align:left}\n.v3 .linha .t i{font-style:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.v3 .linha.ok .t i{color:#4a2f25;text-decoration:line-through}\n.v3 .linha small{font-size:14px;line-height:16px;color:#4a2f25}\n.v3 .no{position:absolute;width:40px;height:40px;z-index:3}\n.v3 .row{display:grid;grid-template-columns:minmax(0,1fr) 22px 15px 38px;align-items:baseline;height:33px;font-size:14px;font-weight:600;white-space:nowrap;border-top:1px solid #26161a30;padding-top:4px;font-variant-numeric:tabular-nums}\n.v3 .row:first-child{border:0}.v3 .row s{text-decoration:none;color:#5c3f33;text-align:right}.v3 .row u{text-decoration:none;color:#5c3f33;text-align:center}.v3 .row b{font-size:18px;line-height:20px;text-align:right}\n.v3 .lb{position:absolute;top:466px;font-size:14px;font-weight:600;line-height:19px;text-shadow:0 1px 3px #000,0 0 10px #000}\n.v3 .lb b{display:block;font-family:'Grenze Gotisch',serif;font-weight:600;font-size:27px;line-height:27px}\n.v3 .fais{position:absolute;left:-8px;top:-8px;width:16px;height:16px;border-radius:50%;background:#fff3c0;box-shadow:0 0 14px 6px #ff9a3c,0 0 34px 14px #ff7a2e88;z-index:8;pointer-events:none}\n.v3f{position:fixed;inset:0;z-index:58;background:#0008;animation:mpFade .25s ease;font-family:'Barlow Semi Condensed','Arial Narrow',sans-serif;border:0}\n.v3p{position:fixed;left:0;right:0;bottom:0;z-index:59;max-width:420px;margin:0 auto;max-height:86vh;overflow-y:auto;padding:34px 24px calc(22px + env(safe-area-inset-bottom,0px));color:#2a1a0c;background:linear-gradient(#8a5632 38%,#5b3420 38%) 0 0/100% 18px no-repeat,linear-gradient(#0003,#0000) 0 18px/100% 14px no-repeat,#dcc28f;font-family:'Barlow Semi Condensed','Arial Narrow',sans-serif;font-weight:500;animation:mpUp .3s cubic-bezier(.2,.85,.25,1)}\n.v3p h2{margin:0 0 8px;font:600 30px/1 'Grenze Gotisch',serif}.v3p p{margin:0;font-size:17px;line-height:23px}\n.v3p dl{margin:12px 0 0;font-size:16px}.v3p dl div{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid #0003}.v3p dd{margin:0;font-weight:700;text-align:right}\n.v3p button{font:700 17px/1.2 'Barlow Semi Condensed',sans-serif;color:inherit;background:none;border:0;padding:0 18px 0 0;height:46px;cursor:pointer;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}\n@keyframes v3nv{from{transform:translateX(-90px)}to{transform:translateX(480px)}}.v3 .nuv{animation:v3nv linear infinite}\n@keyframes v3pn{0%,100%{transform:skewX(-1.6deg)}50%{transform:skewX(2.4deg)}}.v3 .pin{transform-box:fill-box;transform-origin:50% 100%;animation:v3pn 4.2s ease-in-out infinite}\n@keyframes v3av{0%,100%{transform:rotate(-1.3deg)}45%{transform:rotate(1.9deg)}70%{transform:rotate(.5deg)}}.v3 .arv{transform-origin:0 0;animation:v3av 5s ease-in-out infinite}\n@keyframes v3cp{0%,100%{transform:translate(0,0)}35%{transform:translate(1.5px,-.8px)}70%{transform:translate(-.9px,.7px)}}.v3 .cop{animation:v3cp 2.9s ease-in-out infinite}\n@keyframes v3rn{0%,100%{opacity:.3}50%{opacity:1}}.v3 .run{animation:v3rn 2.8s ease-in-out infinite}\n@keyframes v3pan{0%,100%{transform:skewY(0) scaleX(1)}50%{transform:skewY(-8deg) scaleX(.9)}}.v3 .panin{animation:v3pan 1.9s ease-in-out infinite}\n@keyframes v3ch{50%{transform:scale(.94,1.05) skewX(-3deg)}}.v3 .chama{animation:v3ch 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}\n@keyframes v3tw{0%,100%{opacity:.25}50%{opacity:1}}.v3 .sc-star{animation:v3tw 3s ease-in-out infinite}\n@media (max-height:700px){.v3 .ceu{left:128px!important;top:52px!important}}\n@media (prefers-reduced-motion:reduce){.v3 *{animation:none!important;transition:none!important}}\n";
const V3_CENA = "<defs><linearGradient id=\"c2Sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#070b24\"/><stop offset=\".5\" stop-color=\"#1c1a4a\"/><stop offset=\"1\" stop-color=\"#5a2f5e\"/></linearGradient><linearGradient id=\"c2M1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6c6aa8\"/><stop offset=\"1\" stop-color=\"#2d2a5c\"/></linearGradient><linearGradient id=\"c2G\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1c1a36\"/><stop offset=\"1\" stop-color=\"#0b0a18\"/></linearGradient><radialGradient id=\"c2Halo\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#f4f0d8\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#f4f0d8\" stop-opacity=\"0\"/></radialGradient><radialGradient id=\"c2Pool\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#ffb45a\" stop-opacity=\"0.62\"/><stop offset=\".5\" stop-color=\"#ff7a2e\" stop-opacity=\"0.20666666666666667\"/><stop offset=\"1\" stop-color=\"#ff7a2e\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"c2Fo\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#e2470f\"/><stop offset=\".6\" stop-color=\"#ff8a1f\"/><stop offset=\"1\" stop-color=\"#ffb347\"/></linearGradient><linearGradient id=\"c2Fm\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#ff9a1f\"/><stop offset=\"1\" stop-color=\"#ffe07a\"/></linearGradient><linearGradient id=\"c2Wood\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a5a34\"/><stop offset=\"1\" stop-color=\"#3d2413\"/></linearGradient><linearGradient id=\"c2Metal\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f5d98a\"/><stop offset=\"1\" stop-color=\"#8a6a1e\"/></linearGradient><linearGradient id=\"c2Chest\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9a6234\"/><stop offset=\"1\" stop-color=\"#4a2a14\"/></linearGradient><filter id=\"c2Blur\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"5\"/></filter><linearGradient id=\"v3hz\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6a4a86\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#6a4a86\" stop-opacity=\"0.42\"/></linearGradient>\n<linearGradient id=\"v3fc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#0b0a2a\" stop-opacity=\".30\"/><stop offset=\"1\" stop-color=\"#0b0a2a\" stop-opacity=\"0\"/></linearGradient>\n<linearGradient id=\"v3fl\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.13\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient>\n<linearGradient id=\"v3base\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#08070f\" stop-opacity=\"0\"/><stop offset=\".55\" stop-color=\"#08070f\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#08070f\"/></linearGradient>\n<radialGradient id=\"v3orbe\"><stop offset=\"0\" stop-color=\"#cdc8ff\" stop-opacity=\"0.3\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"v3po\"><stop offset=\"0\" stop-color=\"#ffc46a\" stop-opacity=\"0.6799999999999999\"/><stop offset=\".35\" stop-color=\"#ff8a35\" stop-opacity=\"0.38\"/><stop offset=\"1\" stop-color=\"#ff7a2e\" stop-opacity=\"0\"/></radialGradient>\n<clipPath id=\"v3chao\"><g class=\"c2-mist\" style=\"animation-duration:26s\"><ellipse cx=\"80\" cy=\"432\" rx=\"120\" ry=\"7\" fill=\"#fff\" opacity=\"0.11\" filter=\"url(#c2Blur)\"/><ellipse cx=\"330\" cy=\"428\" rx=\"110\" ry=\"7\" fill=\"#fff\" opacity=\"0.11\" filter=\"url(#c2Blur)\"/></g><path d=\"M -10 440 Q 100 418 200 434 T 400 426 L 400 900 L -10 900 Z\"/></clipPath></defs><rect class=\"v3alto\" y=\"-444\" width=\"390\" height=\"401\" fill=\"#070b24\"/><rect y=\"-44\" width=\"390\" height=\"520\" fill=\"url(#c2Sky)\"/><circle class=\"sc-star\" cx=\"24\" cy=\"110\" r=\"1.1\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: 0s;\"/><circle class=\"sc-star\" cx=\"250\" cy=\"40\" r=\"0.9\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -1s;\"/><circle class=\"sc-star\" cx=\"352\" cy=\"30\" r=\"1.2\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -2s;\"/><circle class=\"sc-star\" cx=\"196\" cy=\"150\" r=\"0.9\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -0.6s;\"/><circle class=\"sc-star\" cx=\"130\" cy=\"120\" r=\"1\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -1.7s;\"/><circle class=\"sc-star\" cx=\"372\" cy=\"150\" r=\"0.8\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -2.4s;\"/><circle class=\"sc-star\" cx=\"40\" cy=\"200\" r=\"0.8\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -1.3s;\"/><circle class=\"sc-star\" cx=\"270\" cy=\"180\" r=\"0.7\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -0.3s;\"/><circle class=\"sc-star\" cx=\"330\" cy=\"240\" r=\"0.7\" fill=\"#fff\" opacity=\"1\" style=\"animation-delay: -2s;\"/><circle cx=\"92\" cy=\"190\" r=\"190\" fill=\"url(#v3orbe)\"/><circle cx=\"92\" cy=\"190\" r=\"62\" fill=\"url(#c2Halo)\"/><circle cx=\"92\" cy=\"190\" r=\"22\" fill=\"#f4f0d8\"/><g fill=\"#cfc9a6\" opacity=\".55\"><circle cx=\"85\" cy=\"184\" r=\"4\"/><circle cx=\"100\" cy=\"197\" r=\"2.6\"/><circle cx=\"96\" cy=\"180\" r=\"1.6\"/></g><path d=\"M -10 350 L 50 262 L 96 300 L 160 214 L 214 272 L 300 100 L 352 196 L 400 160 L 400 430 L -10 430 Z\" fill=\"url(#c2M1)\"/><path d=\"M 300 100 L 324 150 L 310 142 L 300 156 L 290 140 L 278 148 Z\" fill=\"#eef0ff\" opacity=\".92\"/><path d=\"M 160 214 L 180 250 L 168 243 L 160 256 L 151 241 L 142 248 Z\" fill=\"#eef0ff\" opacity=\".75\"/><path d=\"M 300 100 L 352 196 L 400 160 L 400 430 L 300 430 Z\" fill=\"#0b0a2a\" opacity=\".3\"/><path d=\"M300 100 L352 196 L370 182 L350 300 L372 430 L322 430 L332 250 Z\" fill=\"#0b0a2a\" opacity=\".14\"/><path d=\"M300 156 L300 420 L262 420 L280 300 L262 236 L282 186 Z\" fill=\"url(#v3fl)\"/><path d=\"M300 100 L262 180 L272 176 L278 148 Z\" fill=\"#fff\" opacity=\"0.06\"/><path d=\"M160 214 L214 272 L236 330 L206 420 L172 420 L178 300 Z\" fill=\"url(#v3fc)\"/><path d=\"M50 262 L96 300 L112 350 L90 420 L58 420 L64 330 Z\" fill=\"url(#v3fc)\"/><rect x=\"0\" y=\"270\" width=\"390\" height=\"160\" fill=\"url(#v3hz)\"/><path d=\"M -10 410 L 40 348 L 86 380 L 140 326 L 196 388 L 250 346 L 310 394 L 360 348 L 400 380 L 400 470 L -10 470 Z\" fill=\"#262356\"/><g fill=\"#000\" opacity=\".13\"><path d=\"M40 348 L86 380 L96 440 L52 440 Z\"/><path d=\"M140 326 L196 388 L206 440 L156 440 Z\"/><path d=\"M250 346 L310 394 L318 440 L262 440 Z\"/><path d=\"M360 348 L400 380 V440 H370 Z\"/></g><rect y=\"372\" width=\"390\" height=\"72\" fill=\"url(#v3hz)\" opacity=\".75\"/><g fill=\"#1b1840\"><path transform=\"translate(88 428) scale(0.62)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(103 430) scale(0.48)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(118 428) scale(0.56)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(140 430) scale(0.42)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(268 430) scale(0.44)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(286 430) scale(0.6)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(303 431) scale(0.5)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(318 429) scale(0.66)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(170 431) scale(0.34)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><path transform=\"translate(244 431) scale(0.36)\" d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/></g><g class=\"c2-mist\"><ellipse cx=\"120\" cy=\"402\" rx=\"150\" ry=\"14\" fill=\"#fff\" opacity=\"0.14\" filter=\"url(#c2Blur)\"/><ellipse cx=\"320\" cy=\"418\" rx=\"120\" ry=\"11\" fill=\"#fff\" opacity=\"0.14\" filter=\"url(#c2Blur)\"/></g><g fill=\"#100e26\"><g transform=\"translate(14 428)\"><path d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><rect x=\"-1.5\" y=\"10\" width=\"3\" height=\"6\"/></g><g transform=\"translate(38 436)\"><path d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><rect x=\"-1.5\" y=\"10\" width=\"3\" height=\"6\"/></g><g transform=\"translate(62 426)\"><path d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><rect x=\"-1.5\" y=\"10\" width=\"3\" height=\"6\"/></g><g transform=\"translate(330 430)\"><path d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><rect x=\"-1.5\" y=\"10\" width=\"3\" height=\"6\"/></g><g transform=\"translate(356 424)\"><path d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><rect x=\"-1.5\" y=\"10\" width=\"3\" height=\"6\"/></g><g transform=\"translate(380 434)\"><path d=\"M 0 -34 L 7 -18 L 3 -18 L 10 -4 L 5 -4 L 12 10 L -12 10 L -5 -4 L -10 -4 L -3 -18 L -7 -18 Z\"/><rect x=\"-1.5\" y=\"10\" width=\"3\" height=\"6\"/></g></g><path d=\"M -10 440 Q 100 418 200 434 T 400 426 L 400 640 L -10 640 Z\" fill=\"url(#c2G)\"/><path d=\"M -10 440 Q 100 418 200 434 T 400 426\" stroke=\"#8d86c8\" stroke-opacity=\"0.4\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M-10 500 Q 90 474 190 498 T 400 486 V640 H-10Z\" fill=\"#05040c\" opacity=\".16\"/><path d=\"M-10 566 Q 120 540 250 566 T 400 556 V640 H-10Z\" fill=\"#05040c\" opacity=\".20\"/><rect y=\"520\" width=\"390\" height=\"124\" fill=\"url(#v3base)\"/><rect class=\"v3base\" y=\"643\" width=\"390\" height=\"160\" fill=\"#08070f\"/><g stroke=\"#3a3560\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".5\"><path d=\"M94 538l-2.6 -5.3M94 538l0.4 -7.5M94 538l3.0 -4.9\"/><path d=\"M145 547l-2.7 -5.6M145 547l0.4 -7.8M145 547l3.1 -5.1\"/><path d=\"M244 471l-1.7 -3.6M244 471l0.3 -5.0M244 471l2.0 -3.3\"/><path d=\"M7 579l-3.1 -6.4M7 579l0.5 -9.0M7 579l3.6 -5.9\"/><path d=\"M102 495l-2.0 -4.2M102 495l0.3 -5.9M102 495l2.3 -3.9\"/><path d=\"M386 528l-2.4 -5.1M386 528l0.4 -7.1M386 528l2.8 -4.7\"/><path d=\"M325 529l-2.4 -5.1M325 529l0.4 -7.1M325 529l2.8 -4.7\"/><path d=\"M249 483l-1.9 -3.9M249 483l0.3 -5.4M249 483l2.2 -3.6\"/><path d=\"M261 471l-1.7 -3.6M261 471l0.3 -5.0M261 471l2.0 -3.3\"/><path d=\"M295 545l-2.6 -5.5M295 545l0.4 -7.7M295 545l3.1 -5.1\"/><path d=\"M118 466l-1.7 -3.4M118 466l0.3 -4.8M118 466l1.9 -3.2\"/><path d=\"M336 528l-2.4 -5.1M336 528l0.4 -7.1M336 528l2.8 -4.7\"/><path d=\"M279 585l-3.2 -6.6M279 585l0.5 -9.2M279 585l3.7 -6.0\"/><path d=\"M278 591l-3.2 -6.7M278 591l0.5 -9.4M278 591l3.8 -6.2\"/><path d=\"M154 574l-3.0 -6.3M154 574l0.5 -8.8M154 574l3.5 -5.8\"/><path d=\"M341 476l-1.8 -3.7M341 476l0.3 -5.2M341 476l2.1 -3.4\"/><path d=\"M54 492l-2.0 -4.1M54 492l0.3 -5.8M54 492l2.3 -3.8\"/><path d=\"M375 523l-2.4 -4.9M375 523l0.4 -6.9M375 523l2.8 -4.5\"/><path d=\"M244 504l-2.1 -4.4M244 504l0.4 -6.2M244 504l2.5 -4.1\"/><path d=\"M137 544l-2.6 -5.5M137 544l0.4 -7.7M137 544l3.1 -5.0\"/><path d=\"M261 485l-1.9 -3.9M261 485l0.3 -5.5M261 485l2.2 -3.6\"/><path d=\"M351 542l-2.6 -5.4M351 542l0.4 -7.6M351 542l3.0 -5.0\"/><path d=\"M278 492l-2.0 -4.1M278 492l0.3 -5.7M278 492l2.3 -3.8\"/><path d=\"M323 542l-2.6 -5.4M323 542l0.4 -7.6M323 542l3.0 -5.0\"/><path d=\"M112 471l-1.7 -3.6M112 471l0.3 -5.0M112 471l2.0 -3.3\"/><path d=\"M36 574l-3.0 -6.3M36 574l0.5 -8.8M36 574l3.5 -5.8\"/><path d=\"M160 483l-1.9 -3.9M160 483l0.3 -5.4M160 483l2.2 -3.6\"/><path d=\"M115 570l-3.0 -6.2M115 570l0.5 -8.6M115 570l3.5 -5.7\"/><path d=\"M339 468l-1.7 -3.5M339 468l0.3 -4.9M339 468l2.0 -3.2\"/><path d=\"M239 468l-1.7 -3.5M239 468l0.3 -4.9M239 468l2.0 -3.2\"/><path d=\"M279 508l-2.2 -4.5M279 508l0.4 -6.4M279 508l2.5 -4.2\"/><path d=\"M122 473l-1.7 -3.6M122 473l0.3 -5.1M122 473l2.0 -3.3\"/><path d=\"M234 466l-1.7 -3.4M234 466l0.3 -4.8M234 466l1.9 -3.2\"/><path d=\"M78 519l-2.3 -4.8M78 519l0.4 -6.8M78 519l2.7 -4.4\"/><path d=\"M238 484l-1.9 -3.9M238 484l0.3 -5.5M238 484l2.2 -3.6\"/><path d=\"M18 583l-3.1 -6.5M18 583l0.5 -9.1M18 583l3.7 -6.0\"/><path d=\"M123 596l-3.3 -6.9M123 596l0.5 -9.6M123 596l3.8 -6.3\"/><path d=\"M348 515l-2.3 -4.7M348 515l0.4 -6.6M348 515l2.6 -4.3\"/><path d=\"M365 533l-2.5 -5.2M365 533l0.4 -7.3M365 533l2.9 -4.8\"/><path d=\"M94 504l-2.1 -4.4M94 504l0.4 -6.2M94 504l2.5 -4.1\"/><path d=\"M379 535l-2.5 -5.2M379 535l0.4 -7.3M379 535l2.9 -4.8\"/><path d=\"M214 464l-1.6 -3.4M214 464l0.3 -4.7M214 464l1.9 -3.1\"/><path d=\"M162 543l-2.6 -5.5M162 543l0.4 -7.7M162 543l3.1 -5.0\"/><path d=\"M10 548l-2.7 -5.6M10 548l0.4 -7.8M10 548l3.1 -5.1\"/><path d=\"M246 470l-1.7 -3.6M246 470l0.3 -5.0M246 470l2.0 -3.3\"/><path d=\"M264 511l-2.2 -4.6M264 511l0.4 -6.5M264 511l2.6 -4.3\"/><path d=\"M275 565l-2.9 -6.0M275 565l0.5 -8.5M275 565l3.4 -5.6\"/><path d=\"M11 470l-1.7 -3.6M11 470l0.3 -5.0M11 470l2.0 -3.3\"/></g><path d=\"M 40 560 C 110 520 70 470 150 440 C 230 410 180 350 240 310 C 290 275 270 190 300 110\" pathLength=\"100\" stroke=\"#ffe7a8\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"1 3\" opacity=\".5\"/>";
const V3_DEFS = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs>\n<filter id=\"o3rasgo\" x=\"-5%\" y=\"-5%\" width=\"110%\" height=\"110%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".035\" numOctaves=\"3\" seed=\"4\"/><feDisplacementMap in=\"SourceGraphic\" scale=\"9\"/></filter>\n<filter id=\"o3fibra\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".02 .6\" numOctaves=\"3\" seed=\"8\"/><feColorMatrix values=\"0 0 0 0 .1  0 0 0 0 .05  0 0 0 0 .02  .9 .5 0 0 -.42\"/><feComposite in2=\"SourceGraphic\" operator=\"in\"/></filter>\n<filter id=\"o3mancha\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".012 .018\" numOctaves=\"4\" seed=\"3\"/><feColorMatrix values=\"0 0 0 0 .42  0 0 0 0 .26  0 0 0 0 .1  .7 0 0 0 -.27\"/><feComposite in2=\"SourceGraphic\" operator=\"in\"/></filter>\n<linearGradient id=\"o3mad\" x2=\"0\" y2=\"1\"><stop stop-color=\"#80522d\"/><stop offset=\".12\" stop-color=\"#66401f\"/><stop offset=\"1\" stop-color=\"#3c2411\"/></linearGradient>\n<linearGradient id=\"o3pap\" x2=\"0\" y2=\"1\"><stop style=\"stop-color:#dcc4b0\"/><stop offset=\"1\" style=\"stop-color:#c0a48d\"/></linearGradient>\n<radialGradient id=\"o3luz\"><stop stop-color=\"#ffc56a\" stop-opacity=\".75\"/><stop offset=\".35\" stop-color=\"#ff9636\" stop-opacity=\".3\"/><stop offset=\"1\" stop-color=\"#ff7a1a\" stop-opacity=\"0\"/></radialGradient>\n<linearGradient id=\"o3fogo\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ff8a2a\"/><stop offset=\".6\" stop-color=\"#ffc04d\"/><stop offset=\"1\" stop-color=\"#fff0b8\"/></linearGradient>\n<linearGradient id=\"o3tenda\" x2=\"0\" y2=\"1\"><stop stop-color=\"#7d4a26\"/><stop offset=\"1\" stop-color=\"#2b170d\"/></linearGradient>\n<linearGradient id=\"o3capa\" x2=\"1\"><stop stop-color=\"#07060b\"/><stop offset=\".72\" stop-color=\"#15101c\"/><stop offset=\"1\" stop-color=\"#4a2c20\"/></linearGradient>\n</defs></svg>";
const V3_FL = "M0 0C-13 -2 -16 -16 -8 -27C-7 -20 -3 -20 -3 -24C-4 -33 1 -40 7 -46C5 -36 15 -30 14 -14C13 -4 8 0 0 0Z";
/* camada de vida das cenas: pássaros de dia, estrela cadente e vaga-lumes à noite, neve no cume, brasas e folhas no vento */
function cenaViva(cv, o) {
  if (!cv) return undefined;
  let quieto = false;
  try { quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* segue */ }
  if (quieto) return undefined;
  const c = cv.getContext("2d");
  const R = (a, b) => a + Math.random() * (b - a);
  const neve = Array.from({ length: 34 }, () => ({ p: Math.random(), v: R(0.1, 0.24), y: R(-5, 7), s: R(0.7, 1.7) }));
  const brasa = Array.from({ length: o.fogo ? 20 : 0 }, () => ({ p: Math.random(), v: R(0.18, 0.42), x: R(-12, 12), k: R(0, 6) }));
  const folha = Array.from({ length: 6 }, () => ({ p: Math.random(), v: R(0.035, 0.07), y: R(0.5, 0.85), k: R(0, 6) }));
  const vaga = Array.from({ length: 12 }, () => ({ x: R(0.05, 0.95), y: R(0, 1), k: R(0, 6), v: R(0.3, 0.8) }));
  let bando = { p: -0.2, y: 0.24, d: 1 }, cad = { t: 3, p: 2, x: 0, y: 0 }, raf = 0, ant = 0, morto = false;
  const hora = () => { if (window.__hora != null) return window.__hora; const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  function quadro(ms) {
    if (morto) return;
    raf = requestAnimationFrame(quadro);
    if (document.hidden || ms - ant < 30) return;
    const dt = Math.min(0.08, (ms - ant) / 1000 || 0.03), t = ms / 1000; ant = ms;
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    const q = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); }
    c.setTransform(cv.width / o.w, 0, 0, cv.height / o.h, 0, 0); c.clearRect(0, 0, o.w, o.h);
    const H = o.sempreNoite ? 22 : hora(), noite = H >= 18.8 || H < 5.3, vento = 0.6 + 0.4 * Math.sin(t * 0.35) + 0.25 * Math.sin(t * 1.1);
    c.fillStyle = "#fff";
    neve.forEach((n) => { n.p += n.v * dt * (0.7 + vento); if (n.p > 1) { n.p = 0; n.y = R(-5, 7); } c.globalAlpha = 0.85 * Math.sin(Math.PI * n.p); c.beginPath(); c.arc(o.cume[0] + 3 + n.p * 74, o.cume[1] + 6 + n.y - n.p * 13 + Math.sin(n.p * 9 + n.y) * 3, n.s, 0, 7); c.fill(); });
    if (!noite) {
      bando.p += dt * 0.045 * bando.d;
      if (bando.p > 1.25 || bando.p < -0.25) bando = { p: Math.random() < 0.5 ? -0.2 : 1.2, y: R(0.14, 0.4), d: 1 }, bando.d = bando.p < 0 ? 1 : -1;
      c.globalAlpha = 0.75; c.strokeStyle = "#1d2440"; c.lineWidth = 1.7; c.lineCap = "round";
      [[0, 0], [-13, 8], [-15, -7], [-28, 13], [-31, -11]].forEach(([x, y], i) => { const X = bando.p * o.w + x * bando.d, Y = bando.y * o.h + y + Math.sin(t * 1.3 + i) * 2, a = Math.sin(t * 9 + i * 1.3) * 3.6; c.beginPath(); c.moveTo(X - 6, Y - a); c.quadraticCurveTo(X - 2.5, Y - 2, X, Y); c.quadraticCurveTo(X + 2.5, Y - 2, X + 6, Y - a); c.stroke(); });
    } else {
      cad.t -= dt; if (cad.t < 0) cad = { t: R(5, 10), p: 0, x: R(0.1, 0.7) * o.w, y: R(0.03, 0.2) * o.h };
      if (cad.p < 1) { cad.p += dt * 1.5; const X = cad.x + cad.p * 100, Y = cad.y + cad.p * 40, g = c.createLinearGradient(X - 40, Y - 16, X, Y); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(255,255,255,.95)"); c.globalAlpha = Math.sin(Math.PI * Math.min(1, cad.p)); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(X - 40, Y - 16); c.lineTo(X, Y); c.stroke(); }
      vaga.forEach((v) => { const X = v.x * o.w + Math.sin(t * v.v + v.k) * 18, Y = o.chao + v.y * (o.h - o.chao) * 0.6 + Math.cos(t * v.v * 1.3 + v.k) * 10, b = Math.max(0, Math.sin(t * 1.6 + v.k * 3)); c.globalAlpha = b * 0.25; c.fillStyle = "#e6ff9a"; c.beginPath(); c.arc(X, Y, 5, 0, 7); c.fill(); c.globalAlpha = b; c.beginPath(); c.arc(X, Y, 1.4, 0, 7); c.fill(); });
    }
    folha.forEach((f) => { f.p += f.v * dt * (0.5 + vento); if (f.p > 1.1) { f.p = -0.1; f.y = R(0.5, 0.85); } const X = f.p * o.w, Y = f.y * o.h + Math.sin(t * 1.4 + f.k) * 14; c.save(); c.translate(X, Y); c.rotate(t * 1.7 + f.k); c.globalAlpha = 0.7; c.fillStyle = noite ? "#4fb39a" : "#8fbf5a"; c.beginPath(); c.ellipse(0, 0, 4, 1.8, 0, 0, 7); c.fill(); c.restore(); });
    if (o.fogo) brasa.forEach((b) => { b.p += b.v * dt; if (b.p > 1) { b.p = 0; b.x = R(-12, 12); } c.globalAlpha = 1 - b.p; c.fillStyle = b.p < 0.5 ? "#ffd36a" : "#ff7a2e"; c.beginPath(); c.arc(o.fogo[0] + b.x + Math.sin(b.p * 7 + b.k) * 9 + b.p * 14 * vento, o.fogo[1] - 26 - b.p * 110, 1.7 * (1 - b.p * 0.6), 0, 7); c.fill(); });
    c.globalAlpha = 1;
  }
  raf = requestAnimationFrame(quadro);
  return () => { morto = true; cancelAnimationFrame(raf); };
}

/* largura e altura da tela viram uma escala só: o desenho é sempre 390 x 844 */
function useV3Fit() {
  const ref = useRef(null);
  const [m, setM] = useState({ w: 390, h: 844 });
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const go = () => setM({ w: el.clientWidth || 390, h: el.clientHeight || 844 });
    go();
    let ro = null;
    try { ro = new ResizeObserver(go); ro.observe(el); } catch (e) { window.addEventListener("resize", go); }
    return () => { if (ro) ro.disconnect(); else window.removeEventListener("resize", go); };
  }, []);
  return [ref, m];
}
const V3Nav = React.createContext(null);
/* fit "largura": ocupa a largura e corta o céu em cima; fit "inteiro": mostra o desenho todo */
function V3Tela({ aba, inteiro, atras, topo, children }) {
  const nav = React.useContext(V3Nav);
  const [ref, { w, h }] = useV3Fit();
  const W = Math.min(w, 460);
  const s = inteiro ? Math.min(W / 390, h / 844) : W / 390;
  const x = (w - 390 * s) / 2, y = h - 844 * s;
  return ReactDOM.createPortal(
    <div className="v3" style={{ "--tema": T.accent }}>
      <style>{CAMP2_CSS + V3_CSS}</style>
      {atras}
      <div ref={ref} style={{ position: "absolute", left: 0, right: 0, top: "env(safe-area-inset-top, 0px)", bottom: "env(safe-area-inset-bottom, 0px)" }}>
        <div className="palco" style={{ transform: `translate(${x}px, ${y}px) scale(${s})` }}>{children}</div>
        <div className="topo" style={{ transform: `translate(${x}px, 0) scale(${s})` }}>
          {topo}
          <div className="bts"><ScrollButton onOpen={nav.openScroll} /><BookButton onOpen={nav.openBook} status={nav.diary} /></div>
        </div>
        <nav aria-label="Abas" style={{ left: Math.max(0, (w - 460) / 2), right: Math.max(0, (w - 460) / 2) }}>
          {nav.tabs.map((t) => <button key={t.id} className={t.id === aba ? "on" : ""} aria-current={t.id === aba ? "page" : undefined} onClick={() => nav.go(t.id)}>{t.label}</button>)}
        </nav>
      </div>
    </div>, document.body);
}
function V3Vida({ opt, h }) {
  const ref = useRef(null);
  useEffect(() => cenaViva(ref.current, opt), []);
  return <canvas ref={ref} aria-hidden="true" className="a" style={{ left: 0, top: 0, width: 390, height: h || 844, pointerEvents: "none", zIndex: 2 }} />;
}
function V3Folha({ titulo, onClose, children }) {
  return ReactDOM.createPortal(<>
    <style>{V3_CSS}</style>
    <button className="v3f" style={{ width: "100%" }} aria-label="Fechar" onClick={onClose} />
    <div className="v3p" role="dialog" aria-label={titulo}><h2>{titulo}</h2>{children}<div><button onClick={onClose}>Fechar</button></div></div>
  </>, document.body);
}
/* ---------- árvore: 60 estágios, um a cada 1,67% da rota ---------- */
const arvore60 = (pct) => Math.max(1, Math.min(60, Math.floor(pct * 0.6 + 1e-9) + 1));
const arvoreNome = (v) => TREE_STAGES[Math.ceil(v / 3) - 1];
const arvorePintura = (v) => treeArt(Math.ceil(v / 3) - 1);
const V3_AURA = '<defs><radialGradient id="aura"><stop offset="0" stop-color="#5eead4" stop-opacity=".4"/><stop offset="1" stop-color="#5eead4" stop-opacity="0"/></radialGradient></defs>';
function arvoreDesenho(s) {const g=s/60;
if(s<=5){const h=6+s*3.2;return `<ellipse cx="0" cy="1" rx="7" ry="2" fill="#000" opacity=".4"/><g class="arv"><path d="M0 1Q2 ${-h*.5} 0 ${-h}" stroke="#6b8f3e" stroke-width="2" fill="none" stroke-linecap="round"/>${Array.from({length:s},(_,i)=>{const y=-h*(.45+.55*(i+1)/s),d=i%2?1:-1;return `<g class="cop" style="animation-delay:${-i*.5}s"><path d="M0 ${y}q${d*5} -7 ${d*12} -4q${-d*3} 7 ${-d*12} 4Z" fill="${i%2?'#2f7d62':'#3b9170'}"/></g>`}).join('')}</g>`}
const k=.24+.78*Math.pow((s-5)/55,.85),nr=Math.floor(g*7),nl=Math.floor(Math.max(0,g-.4)*20);
const luz=[[-20,-78],[18,-82],[-4,-98],[26,-62],[-26,-58],[8,-66],[-10,-84],[14,-100],[-16,-92],[24,-74],[0,-60],[-22,-68]].slice(0,nl).map(([x,y],i)=>`<circle class="run" style="animation-delay:${-i*.4}s" cx="${x}" cy="${y}" r="1.9" fill="${g>.85?'#ffd45a':'#9ff5e2'}"/>`).join('');
return V3_AURA+`<g transform="scale(${k.toFixed(3)})">${g>.3?'<circle class="run" cx="0" cy="-70" r="50" fill="url(#aura)"/>':''}<ellipse cx="0" cy="0" rx="24" ry="4" fill="#000" opacity=".4"/><g class="arv"><g transform="translate(-43 -116)"><path d="M37 116C39 98 38 84 36 70L27 58 38 65 42 50 47 66 58 56 49 72C48 88 49 100 52 116L58 118H30Z" fill="#4a2f22"/><path d="M43 116C45 98 44 84 44 66L58 56 49 72C48 88 49 100 52 116Z" fill="#8a4f2a"/><g class="cop"><path d="M43 8C31 8 25 16 26 24 15 24 9 33 13 42 8 50 14 60 24 59 30 66 40 65 43 60 47 66 58 65 62 59 72 60 78 50 73 42 77 32 70 24 60 24 61 15 54 8 43 8Z" fill="#1f5b4d"/><path d="M43 8C54 8 61 15 60 24 70 24 77 32 73 42 78 50 72 60 62 59 58 65 47 66 43 60Z" fill="#2f7d62"/></g><g class="cop" style="animation-delay:-1.4s"><circle cx="27" cy="38" r="9" fill="#2b7159"/><circle cx="58" cy="34" r="10" fill="#3b9170"/><circle cx="42" cy="22" r="9" fill="#358468"/><path d="M50 18q7 1 8 9M59 36q7 1 7 8M28 34q-6 2-5 9" stroke="#5eead4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></g>${Array.from({length:nr},(_,i)=>`<path class="run" style="animation-delay:${-i*.5}s" d="M${i%2?45:41} ${108-i*5.5}v-4" stroke="#5eead4" stroke-width="1.8" stroke-linecap="round"/>`).join('')}</g>${luz}</g></g>`}

/* ---------- céu do Status: amanhecer, dia, tarde e noite, trocando devagar ---------- */
function v3Ceu(cena, setHora) {
  const NS = "http://www.w3.org/2000/svg", $ = (q) => cena.querySelector(q), $$ = (q) => [...cena.querySelectorAll(q)];
  const H=[[6,{s:['#2a2a6a','#c2607a','#ffb37a'],a:'#8f86c4',b:'#4a3f7a',m2:'#3a3468',g0:'#2a2a4a',g1:'#12121f',p:'#1a1838',p2:'#2c2850',hz:'#ffb37a',ba:'#0c0b16',o:'#ffd9a0',st:.25,y:74,pool:.8,sh:0}],
[12,{s:['#2f74b8','#7fbde6','#d8eefb'],a:'#a9b8de',b:'#5d6fa6',m2:'#4a6f8a',g0:'#3f7d4a',g1:'#1c4426',p:'#1d3b2a',p2:'#2c5a40',hz:'#cfe6f2',ba:'#0f2a18',o:'#fff6c8',st:0,y:0,pool:.35,sh:0}],
[18,{s:['#1c1a4a','#8a3f6a','#f08a4a'],a:'#8a78b8',b:'#3d3068',m2:'#33295c',g0:'#2a2440',g1:'#100d1c',p:'#15122b',p2:'#251f42',hz:'#f08a4a',ba:'#0b0912',o:'#ffb46a',st:.35,y:96,pool:.9,sh:0}],
[22,{s:['#070b24','#1c1a4a','#5a2f5e'],a:'#6c6aa8',b:'#2d2a5c',m2:'#262356',g0:'#1c1a36',g1:'#0b0a18',p:'#100e26',p2:'#1b1840',hz:'#6a4a86',ba:'#08070f',o:'#f4f0d8',st:1,y:0,pool:1,sh:1}]];
const alvo=[];const reg=(els,prop,f)=>els.forEach(e=>{e.style.transition=prop+' 2.4s ease';alvo.push([e,prop,f])});
const st=id=>$$('#'+id+' stop');
st('c2Sky').forEach((e,i)=>reg([e],'stop-color',P=>P.s[i]));reg([st('c2M1')[0]],'stop-color',P=>P.a);reg([st('c2M1')[1]],'stop-color',P=>P.b);
reg([st('c2G')[0]],'stop-color',P=>P.g0);reg([st('c2G')[1]],'stop-color',P=>P.g1);reg(st('v3hz'),'stop-color',P=>P.hz);reg(st('v3base'),'stop-color',P=>P.ba);reg(st('c2Halo'),'stop-color',P=>P.o);
reg($$('[fill="#262356"]'),'fill',P=>P.m2);reg($$('g[fill="#1b1840"]'),'fill',P=>P.p2);reg($$('g[fill="#100e26"]'),'fill',P=>P.p);
const gs=document.createElementNS(NS,'g');const es=$$('.sc-star');es[0].before(gs);es.forEach(e=>gs.appendChild(e));gs.style.transition='opacity 2.4s';alvo.push([gs,'opacity',P=>P.st]);
const orb=document.createElementNS(NS,'g');const os=$$('circle[cx="92"][cy="190"]'),cr=$('g[fill="#cfc9a6"]');os[0].before(orb);os.forEach(e=>orb.appendChild(e));orb.appendChild(cr);
reg([os[2]],'fill',P=>P.o);cr.style.transition='opacity 1.2s';alvo.push([cr,'opacity',P=>P.sh*.55]);orb.style.transition='transform 2.4s ease-in-out';
/* nuvens que passam atrás da montanha */
const nu=document.createElementNS(NS,'g');nu.innerHTML=[[60,96,1,70,0],[230,40,.7,95,-40],[150,240,.8,82,-60]].map(([x,y,k,d,a])=>`<g class="nuv" style="animation-duration:${d}s;animation-delay:${a}s"><g transform="translate(0 ${y}) scale(${k})"><ellipse rx="42" ry="11"/><ellipse cx="-16" cy="-8" rx="20" ry="12"/><ellipse cx="13" cy="-11" rx="25" ry="15"/></g></g>`).join('');nu.setAttribute('fill','#fff');
$('[fill="url(#c2M1)"]').before(nu);nu.style.transition='opacity 2.4s';alvo.push([nu,'opacity',P=>P.st>.9?.07:P.st?.22:.7]);
/* pinheiros balançam */
$$('g[fill="#100e26"] > g > path, g[fill="#1b1840"] > path').forEach((e,i)=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','pin');g.style.animationDelay=-(i*.7)+'s';e.before(g);g.appendChild(e)});
reg($$('.v3base'),'fill',P=>P.ba);const raiz=cena.closest('.v3');if(raiz)reg([raiz],'background-color',P=>P.ba);
reg($$('.v3alto'),'fill',P=>P.s[0]);
const aplica=h=>{const P=H[h<5||h>=19?3:h<8?0:h<17?1:2][1];alvo.forEach(([e,p,f])=>e.style.setProperty(p,f(P)));orb.style.transform=`translateY(${P.y}px)`};
  return aplica;
}
/* quem toca no sol espia outra hora por 5 minutos; depois volta a hora de verdade */
function v3Espia(h) {
  window.__hora = h; clearTimeout(window.__horaT);
  window.__horaT = setTimeout(() => { window.__hora = null; window.dispatchEvent(new Event("rb-hora")); }, 300000);
  window.dispatchEvent(new Event("rb-hora"));
}
function useV3Hora(fn) {
  useEffect(() => {
    const go = () => fn(window.__hora != null ? window.__hora : new Date().getHours());
    go();
    const id = setInterval(go, 60000);
    window.addEventListener("rb-hora", go);
    return () => { clearInterval(id); window.removeEventListener("rb-hora", go); };
  }, []);
}
const V3_TRILHA = "M 40 560 C 110 520 70 470 150 440 C 230 410 180 350 240 310 C 290 275 270 190 300 110";
const V3_TAG = [[0, 466, 22], [37, 450, 21], [75, 464, 21], [113, 482, 19], [250, 500, 22], [288, 482, 20], [326, 500, 18]];
const V3_SOMBRA = ["M21.4 493.0L22.6 489.0L-21.6 476.1L-23.1 481.4Z", "M57.2 476.9L58.8 473.1L16.6 454.8L14.5 459.8Z", "M95.1 490.9L96.9 487.1L55.3 467.5L53.0 472.4Z", "M131.1 508.9L132.9 505.1L103.6 490.4L101.2 495.3Z", "M271.0 523.1L273.0 526.9L291.3 518.2L288.8 513.3Z", "M307.1 505.1L308.9 508.9L339.4 495.3L337.1 490.4Z", "M343.6 522.9L344.4 527.1L387.1 518.4L385.9 513.1Z"];
const V3_DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const v3Data = (k) => `${Number(k.slice(8))} de ${MONTHS_PT[Number(k.slice(5, 7)) - 1].toLowerCase()}`;
/* o próximo passo do dia: agenda, meta da semana, diário */
function v3Passo(state, today, diary) {
  const start = state.routeStart || today;
  const wl = state.weeklies || [], fs = state.finals || [];
  const ag = agendaDay(state, Date.now()), b = ag.now;
  const next = wl.find((g) => !g.done);
  if (b && !b.work && !ag.marks[b.id]) return { a: b.title, s: `Agora, até ${agHM(b.e)}`, k: "bloco", id: b.id, ir: "hoje" };
  if (!fs.length && !wl.length) return { a: "Escolher o primeiro objetivo", s: start > today ? `A rota começa ${daysBetween(today, start) === 1 ? "amanhã" : `em ${fmtDM(start)}`}` : "O cume ainda está sem bandeira", ir: "goals" };
  if (next) return { a: next.title, s: `Meta da semana, ${wl.filter((g) => g.done).length} de ${wl.length} feitas`, k: "meta", id: next.id, ir: "goals" };
  if (start > today) return { a: "Tudo pronto para o Dia 1", s: `A rota começa em ${fmtDM(start)}`, ir: "goals" };
  if (!wl.length) return { a: "Escolher as metas da semana", s: "No máximo 3, uma por objetivo", ir: "goals" };
  if (!diary.writtenToday) return { a: "Escrever a página de hoje", s: `Diário, prazo ${diary.hhmm}`, ir: "diario" };
  return { a: "Dia fechado", s: "Metas e diário em dia", ok: true, ir: "goals" };
}
function StatusCena({ state, lvl, rank, title, into, need, daysLeft, nfDays, onDock, onReview, onMark, onToggle, onDaily }) {
  useMinuteTick();
  const nav = React.useContext(V3Nav);
  const cena = useRef(null), ceu = useRef(null), palco = useRef(null), ocupado = useRef(false);
  const [folha, setFolha] = useState(null);
  const [andou, setAndou] = useState(false);
  const [ver, setVer] = useState(null);
  useV3Hora((h) => { if (!ceu.current) ceu.current = v3Ceu(cena.current); ceu.current(h); });
  useEffect(() => { const t = setTimeout(() => setAndou(true), 250); return () => clearTimeout(t); }, []);
  useScenePause(palco);
  const now = new Date(), today = dayKey(now), start = state.routeStart || today, antes = start > today;
  const total = Math.max(1, daysBetween(start, state.deadline) + 1);
  const day = antes ? 0 : Math.min(total, daysBetween(start, today) + 1);
  const ws = weekStartKey(now);
  const week = Array.from({ length: 7 }, (_, i) => {
    const k = addDays(ws, i), items = (state.history || []).filter((x) => x.date === k && (x.xp || 0) > 0);
    return { key: k, items, xp: items.reduce((a, x) => a + x.xp, 0) };
  });
  const maxXp = Math.max(60, ...week.map((w) => w.xp));
  const xpHoje = (week.find((w) => w.key === today) || { xp: 0 }).xp;
  /* cada dia com XP leva o herói um passo adiante */
  const frac = antes ? 0.02 : Math.max(0.02, Math.min(1, (day - 1 + (xpHoje > 0 ? 1 : 0)) / total));
  const hero = campPointAt(frac);
  const nf = state.nofap || {};
  const recaida = nf.lastRelapseAt && Date.now() - nf.lastRelapseAt < 86400000;
  const lit = nf.active && nfDays > 0 && !recaida;
  const k = nfDays >= 28 ? 1.5 : nfDays >= 21 ? 1.3 : nfDays >= 7 ? 1.05 : 0.75;
  const st = treeStageInfo(state), est = arvore60(st.pct);
  const alt = est <= 5 ? 6 + est * 3.2 + 6 : 112 * (0.24 + 0.78 * Math.pow((est - 5) / 55, 0.85));
  const passo = v3Passo(state, today, nav.diary);
  const hojeI = now.getDay(), aura = RANK_BASE[rank] || "#ffb02e";
  const ir = (p) => (p === "diario" ? nav.openBook() : p === "hoje" ? onDaily() : nav.go("goals"));
  /* o lacre solta uma faísca que acende a tocha de hoje; só então a meta é marcada */
  const carimba = () => {
    if (!passo.k) { ir(passo.ir); return; }
    if (ocupado.current) return;
    ocupado.current = true;
    const fim = () => { ocupado.current = false; if (passo.k === "meta") onToggle(passo.id); else onMark(passo.id, "done"); };
    const f = document.createElement("i"), t = CAMP_TORCH[hojeI];
    let quieto = false; try { quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* segue */ }
    if (quieto || !palco.current || !f.animate) { fim(); return; }
    f.className = "fais"; palco.current.appendChild(f);
    const a = f.animate([{ transform: "translate(326px,752px) scale(1)" }, { transform: `translate(${(326 + t[0]) / 2 + 30}px,610px) scale(1.7)`, offset: 0.5 }, { transform: `translate(${t[0]}px,${t[1] + 56}px) scale(1)` }], { duration: 800, easing: "cubic-bezier(.4,0,.3,1)" });
    let feito = false; const acaba = () => { if (feito) return; feito = true; f.remove(); fim(); };
    a.onfinish = acaba; setTimeout(acaba, 1100);
  };
  const pool = [[22, 491], [58, 475], [96, 489], [132, 507], [272, 525], [308, 507], [344, 525]];
  const vv = ver == null ? est : ver;
  return (
    <>
      <V3Tela aba="dash" topo={<>
        <div className="a s" style={{ left: 18, top: 14, fontSize: 14, lineHeight: "18px", fontWeight: 600, whiteSpace: "nowrap" }}>{V3_DIAS[hojeI]}, {v3Data(today)}<div style={{ fontWeight: 500 }}>{antes ? `Começa em ${fmtDM(start)}` : `Dia ${day} da rota`}</div></div>
        <button className="a s ceu" onClick={() => setFolha({ k: "cume" })} aria-label={`${daysLeft} dias até o cume`} style={{ left: 14, top: 70 }}><b>{daysLeft}</b><span>dias até o cume<small>{v3Data(state.deadline)}</small></span></button>
      </>}>
        <div ref={palco} className="a" style={{ inset: 0 }}>
          <svg viewBox="0 -44 390 844" width="390" height="844" aria-hidden="true" className="a" style={{ inset: 0, overflow: "visible" }}>
            <g ref={cena} dangerouslySetInnerHTML={{ __html: V3_CENA }} />
            {!antes && <path pathLength="100" d={V3_TRILHA} stroke="#ffb02e" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="100" style={{ strokeDashoffset: andou ? 100 - frac * 100 : 100, transition: "stroke-dashoffset 1.6s cubic-bezier(.3,.9,.3,1)" }} />}
            <line x1="300" y1="100" x2="300" y2="74" stroke="#d8d2c0" strokeWidth="1.6" /><path className="c2-flag" d="M 300 75 L 322 80 L 300 88 Z" fill="#e23b3b" />
            <g clipPath="url(#v3chao)">
              {lit && (<><ellipse className="c2-pool" cx="219" cy="552" rx={150 + 60 * k} ry={52 + 24 * k} fill="url(#v3po)" /><ellipse className="c2-pool" cx="219" cy="554" rx={70 + 27 * k} ry={22 + 9 * k} fill="url(#v3po)" /></>)}
              {week.map((w, i) => (w.xp > 0 ? <ellipse key={i} cx={pool[i][0]} cy={pool[i][1]} rx="34" ry="11" fill="url(#v3po)" opacity=".75" /> : null))}
            </g>
            {lit && <g fill="#000" opacity=".34">{V3_SOMBRA.map((d, i) => <path key={i} d={d} />)}</g>}
            <ellipse cx="352" cy="587" rx="32" ry="6" opacity=".34" />
            {week.map((w, i) => (
              <g key={w.key} transform={`translate(${CAMP_TORCH[i][0]} ${CAMP_TORCH[i][1] + 22})`}>
                <ellipse cx="0" cy="33" rx="9" ry="2.6" fill="#000" opacity=".4" />
                <path d="M -1.6 6 L 1.6 6 L 2.2 32 L -2.2 32 Z" fill="#2a2433" /><path d="M -1.6 6 L 0 6 L 0 32 L -2.2 32 Z" fill="#4a4258" /><path d="M -7 0 L 7 0 L 5 7 L -5 7 Z" fill="#3a3346" />
                <path d="M -7 0 L 7 0 L 6.4 2 L -6.4 2 Z" fill={w.key === today ? "#ffb02e" : "#6a6280"} /><rect x="-4" y="12" width="8" height="2" rx="1" fill="#6a6280" />
                {lit && <path d={i < 4 ? "M1.5 7L2.1 32M6.6 .4L4.8 6.6" : "M-1.5 7L-2.1 32M-6.6 .4L-4.8 6.6"} stroke="#ffa050" strokeLinecap="round" opacity=".5" fill="none" />}
                {w.xp > 0 && (
                  <g transform={`scale(${(0.8 + (w.xp / maxXp) * 0.6).toFixed(2)})`}>
                    <ellipse cx="0" cy="-6" rx="14" ry="16" fill="#ff9a3c" opacity=".35" filter="url(#c2Blur)" />
                    <path className="c2-f1" d="M 0 0 C -7 -2 -7 -10 -2 -15 C -3 -10 2 -10 1 -20 C 7 -14 8 -5 0 0 Z" fill="url(#c2Fo)" style={{ animationDelay: `${-i * 0.23}s` }} />
                    <path className="c2-f2" d="M 0 0 C -4 -2 -4 -7 0 -12 C 4 -7 4 -2 0 0 Z" fill="url(#c2Fm)" style={{ animationDelay: `${-i * 0.17}s` }} />
                    <path className="c2-f3" d="M 0 -1 C -1.8 -2 -1.6 -5 0 -7 C 1.6 -5 1.8 -2 0 -1 Z" fill="#fffbe0" />
                  </g>
                )}
              </g>
            ))}
            <g transform="translate(219 548)">
              <g dangerouslySetInnerHTML={{ __html: "<ellipse cx=\"0\" cy=\"10\" rx=\"40\" ry=\"8\" fill=\"#000\" opacity=\".5\"/><g fill=\"#4a4658\"><ellipse cx=\"-26\" cy=\"8\" rx=\"8\" ry=\"5\"/><ellipse cx=\"-12\" cy=\"13\" rx=\"8\" ry=\"5\"/><ellipse cx=\"6\" cy=\"14\" rx=\"9\" ry=\"5\"/><ellipse cx=\"24\" cy=\"10\" rx=\"8\" ry=\"5\"/></g><g fill=\"#8d879c\" opacity=\".6\"><ellipse cx=\"-27\" cy=\"6.4\" rx=\"5\" ry=\"2\"/><ellipse cx=\"-13\" cy=\"11.4\" rx=\"5\" ry=\"2\"/><ellipse cx=\"5\" cy=\"12.4\" rx=\"6\" ry=\"2\"/><ellipse cx=\"23\" cy=\"8.4\" rx=\"5\" ry=\"2\"/></g><g fill=\"none\" stroke=\"#ffb066\" stroke-width=\"1.3\" stroke-linecap=\"round\" opacity=\".8\"><path d=\"M-31 5q5-3 9-1M-17 10q5-3 9-1M0 11q6-3 11 0M19 7q4-3 8-1\"/></g><ellipse cy=\"5\" rx=\"17\" ry=\"4.500\" fill=\"#ff7a1e\" opacity=\".75\"/><g transform=\"rotate(-18)\"><rect x=\"-26\" y=\"-2\" width=\"52\" height=\"9\" rx=\"4.5\" fill=\"url(#c2Wood)\"/><circle cx=\"24\" cy=\"2.5\" r=\"3.4\" fill=\"#c79a6a\"/><circle cx=\"24\" cy=\"2.5\" r=\"1.4\" fill=\"#7a5230\"/></g><g transform=\"rotate(16)\"><rect x=\"-26\" y=\"-3\" width=\"52\" height=\"9\" rx=\"4.5\" fill=\"url(#c2Wood)\"/><circle cx=\"-24\" cy=\"1.5\" r=\"3.4\" fill=\"#c79a6a\"/><circle cx=\"-24\" cy=\"1.5\" r=\"1.4\" fill=\"#7a5230\"/></g>" }} />
              {lit && (<>
                <ellipse cx="0" cy="-22" rx={30 * k} ry={36 * k} fill="#ff8a2a" opacity=".35" filter="url(#c2Blur)" />
                <g transform={`translate(-2 -4) scale(${(2.4 * k).toFixed(2)})`}>
                  <path className="c2-f1" d="M 0 0 C -8 -2 -9 -10 -3 -16 C -4 -10 1 -11 0 -22 C 8 -15 9 -5 0 0 Z" fill="url(#c2Fo)" />
                  <path className="c2-f2" d="M -3 0 C -7 -3 -5 -8 -2 -11 C -2 -7 1 -8 0 -13 C 5 -9 5 -3 -3 0 Z" fill="#ff7a1a" opacity=".85" style={{ animationDelay: "-.4s" }} />
                  <path className="c2-f2" d="M 0 0 C -4.4 -2 -4.4 -8 0 -14 C 4.4 -8 4.4 -2 0 0 Z" fill="url(#c2Fm)" />
                  <path className="c2-f3" d="M 0 -1 C -2 -2 -1.8 -6 0 -8.4 C 1.8 -6 2 -2 0 -1 Z" fill="#fffbe0" />
                </g>
              </>)}
            </g>
            <g transform="translate(343 568)" dangerouslySetInnerHTML={{ __html: state.coins > 0 ? "<ellipse cx=\"0\" cy=\"16\" rx=\"26\" ry=\"5\" fill=\"#000\" opacity=\".5\"/><ellipse class=\"c2-gold\" cx=\"0\" cy=\"-4\" rx=\"22\" ry=\"10\" fill=\"#ffd45a\" filter=\"url(#c2Blur)\"/><path d=\"M -19 -2 L 19 -2 L 19 14 L -19 14 Z\" fill=\"url(#c2Chest)\"/><g transform=\"rotate(-14 -20 -3)\"><path d=\"M -20 -3 C -20 -18, 20 -18, 20 -3 Z\" fill=\"#b0743c\" stroke=\"url(#c2Metal)\" stroke-width=\"1.6\"/></g><g fill=\"#f8d65a\"><circle cx=\"-9\" cy=\"-4\" r=\"3\"/><circle cx=\"-2\" cy=\"-6\" r=\"3\"/><circle cx=\"6\" cy=\"-4\" r=\"3\"/><circle cx=\"12\" cy=\"-3\" r=\"2.4\"/><circle cx=\"2\" cy=\"-2.6\" r=\"2.6\"/></g><rect x=\"-19\" y=\"-2\" width=\"38\" height=\"3\" fill=\"url(#c2Metal)\"/><rect x=\"-13\" y=\"-2\" width=\"3.4\" height=\"16\" fill=\"url(#c2Metal)\"/><rect x=\"9.6\" y=\"-2\" width=\"3.4\" height=\"16\" fill=\"url(#c2Metal)\"/><rect x=\"-3.6\" y=\"1\" width=\"7.2\" height=\"7.4\" rx=\"1.4\" fill=\"url(#c2Metal)\"/><circle cx=\"0\" cy=\"4\" r=\"1.3\" fill=\"#3d2413\"/><path d=\"M-19 14V-2M-20-4C-19-13-13-18-7-19\" stroke=\"#ffae5a\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.95\"/>" : "<ellipse cx=\"0\" cy=\"16\" rx=\"26\" ry=\"5\" fill=\"#000\" opacity=\".5\"/><path d=\"M -19 -2 L 19 -2 L 19 14 L -19 14 Z\" fill=\"url(#c2Chest)\"/><g transform=\"rotate(-14 -20 -3)\"><path d=\"M -20 -3 C -20 -18, 20 -18, 20 -3 Z\" fill=\"#b0743c\" stroke=\"url(#c2Metal)\" stroke-width=\"1.6\"/></g><rect x=\"-19\" y=\"-2\" width=\"38\" height=\"3\" fill=\"url(#c2Metal)\"/><rect x=\"-13\" y=\"-2\" width=\"3.4\" height=\"16\" fill=\"url(#c2Metal)\"/><rect x=\"9.6\" y=\"-2\" width=\"3.4\" height=\"16\" fill=\"url(#c2Metal)\"/><rect x=\"-3.6\" y=\"1\" width=\"7.2\" height=\"7.4\" rx=\"1.4\" fill=\"url(#c2Metal)\"/><circle cx=\"0\" cy=\"4\" r=\"1.3\" fill=\"#3d2413\"/><path d=\"M-19 14V-2M-20-4C-19-13-13-18-7-19\" stroke=\"#ffae5a\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.95\"/>" }} />
            <g transform="translate(305 484)" dangerouslySetInnerHTML={{ __html: arvoreDesenho(est) }} />
            <g style={{ transform: `translate(${hero[0]}px, ${hero[1] - 30}px)`, transition: "transform 1.6s ease-in-out" }} dangerouslySetInnerHTML={{ __html: hunterMarkup({ aura }) }} />
          </svg>
          <V3Vida opt={{ w: 390, h: 844, cume: [300, 144], chao: 500, fogo: lit ? [219, 592] : null }} key={lit ? "a" : "b"} />
          <button className="a" aria-label="Espiar outra hora do dia" onClick={() => { const h = window.__hora != null ? window.__hora : now.getHours(); v3Espia(h < 5 || h >= 19 ? 6 : h < 8 ? 12 : h < 17 ? 18 : 22); }} style={{ left: 52, top: 194, width: 84, height: 150 }} />
          <button className="a" aria-label={`Árvore no estágio ${est} de 60`} onClick={() => { setVer(null); setFolha({ k: "arvore" }); }} style={{ left: 262, top: 372, width: 86, height: 108 }} />
          <div className="leg s" style={{ left: 305, top: 528 - alt - 24, color: "#bff5e8" }}>Árvore {est} de 60</div>
          {week.map((w, i) => (
            <button key={w.key} className={`a tag${w.key === today ? " h" : ""}`} onClick={() => setFolha({ k: "tocha", w, i })} aria-label={`${V3_DIAS[i]}: ${w.xp} XP`} style={{ left: V3_TAG[i][0], top: V3_TAG[i][1], width: 38, height: 92 }}>
              <em style={{ left: V3_TAG[i][2] }}>{V3_DIAS[i].slice(0, 3)}</em>{w.key === today && !(w.xp > 0) && <i className="espera" style={{ left: V3_TAG[i][2] - 9 }} />}
            </button>
          ))}
          <button className="a" onClick={() => nav.go("profile")} aria-label="Você. Abrir o Perfil" style={{ left: hero[0] - 22, top: hero[1] - 16, width: 44, height: 64 }} />
          <button className="a" onClick={() => onDock("nofap")} aria-label={`NoFap, dia ${nfDays}`} style={{ left: 176, top: 534, width: 86, height: 100 }} />
          <button className="a" onClick={() => setFolha({ k: "bau" })} aria-label={`${state.coins} moedas`} style={{ left: 308, top: 586, width: 74, height: 64 }} />
          <div className="leg s" style={{ left: 219, top: 622 }}>{lit ? `NoFap, dia ${nfDays}` : nf.active && nf.start > today ? `NoFap em ${fmtDM(nf.start)}` : "Fogueira apagada"}</div>
          <div className="leg s" style={{ left: 343, top: 630, color: "#ffd45a" }}>{state.coins} moedas</div>
          <button className="a" onClick={() => nav.go("profile")} style={{ left: 18, top: 652, width: 210 }}>
            <span className="gt corta" style={{ display: "block", fontSize: 24, lineHeight: "26px" }}>{state.heroName || "Herói sem nome"}</span>
            <span className="corta" style={{ display: "block", fontSize: 14, lineHeight: "17px", color: "#c6bdd8" }}>Nível {lvl}, Rank {rank}, {title}</span>
            <span role="img" aria-label={`${into} de ${need} XP`} style={{ display: "block", height: 5, marginTop: 5, background: "#fff2", borderRadius: 3 }}><span style={{ display: "block", height: 5, borderRadius: 3, width: `${Math.min(100, (into / need) * 100)}%`, background: "linear-gradient(90deg,#e2470f,#ffb02e)", transition: "width .8s" }} /></span>
          </button>
          <div className="a" style={{ right: 8, top: 654, display: "flex" }}>
            {[["Revisão", "rev", "<svg viewBox=\"0 0 22 22\" width=\"24\" height=\"24\" aria-hidden=\"true\"><path d=\"M5 4H17V18H5Z\" fill=\"#e2c68e\"/><path d=\"M8 8h6M8 11h6M8 14h4\" stroke=\"#6b4522\" stroke-width=\"1.300\"/><rect x=\"3\" y=\"1.500\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#8a5632\"/><rect x=\"3\" y=\"16.500\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#8a5632\"/></svg>"], ["Registro", "log", "<svg viewBox=\"0 0 22 22\" width=\"24\" height=\"24\" aria-hidden=\"true\"><path d=\"M4 3H18V20H4Z\" fill=\"#8a5632\"/><path d=\"M6 6H16V18H6Z\" fill=\"#e2c68e\"/><path d=\"M8 9.500h6M8 12h6M8 14.500h3\" stroke=\"#6b4522\" stroke-width=\"1.300\"/><rect x=\"8\" y=\"1.500\" width=\"6\" height=\"4\" rx=\"1\" fill=\"#d9b45a\"/></svg>"]].map(([n, id, ic]) => (
              <button key={id} onClick={() => onDock(id)} style={{ width: 54, height: 52, fontSize: 12, fontWeight: 600, lineHeight: "14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, paddingTop: 4, color: id === "rev" && onReview ? "#ffc155" : undefined }}><span dangerouslySetInnerHTML={{ __html: ic }} />{n}{id === "rev" && onReview ? " !" : ""}</button>
            ))}
          </div>
          <div className="a ordem">
            <span dangerouslySetInnerHTML={{ __html: "<svg class=\"a\" viewBox=\"0 0 370 68\" width=\"370\" height=\"68\" aria-hidden=\"true\"><path d=\"M12 8H358V60H12Z\" fill=\"#dcc28f\"/><path d=\"M12 49H358V60H12Z\" fill=\"#c4a56d\"/><path d=\"M12 8H358V11H12Z\" fill=\"#fff\" opacity=\".28\"/><path d=\"M15 8h11v52H15zM344 8h11v52h-11z\" fill=\"#9a7745\" opacity=\".55\"/><g><rect x=\"4\" y=\"1\" width=\"13\" height=\"66\" rx=\"5\" fill=\"#5b3420\"/><rect x=\"4\" y=\"1\" width=\"5\" height=\"66\" rx=\"2.500\" fill=\"#8a5632\"/><rect x=\"2\" y=\"0\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#3f2314\"/><rect x=\"2\" y=\"61\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#3f2314\"/></g><g><rect x=\"353\" y=\"1\" width=\"13\" height=\"66\" rx=\"5\" fill=\"#5b3420\"/><rect x=\"353\" y=\"1\" width=\"5\" height=\"66\" rx=\"2.500\" fill=\"#8a5632\"/><rect x=\"351\" y=\"0\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#3f2314\"/><rect x=\"351\" y=\"61\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#3f2314\"/></g></svg>" }} />
            <button className="papel" onClick={() => ir(passo.ir)}><b>{passo.a}</b><span className="corta">{passo.s}</span></button>
            <button className="cc" onClick={carimba} aria-label={passo.k ? `Concluir: ${passo.a}` : passo.a}>
              <svg viewBox="0 0 62 62" width="58" height="58" aria-hidden="true">
                <path d="M31 2C38 1 43 6 49 9 56 12 60 18 60 26 60 32 63 38 59 45 56 51 50 53 45 58 39 62 32 60 26 60 19 60 13 57 8 51 4 46 3 40 3 33 2 26 3 19 8 13 14 7 22 4 31 2Z" fill="#000" opacity=".28" transform="translate(1 3)" />
                <path d="M31 2C38 1 43 6 49 9 56 12 60 18 60 26 60 32 63 38 59 45 56 51 50 53 45 58 39 62 32 60 26 60 19 60 13 57 8 51 4 46 3 40 3 33 2 26 3 19 8 13 14 7 22 4 31 2Z" style={{ fill: "color-mix(in srgb, var(--tema) 52%, #0a1200)" }} />
                <path d="M9.5 19C13 11 21 7.5 30 6 36 5 41 9.5 46.5 12" stroke="#fff" strokeOpacity=".3" strokeWidth="2" fill="none" strokeLinecap="round" /><circle cx="31" cy="31" r="21" fill="#000" opacity=".22" />
                <path d={passo.k || passo.ok ? "M20 32L28 40L44 23" : "M22 47V17M22 18H42L36 25L42 32H22"} style={{ stroke: "color-mix(in srgb, var(--tema) 60%, #fff)" }} strokeWidth="4.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </V3Tela>
      {folha && folha.k === "cume" && (
        <V3Folha titulo={`${daysLeft} dias até o cume`} onClose={() => setFolha(null)}><p>Cada dia com XP acende uma tocha e leva o encapuzado um passo adiante na trilha.</p>
          <dl><div><dt>Começo</dt><dd>{start.split("-").reverse().join("/")}</dd></div><div><dt>Fim da rota</dt><dd>{state.deadline.split("-").reverse().join("/")}</dd></div><div><dt>Rota cumprida</dt><dd>{st.pct}%</dd></div></dl>
          <div><button onClick={() => { setFolha(null); nav.go("goals"); }}>Ver a montanha</button></div></V3Folha>
      )}
      {folha && folha.k === "tocha" && (
        <V3Folha titulo={`${V3_DIAS[folha.i]}, ${v3Data(folha.w.key)}`} onClose={() => setFolha(null)}>
          <p>{folha.w.xp ? `${folha.w.xp} XP neste dia.` : folha.w.key === today ? "A tocha de hoje espera: qualquer XP acende." : folha.w.key < today ? "Nenhum XP: a tocha ficou apagada." : "Este dia ainda não chegou."}</p>
          {folha.w.items.length > 0 && <dl>{folha.w.items.slice(0, 8).map((x, j) => <div key={j}><dt>{x.text}</dt><dd>+{x.xp}</dd></div>)}</dl>}
        </V3Folha>
      )}
      {folha && folha.k === "bau" && (
        <V3Folha titulo={`${state.coins} moedas`} onClose={() => setFolha(null)}><p>Moedas vêm de metas, diário e bônus. Gaste na Loja.</p><div><button onClick={() => { setFolha(null); nav.go("shop"); }}>Abrir a Loja</button></div></V3Folha>
      )}
      {folha && folha.k === "arvore" && (
        <V3Folha titulo="Árvore do Renascimento" onClose={() => setFolha(null)}>
          <img alt={`A árvore no estágio ${vv} de 60`} src={arvorePintura(vv)} style={{ display: "block", width: "100%", height: 230, objectFit: "cover", objectPosition: "50% 60%", margin: "4px 0 8px" }} />
          <p style={{ fontWeight: 700 }}>{vv === est ? "Você está aqui" : vv < est ? "Já passou" : "Ainda por vir"}: estágio {vv}, {arvoreNome(vv).toLowerCase()}</p>
          <input type="range" min="1" max="60" value={vv} onChange={(e) => setVer(+e.target.value)} aria-label="Ver outro estágio da árvore" style={{ width: "100%", height: 44, accentColor: "#8a4f2a" }} />
          <p style={{ fontSize: 15, lineHeight: "20px" }}>{(state.finals || []).length ? `Rota em ${st.pct}%. A árvore cresce a cada marco cumprido dos objetivos finais.` : "Ela cresce a cada marco dos objetivos finais. Crie o primeiro para ela começar."}</p>
          <div><button onClick={() => { setFolha(null); nav.go("profile"); }}>Ver antes e hoje, com vento</button></div>
        </V3Folha>
      )}
    </>
  );
}
/* ==================== OBJETIVOS: a montanha pintada, em semanas ==================== */
const V3_OT = "M286 588C330 560 335 520 306 476C280 440 300 400 268 356C246 326 226 322 214 284C208 262 203 246 201 226";
const V3_SELO = ["#8c2a2a", "#85560f", "#1a5450", "#4a2f6b", "#2d4a7a"];
const V3_ROM = ["I", "II", "III", "IV", "V"];
const V3_ESTR = (n) => ({ backgroundColor: V3_SELO[n % 5] });
const v3Fogueira = (x,y,s=1,acesa=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${acesa?'<circle cy="-14" r="95" fill="url(#o3luz)"/>':''}<ellipse cy="6" rx="30" ry="6" fill="#000" opacity=".5"/><g stroke-linecap="round" stroke-width="8"><path d="M-22 4L16 -8" stroke="#2a160b"/><path d="M22 4L-16 -8" stroke="#46260f"/><path d="M-20 1L-2 -5M20 1L4 -4" stroke="#8a4c1d" stroke-width="2"/></g>${acesa?`<g class="chama"><path d="${V3_FL}" fill="url(#o3fogo)" transform="translate(0 -4)"/><path d="${V3_FL}" fill="#fff2bf" transform="translate(-1 -4) scale(.5)"/></g>`:''}<g fill="#1c1a22"><ellipse cx="-24" cy="7" rx="8" ry="5"/><ellipse cx="-9" cy="10" rx="8" ry="5"/><ellipse cx="8" cy="10" rx="8" ry="5"/><ellipse cx="24" cy="7" rx="8" ry="5"/></g></g>`;
const v3Vulto = (x,y,s=1,tocha=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="24" ry="5" fill="#000" opacity=".55"/>
<path d="M-20 0C-23 -26 -18 -48 -11 -58C-11 -70 -6 -78 2 -80C10 -77 13 -69 12 -59C18 -48 21 -26 19 0C13 3 9 -2 4 1C-2 3 -6 -2 -11 1C-15 3 -17 1 -20 0Z" fill="url(#o3capa)"/>
<path d="M2 -80C10 -77 13 -69 12 -59C18 -48 21 -26 19 0" fill="none" stroke="#b8713c" stroke-width="1.3" opacity=".6"/>
<path d="M0 -73C6 -72 9 -67 8 -60C5 -56 0 -56 -3 -60C-5 -66 -4 -71 0 -73Z" fill="#020104"/><path d="M4 -52C7 -36 5 -18 8 -2M-6 -50C-10 -34 -8 -18 -11 -2" stroke="#000" stroke-width="1.5" fill="none" opacity=".6"/>
${tocha?`<path d="M23 -14L27 -66" stroke="#5b3417" stroke-width="3.4" stroke-linecap="round"/><path d="M12 -46Q22 -42 25 -38" stroke="#15101c" stroke-width="8" stroke-linecap="round"/><circle cx="27" cy="-76" r="42" fill="url(#o3luz)"/><g transform="translate(27 -65) scale(.42)"><path class="chama" d="${V3_FL}" fill="url(#o3fogo)"/></g>`:''}</g>`;
const v3Tenda = (x,y,s=1,luz=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${luz?'<circle cy="-20" r="70" fill="url(#o3luz)" opacity=".7"/>':''}<ellipse cy="2" rx="46" ry="6" fill="#000" opacity=".5"/><path d="M-44 0L-3 -58L2 -58L44 0Z" fill="url(#o3tenda)"/><path d="M0 -58L44 0L20 0Z" fill="#170c08"/><path d="M-1 -50L-15 0L15 0Z" fill="${luz?'#ffb452':'#120b0c'}"/><path d="M-1 -50L-15 0L-5 0Z" fill="#5a3219"/><path d="M-44 0L-3 -58" stroke="#c98548" stroke-width="1.3"/><path d="M-5 -64L2 -54M4 -64L-3 -54" stroke="#3a2212" stroke-width="2.5"/></g>`;
const v3Bandeira = (x, y, cor, h, n) => `<path d="M${x} ${y + 3}V${y - h}" stroke="#2a160b" stroke-width="2.6" stroke-linecap="round"/><g class="panin" style="animation-delay:${-n * 0.6}s;transform-origin:${x}px ${y - h}px"><path d="M${x} ${y - h}Q${x + 9} ${y - h + 4} ${x + 20} ${y - h + 1}L${x + 15} ${y - h + 8}L${x + 20} ${y - h + 14}Q${x + 9} ${y - h + 17} ${x} ${y - h + 14}Z" fill="${cor}"/></g>`;
function V3Papel() {
  return (<svg className="papelao" viewBox="0 0 378 184" aria-hidden="true"><g filter="url(#o3rasgo)"><rect x="5" y="5" width="368" height="174" fill="#8a6536" /><rect x="6.5" y="6.5" width="365" height="171" fill="url(#o3pap)" /></g><rect x="9" y="9" width="360" height="166" fill="#000" filter="url(#o3mancha)" /></svg>);
}
function V3Placa({ top, n, t, w = 250, feito, onClick }) {
  const d = `M2 2L${w - 18} 1L${w - 1} 19L${w - 19} 37L1 36L3 25L0 14Z`;
  return (
    <button className="placa" style={{ top, width: w }} onClick={onClick} aria-label={t}>
      <svg width={w} height="38" aria-hidden="true"><path d={d} fill="url(#o3mad)" stroke="#22130a" /><path d={d} filter="url(#o3fibra)" /><path d={`M3 2.6L${w - 18} 1.8`} stroke="#c08a55" opacity=".8" /><circle cx={w - 26} cy="6" r="1.7" fill="#120a06" /><circle cx={w - 26} cy="32" r="1.7" fill="#120a06" /></svg>
      <V3Selo n={n} /><span className="corta" style={feito ? { textDecoration: "line-through", opacity: 0.75 } : null}>{t}</span>
    </button>
  );
}
function V3Selo({ n }) { return n < 0 ? null : <span className="selo" style={V3_ESTR(n)}>{V3_ROM[n] || n + 1}</span>; }
function MontanhaCena({ state, stops, curW, thisMonth, monthNome, mGoals, dailyDone, dailyTotal, open, onOpen, onToggle, onList, toast }) {
  const cam = useRef(null), fundo = useRef(null);
  const [pts, setPts] = useState([]);
  const i0 = Math.max(0, stops.findIndex((c) => c.key === curW));
  const [selK, setSelK] = useState(null);
  const sel = stops.find((c) => c.key === selK) || stops[i0];
  const N = stops.length;
  React.useLayoutEffect(() => {
    const p = cam.current; if (!p) return;
    const L = p.getTotalLength();
    setPts(stops.map((_, i) => { const q = p.getPointAtLength(L * (N === 1 ? 0.035 : 0.035 + (i / (N - 1)) * 0.91)); return [q.x, q.y]; }));
  }, [N]);
  useV3Hora((h) => { if (fundo.current) fundo.current.style.filter = h < 5 || h >= 19 ? "brightness(.62) saturate(.8) hue-rotate(-14deg)" : h < 8 ? "brightness(1.12) saturate(1.1) hue-rotate(18deg)" : h < 17 ? "brightness(1.45) saturate(.85) hue-rotate(-40deg)" : "none"; });
  const fs = state.finals || [], idx = (g) => fs.findIndex((f) => f.id === g.goalId);
  const wl = [...(sel.goals || [])];
  const atual = sel.key === curW, vez = wl.find((g) => !g.done);
  /* cabem 3 linhas: com mais metas, a última linha leva à lista inteira */
  const linhas = wl.length > 3 ? [...wl.filter((g) => !g.done), ...wl.filter((g) => g.done)].slice(0, 2) : wl;
  const mes = mGoals(thisMonth);
  const band = [[203, 227, 38], [180, 243, 30], [224, 242, 30], [190, 235, 24], [214, 234, 24]];
  return (
    <V3Tela aba="goals" inteiro
      atras={<div className="a" style={{ inset: -20, background: "url(arte/montanha.webp) 50% 30%/cover", filter: "blur(14px) brightness(.35)" }} />}
      topo={<div className="a s" style={{ left: 14, top: 9 }}><h1 style={{ margin: 0, fontSize: 26, lineHeight: "30px", fontWeight: 700 }}>Objetivos finais</h1><div style={{ fontSize: 14, lineHeight: "17px", color: "#d6c8d4" }}>no cume, até {fmtDM(state.deadline)}</div></div>}>
      <span dangerouslySetInnerHTML={{ __html: V3_DEFS }} />
      <img ref={fundo} src="arte/montanha.webp" alt="" className="a" style={{ left: -218, top: 0, width: 608, height: 912, maxWidth: "none", transition: "filter 2.4s", clipPath: "inset(0 0 68px 218px)" }} />
      <div className="a" style={{ inset: 0, background: "linear-gradient(180deg,#0b0716d9 0,#0b071688 7%,#0b071600 14%,#0b071600 38%,#0b07164d 48%,#0b071600 66%,#0b071699 100%)" }} />
      <svg className="a" style={{ left: 0, top: 0, overflow: "visible" }} width="390" height="844" aria-hidden="true">
        <path d={V3_OT} fill="none" stroke="#000" strokeWidth="6" opacity=".35" /><path ref={cam} d={V3_OT} fill="none" stroke="#ffe2a6" strokeWidth="2.4" strokeDasharray="2 8" strokeLinecap="round" />
        <g dangerouslySetInnerHTML={{ __html: fs.slice(0, 5).map((f, i) => v3Bandeira(band[i][0], band[i][1], V3_SELO[i], band[i][2], i)).join("") + '<path d="M30 404V548" stroke="#1c0f08" stroke-width="9"/><path d="M27 404V548" stroke="#76492a" stroke-width="1.5"/>' + v3Tenda(327, 508, 1, 1) + v3Vulto(350, 594, 0.78) + v3Fogueira(293, 590, 0.7) }} />
        {pts.map(([x, y], i) => { const c = stops[i]; if (!c) return null; const on = c === sel; return (
          <g key={c.key}><circle cx={x} cy={y} r="10.5" fill={on ? "#ffb347" : c.past ? "#5b3a16" : "#1a0f14"} stroke="#ffcf7a" strokeWidth="1.6" /><text x={x} y={y + 4.6} textAnchor="middle" fontSize={c.kind === "m" ? 9.5 : 13} fontWeight="700" fill={on ? "#2a160b" : "#ffe9c2"}>{c.kind === "m" ? c.mes : c.n}</text></g>
        ); })}
      </svg>
      <V3Vida opt={{ w: 390, h: 844, cume: [203, 226], chao: 470, fogo: [293, 596] }} />
      {fs.slice(0, fs.length > 4 ? 3 : 4).map((f, i) => (
        <button key={f.id} className="fin" style={{ top: 72 + i * 34 }} onClick={() => onOpen(`f:${f.id}`)} aria-label={`Objetivo final: ${f.title}`}><V3Selo n={i} /><span className="corta" style={f.done ? { textDecoration: "line-through", opacity: 0.8 } : null}>{f.title}</span></button>
      ))}
      {fs.length > 4 && <button className="fin" style={{ top: 72 + 3 * 34 }} onClick={() => onOpen("cume")}>e mais {fs.length - 3}</button>}
      {fs.length < 3 && <button className="fin" style={{ top: 72 + fs.length * 34 }} onClick={() => onOpen("new:rota")}><span className="selo" style={{ background: "#fff2", color: "#fff3dc" }}>+</span>{fs.length ? "Outro objetivo final" : "Escolher o primeiro objetivo"}</button>}
      {pts.map(([x, y], i) => { const c = stops[i]; if (!c) return null; return <button key={`b${c.key}`} className="no" style={{ left: x - 20, top: y - 20 }} aria-pressed={c === sel} aria-label={c.kind === "m" ? `Metas de ${c.name}` : `Semana ${c.n}`} onClick={() => (c.kind === "m" ? onOpen(`m:${c.key}`) : setSelK(c.key))} />; })}
      {pts.map(([x, y], i) => { const c = stops[i]; return !c || c.kind === "m" || c.mk <= thisMonth || (i > 0 && stops[i - 1].mk === c.mk) ? null : <button key={`m${c.key}`} className="a" style={{ left: x + 18, top: y - 22, height: 44, padding: "0 8px", fontSize: 15, fontWeight: 600, textShadow: "0 1px 3px #000", zIndex: 3 }} onClick={() => onOpen(`m:${c.mk}`)} aria-label={`Metas de ${c.mes}`}>{c.mes}</button>; })}
      <button className="nivel" style={{ top: 370, left: 44, zIndex: 3 }} onClick={() => onOpen(`m:${thisMonth}`)}><b>Metas de {monthNome.toLowerCase()}</b><span>{mes.length ? `${mes.filter((g) => g.done).length} de ${mes.length} no acampamento` : "no acampamento, até 3"}</span></button>
      {(mes.length > 3 ? mes.slice(0, 2) : mes).map((g, i) => <V3Placa key={g.id} top={415 + i * 44} n={idx(g)} t={g.title} feito={g.done} onClick={() => onOpen(`g:monthlies:${g.id}`)} />)}
      {mes.length > 3 && <V3Placa top={503} n={-1} t={`e mais ${mes.length - 2}`} w={150} onClick={() => onOpen(`m:${thisMonth}`)} />}
      {mes.length < 3 && <V3Placa top={415 + mes.length * 44} n={-1} t={mes.length ? "+ outra meta do mês" : "+ escolher meta do mês"} w={mes.length ? 190 : 214} onClick={() => onOpen(`new:mes:${thisMonth}`)} />}
      <button className="nivel" style={{ top: 553, zIndex: 3 }} onClick={() => onOpen(atual ? "week" : `w:${sel.key}`)}><b>Semana {sel.n}{atual ? ", agora" : ""}</b><span>{fmtDM(sel.key)} a {fmtDM(sel.end)}</span></button>
      <button className="lk a s" style={{ left: 136, top: 552, zIndex: 3 }} onClick={() => onOpen("daily")}>Hoje {dailyDone}/{dailyTotal}</button>
      <button className="lk a s" style={{ left: 208, top: 552, zIndex: 3 }} onClick={onList}>Lista</button>
      <section className="perg"><V3Papel />
        {atual || wl.length ? (<>
          {linhas.map((g) => (
            <div key={g.id} className={`linha${g.done ? " ok" : atual && g === vez ? " agora" : ""}`}>
              {atual ? <button className="cx" aria-pressed={!!g.done} aria-label={`${g.done ? "Desmarcar" : "Concluir"}: ${g.title}`} onClick={() => onToggle("weeklies", g.id)}>{g.done && <svg width="24" height="24" aria-hidden="true"><path d="M4 13L10 19L20 5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}</button> : <span className="cx" />}
              <button className="t" onClick={() => onOpen(`g:${atual ? "weeklies" : "weekPlan"}:${g.id}`)}><i>{g.title}</i>{atual && g === vez && g.title.length < 34 && <small>toque no lacre quando cumprir</small>}</button><V3Selo n={idx(g)} />
            </div>
          ))}
          {wl.length > 3 && <button className="linha" onClick={() => onOpen("week")}><span style={{ width: 44, textAlign: "center", fontSize: 20 }}>…</span><span>Ver as {wl.length} metas da semana</span></button>}
          {atual && wl.length < 3 && <button className="linha" style={{ color: "#4a2f25" }} onClick={() => onOpen("new:semana")}><span style={{ width: 44, textAlign: "center", fontSize: 28, fontWeight: 500 }}>+</span><span>Escrever a {["primeira", "segunda", "terceira"][wl.length]} meta</span></button>}
        </>) : <p style={{ position: "absolute", margin: 0, left: 24, right: 24, top: 52, fontSize: 17, lineHeight: "23px", fontWeight: 600, textAlign: "center" }}>{sel.past ? "Esta parte da trilha já ficou para trás." : `As metas da semana ${sel.n} você escolhe no domingo, ${fmtDM(sel.key)}. No máximo 3.`}</p>}
      </section>
      {toast && <div role="status" className="a" style={{ left: 16, right: 16, bottom: 74, zIndex: 9, background: T.accent, color: T.onAccent, padding: "9px 10px", fontSize: 15, fontWeight: 700, textAlign: "center" }}>{toast}</div>}
    </V3Tela>
  );
}
/* ==================== PERFIL: antes e hoje na mesma árvore ==================== */
function v3Arvore(cv, alvo) {
  const im = {}, pega = (v) => { const s = treeArt(Math.max(0, Math.min(19, v - 1))); if (!im[s]) { const i = new Image(); i.src = s; im[s] = i; } return im[s]; };
  let gl = null; try { gl = cv.getContext("webgl", { alpha: false }); } catch (e) { gl = null; }
  if (!gl) return null;
  const U = {}, sh = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); return o; }, p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, "precision highp float;varying vec2 u;uniform sampler2D a0,a1,b0,b1;uniform float t,d,ma,mb;\nvoid main(){vec2 q=vec2(u.x,.192+u.y*.808);float h=smoothstep(.78,.25,q.y)*smoothstep(.62,.12,abs(q.x-.5));float r=.7+.3*sin(t*.37)+.25*sin(t*.9);q.x+=h*(sin(t*1.25+q.y*4.)*.0075*r+sin(q.x*46.+q.y*30.+t*4.6)*.0016);q.y+=h*sin(q.x*38.+t*3.9)*.0011;\nvec3 c;if(u.x<d){c=mix(texture2D(a0,q).rgb,texture2D(a1,q).rgb,ma);float g=dot(c,vec3(.3,.6,.1));c=mix(vec3(g),c,.5)*.8;}else c=mix(texture2D(b0,q).rgb,texture2D(b1,q).rgb,mb);gl_FragColor=vec4(c,1.);}"));
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const l = gl.getAttribLocation(p, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  ["a0", "a1", "b0", "b1"].forEach((k, i) => { gl.uniform1i(gl.getUniformLocation(p, k), i); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([x, y]) => gl.texParameteri(gl.TEXTURE_2D, x, y)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([12, 16, 30])); });
  ["t", "d", "ma", "mb"].forEach((k) => { U[k] = gl.getUniformLocation(p, k); });
  let quieto = false; try { quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* segue */ }
  const cor = [], par = (s) => { const k = Math.ceil(s / 3); return [k, k + 1, ((s - 1) % 3) / 3]; };
  let raf = 0, morto = false, ant = 0;
  const quadro = (ms) => {
    if (morto) return; raf = requestAnimationFrame(quadro);
    if (document.hidden || ms - ant < 30) return; ant = ms;
    const o = alvo.current, A = par(o.antes), B = par(o.hoje);
    [A[0], A[1], B[0], B[1]].forEach((k, i) => { const m = pega(k); if (m.complete && m.naturalWidth && cor[i] !== m) { cor[i] = m; gl.activeTexture(gl.TEXTURE0 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m); } });
    gl.uniform1f(U.t, quieto ? 0 : ms / 1000); gl.uniform1f(U.d, o.div); gl.uniform1f(U.ma, A[2]); gl.uniform1f(U.mb, B[2]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  raf = requestAnimationFrame(quadro);
  return () => { morto = true; cancelAnimationFrame(raf); const x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); };
}
function V3Estrela({ antes, hoje }) {
  const cx = 84, cy = 98, r = 52, top = Math.max(100, ...(antes || []), ...hoje);
  const P = (v, R) => v.map((x, i) => { const t = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return [cx + Math.cos(t) * R * x, cy + Math.sin(t) * R * x]; });
  const S = (v, R) => P(v, R).map((q) => q.map((n) => n.toFixed(1)).join(",")).join(" ");
  const n = (v) => v.map((x) => Math.max(0.03, x / top));
  return (
    <svg className="a" style={{ left: 12, top: 14, overflow: "visible" }} width="176" height="170" aria-hidden="true">
      {[1, 0.66, 0.33].map((k) => <polygon key={k} points={S([k, k, k, k, k], r)} fill="none" stroke="#6b4a2c" strokeOpacity={k === 1 ? 0.7 : 0.3} />)}
      {hoje.some((x) => x > 0) && <polygon points={S(n(hoje), r)} fill="#c07a22" fillOpacity=".5" stroke="#8a4d0c" strokeWidth="2.5" />}
      {antes && antes.some((x) => x > 0) && <polygon points={S(n(antes), r)} fill="#2b1a0e" fillOpacity=".28" stroke="#2b1a0e" strokeWidth="1.6" strokeDasharray="3 3" />}
      {P([1, 1, 1, 1, 1], r + 13).map(([x, y], i) => <text key={i} x={i === 1 ? x - 1 : i === 4 ? x + 1 : i === 2 ? x + 6 : i === 3 ? x - 6 : x} y={y + (i === 0 ? 2 : i === 2 || i === 3 ? 9 : -9)} textAnchor="middle" fontSize="14" fontWeight="600" fill="#2b1a0e">{CORE_ATTRS[i]}</text>)}
    </svg>
  );
}
function PerfilCena({ state, nfDays, onFolha, onAttr }) {
  const st = treeStageInfo(state), est = arvore60(st.pct);
  const foto = (state.treeSnaps || [])[0] || null;
  const e0 = foto ? arvore60(foto.pct || 0) : est;
  const today = dayKey(new Date()), start = state.routeStart || today;
  const [ver, setVer] = useState(null);
  const vv = ver == null ? est : ver;
  const [div, setDiv] = useState(foto ? 0.5 : 0);
  const alvo = useRef({}); alvo.current = { antes: e0, hoje: vv, div: foto ? div : 0 };
  const gl = useRef(null), caixa = useRef(null), [semGl, setSemGl] = useState(false);
  useEffect(() => { const f = v3Arvore(gl.current, alvo); if (!f) setSemGl(true); return f || undefined; }, []);
  const arrasta = (e) => { if (!e.buttons && e.pointerType === "mouse") return; const b = caixa.current.getBoundingClientRect(); setDiv(Math.max(0.08, Math.min(0.92, (e.clientX - b.left) / b.width))); };
  const hojeV = CORE_ATTRS.map((a) => state.attrs[a] || 0);
  const s = state.lastWeekSummary, ws = weekStartKey(new Date());
  const na = (d) => d >= ws && d <= today, jr = state.journal || {};
  const diario = Array.from({ length: 7 }, (_, i) => addDays(ws, i)).filter((d) => d <= today && pageOk(jr[d])).length;
  const xpS = (state.history || []).filter((x) => na(x.date)).reduce((t, x) => t + (x.xp || 0), 0);
  const L = [["Metas", s ? s.wins : null, state.weeklies.filter((g) => g.done).length], ["Diário", s ? s.diaryDays : null, diario], ["XP", s ? s.xp : null, xpS], ["NoFap seguido", null, nfDays]];
  const seca = foto ? dryFlags(state).map((d, i) => (d ? CORE_ATTRS[i] : null)).filter(Boolean) : [];
  const dom = addDays(weekStartKey(new Date(`${start > today ? start : today}T12:00:00`)), 7);
  return (
    <V3Tela aba="profile" inteiro atras={<div className="a" style={{ inset: -20, background: `url(${arvorePintura(vv)}) 50% 50%/cover`, filter: "blur(14px) brightness(.3)" }} />}
      topo={<h1 className="gt a" style={{ margin: 0, left: 18, top: 14, fontSize: 34, lineHeight: 1, textShadow: "0 2px 8px #000" }}>Perfil</h1>}>
      <div ref={caixa} className="a" style={{ left: 0, top: 0, width: 390, height: 560, overflow: "hidden", background: "#0c101e" }}>
        {semGl && <img src={arvorePintura(vv)} alt="" className="a" style={{ width: 390, height: 560, objectFit: "cover", objectPosition: "50% 100%" }} />}
        <canvas ref={gl} width="780" height="1120" className="a" aria-hidden="true" style={{ left: 0, top: 0, width: 390, height: 560, display: semGl ? "none" : "block" }} />
        <V3Vida h={560} opt={{ w: 390, h: 560, cume: [-300, -300], chao: 300, sempreNoite: 1 }} />
        <div className="a" style={{ inset: 0, background: "linear-gradient(#060a14b0,#0000 18%,#0000 68%,#060a14e8)" }} />
        {foto && (<>
          <div className="a" style={{ left: 390 * div - 2, top: 64, width: 4, height: 466, background: "linear-gradient(90deg,#2a1b10,#a87b45 45%,#2a1b10)", boxShadow: "0 0 12px #000" }} />
          <button className="a" aria-label="Arraste para comparar antes e hoje" onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) arrasta(e); }}
            onKeyDown={(e) => { if (e.key === "ArrowLeft") setDiv((d) => Math.max(0.08, d - 0.05)); if (e.key === "ArrowRight") setDiv((d) => Math.min(0.92, d + 0.05)); }}
            style={{ left: 390 * div - 24, top: 330, width: 48, height: 48, zIndex: 4, touchAction: "none", borderRadius: "50%", background: "radial-gradient(circle at 38% 30%,#7a7a80,#2c2b30 70%)", boxShadow: "0 0 0 2px #15131a,0 0 22px #ffb34788", textAlign: "center", fontSize: 21, fontWeight: 700, lineHeight: "46px" }}>‹ ›</button>
        </>)}
        <input type="range" className="a" min="1" max="60" value={vv} onChange={(e) => { const v = +e.target.value; setVer(v === est ? null : v); }} aria-label="Espiar outro estágio da árvore" style={{ left: 60, width: 270, top: 418, height: 44, zIndex: 4, accentColor: "#ffb347", margin: 0 }} />
        {foto && <div className="lb" style={{ left: 18 }}><b>{v3Data(addDays(foto.week, 6))}</b>Estágio {e0} de 60</div>}
        <button className="lb" style={foto ? { right: 18, textAlign: "right", zIndex: 4 } : { left: 18, right: 18, zIndex: 4 }} onClick={() => setVer(null)}><b style={{ color: "#ffb85c", fontSize: foto ? 27 : 34, lineHeight: foto ? "27px" : "34px" }}>{ver != null ? "Espiando" : foto ? "Hoje" : "Este é o seu antes"}</b>Estágio {vv} de 60{ver != null ? ", toque para voltar" : ""}</button>
      </div>
      <div className="a" style={{ left: 10, width: 370, top: 528, height: 250, background: "url(arte/pergaminho.webp) 0 0/100% 100%", color: "#26161a", filter: "drop-shadow(0 -4px 14px #000b)", zIndex: 3 }}>
        <button className="a" style={{ left: 8, top: 10, width: 188, height: 176 }} onClick={onAttr} aria-label={`Atributos: ${CORE_ATTRS.map((a) => `${a} ${state.attrs[a] || 0}`).join(", ")}`}><V3Estrela antes={foto ? foto.pts : null} hoje={hojeV} /></button>
        {foto ? (<>
          <div className="a" style={{ left: 206, right: 18, top: 16 }}>{L.map(([n, a, b]) => <div key={n} className="row"><span>{n}</span><s>{a == null ? "" : a}</s><u>{a == null ? "" : "→"}</u><b>{b}</b></div>)}</div>
          <div className="a" style={{ left: 206, right: 18, top: 156, fontSize: 14, lineHeight: "17px", fontWeight: 700 }}>{seca.length ? `${seca[0]} não cresceu.` : "Semana passada → esta"}</div>
        </>) : (
          <div className="a" style={{ left: 206, right: 20, top: 22, fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>Guardei esta árvore como ponto de partida.<div style={{ marginTop: 10, color: "#5c3f33" }}>Domingo, {fmtDM(dom)}, dá para comparar com a nova.</div><div style={{ marginTop: 10 }}>A primeira meta cumprida acende um lado da estrela.</div></div>
        )}
        <div className="a" style={{ left: 20, right: 20, bottom: 6, display: "flex", justifyContent: "space-between" }}>
          {[["tree", "Árvore"], ["evo", "Evolução"], ["stats", "Números"], ["levels", "Níveis"], ["cfg", "Ajustes"]].map(([id, n]) => <button key={id} className="lk" onClick={() => onFolha(id)}>{n}</button>)}
        </div>
      </div>
    </V3Tela>
  );
}
/* ==================== fim das telas v76 ==================== */
