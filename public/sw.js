/* Our Family Phase 25 service worker. Public resources only; private browser data stays in its own stores. */
const VERSION="25.0.0";
const SHELL=`family-app-shell-v${VERSION}`;
const STATIC=`family-static-assets-v${VERSION}`;
const PAGES=`family-pages-v${VERSION}`;
const OFFLINE="/offline/";
const SHELL_URLS=["/","/offline/","/offline/library/","/manifest.webmanifest","/favicon.svg","/icons/icon-192.png","/icons/icon-512.png","/icons/icon-maskable-192.png","/icons/icon-maskable-512.png"];
const sameOrigin=(url)=>url.origin===self.location.origin;
const valid=(response)=>response && response.ok && response.type==="basic";
async function cachePut(cacheName,request,response){if(valid(response)){const cache=await caches.open(cacheName);await cache.put(request,response.clone());}return response;}
self.addEventListener("install",event=>event.waitUntil(caches.open(SHELL).then(async cache=>{await cache.addAll(SHELL_URLS);try{const manifest=await fetch("/precache-manifest.json",{cache:"no-store"});if(manifest.ok){const data=await manifest.json();await cache.addAll((data.resources||[]).filter(url=>typeof url==="string"));}}catch{} }).catch(()=>{})));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("family-")&&!key.endsWith(VERSION)&&![SHELL,STATIC,PAGES].includes(key)).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const request=event.request;if(request.method!=="GET")return;const url=new URL(request.url);if(!sameOrigin(url))return;if(url.pathname==="/app-version.json")return;if(request.mode==="navigate"){event.respondWith(fetch(request,{cache:"no-store"}).then(response=>cachePut(PAGES,request,response)).catch(()=>caches.match(request).then(cached=>cached||caches.match(OFFLINE))));return;}if(url.pathname.startsWith("/_next/static/")||/\.(?:css|js|woff2?|svg|png|ico)$/.test(url.pathname)){event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>cachePut(STATIC,request,response))));return;}if(url.pathname.startsWith("/api/"))return;event.respondWith(fetch(request).then(response=>cachePut(PAGES,request,response)).catch(()=>caches.match(request)));});
self.addEventListener("message",event=>{const data=event.data||{};if(data.type==="GET_STATUS")event.source?.postMessage({type:"STATUS",version:VERSION,active:true});if(data.type==="ACTIVATE_UPDATE")self.skipWaiting();});
