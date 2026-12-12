import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root=path.resolve("studio");const port=Number(process.env.STUDIO_PORT||4310);const mime={".html":"text/html;charset=utf-8",".js":"text/javascript;charset=utf-8",".css":"text/css;charset=utf-8"};
const server=http.createServer((request,response)=>{const requested=decodeURIComponent((request.url||"/").split("?")[0]);const relative=requested==="/"?"index.html":requested.replace(/^\/+/,"");const target=path.resolve(root,relative);if(!target.startsWith(root+path.sep)){response.writeHead(400);response.end("Invalid path");return}fs.readFile(target,(error,data)=>{if(error){response.writeHead(404);response.end("Not found");return}response.writeHead(200,{"Content-Type":mime[path.extname(target)]||"application/octet-stream","Cache-Control":"no-store"});response.end(data)})});
server.listen(port,"127.0.0.1",()=>console.log(`Local Content Studio: http://127.0.0.1:${port}/`));
