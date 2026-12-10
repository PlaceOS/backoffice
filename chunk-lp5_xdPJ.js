function g(e,n,t,o=`debug`,r=!1,s=`BACKOFFICE`){if(window.debug||r){let c=[`color: #E91E63`,`color: #ffb300`,`color: default`];t?console[o](`%c[${s}]%c[${e}] %c${n}`,...c,t):console[o](`%c[${s}]%c[${e}] %c${n}`,...c)}}function a(e,n){let t=e[0];return n&&t in n?e.length>1?a(e.slice(1),n[t]||{}):n[t]:null}function w(e,n,t){let o=r=>Math.max(0,Math.min(r,e.length-1));n=o(n),t=o(t),n!==t&&e.splice(t,0,...e.splice(n,1))}function x(e,n=``){return e.filter((t,o,r)=>r.indexOf(n?r.find(s=>s[n]===t[n]):r.find(s=>s===t))===o)}var f={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function m(e){return`${e??``}`.replace(/[&<>"']/g,n=>f[n])}function b(e,n=0){return Math.floor(Math.random()*(e-n))+n}function T(e){let n=e%10;return e>10&&e<20?`${e}th`:n===1?`${e}st`:n===2?`${e}nd`:n===3?`${e}rd`:`${e}th`}function S(e,n=`,`){let[t,...o]=p(e,n);return t?o.map(r=>{let s={};return t.forEach((c,l)=>{let i=r[l]??``;try{s[c]=i!==``?JSON.parse(i):``}catch{let u=`${i}`.toLowerCase();s[c]=u===`true`?!0:u===`false`?!1:i}}),s}):[]}function p(e,n){let t=[],o=[],r=``,s=!1,c=()=>{o.push(r),(o.length>1||o[0].trim()!==``)&&t.push(o),o=[],r=``};for(let l=0;l<e.length;l++){let i=e[l];s?i!==`"`?r+=i:e[l+1]===`"`?(r+=`"`,l++):s=!1:i===`"`?s=!0:n&&e.startsWith(n,l)?(o.push(r),r=``,l+=n.length-1):i===`
`?c():i===`\r`&&e[l+1]===`
`?(c(),l++):r+=i}return c(),t}function y(e,n=[],t=`,`){if(!e.length)return``;let o=n.length?n:[...new Set(e.flatMap(c=>Object.keys(c)))];return[o.join(t),...e.map(c=>o.map(l=>{let i=c[l];i&&typeof i==`object`&&(i=JSON.stringify(i));let u=i==null?``:String(i);return u.includes(t)||u.includes(`"`)||u.includes(`
`)||u.includes(`\r`)?`"${u.replace(/"/g,`""`)}"`:u}).join(t))].join(`
`)}function M(e){return e?e instanceof MouseEvent?{x:e.clientX,y:e.clientY}:e.touches&&e.touches.length>0?{x:e.touches[0].clientX,y:e.touches[0].clientY}:{x:-1,y:-1}:{x:-1,y:-1}}function k(e,n){let t=document.createElement(`a`);t.setAttribute(`href`,`data:text/plain;charset=utf-8,`+encodeURIComponent(n)),t.setAttribute(`download`,e),t.style.display=`none`,document.body.appendChild(t),t.click(),document.body.removeChild(t)}var $=(e,n)=>`
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Desktop (please complete the following information):**
 - OS: [e.g. iOS]
 - Browser [e.g. chrome, safari]
 - Version [e.g. 22]

**Smartphone (please complete the following information):**
 - Device: [e.g. iPhone6]
 - OS: [e.g. iOS8.1]
 - Browser [e.g. stock browser, safari]
 - Version [e.g. 22]

**Additional context**

**Hash:** ${e}
**Built:** ${n}
`;function C(e,n){for(let t of Object.keys(e))n.includes(e[t])&&delete e[t];return e}function E(e,n=!1){let t=n?1e3:1024;if(e<t)return e+(n?` iB`:` B`);let o=Math.floor(Math.log(e)/Math.log(t)),r=(n?`kMGTPE`:`KMGTPE`).charAt(o-1)+(n?`iB`:`B`);return(e/Math.pow(t,o)).toFixed(2)+` `+r}function h(e){if(typeof e!=`string`)return e??{};try{return JSON.parse(e)}catch{return e}}function O(e){let n=typeof e==`string`?h(e):e;return n&&typeof n==`object`&&!Array.isArray(n)?n:{}}export{O as a,a as c,h as d,k as f,y as g,x as h,M as i,b as l,w as m,C as n,S as o,m as p,E as r,T as s,$ as t,g as u};
//# debugId=4acd0606-fff6-5261-9b0f-9f3ed0402662
