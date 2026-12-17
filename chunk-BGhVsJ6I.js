function u(n,t){if(!t)return!0;let e=n.find(({id:r})=>r===t.id);return t.removed?!e:!!e&&(t.updated_at==null||e.updated_at===t.updated_at)}async function i(n,t){let e=await n();for(let r=1;r<8&&!t(e);r++)await new Promise(o=>setTimeout(o,500)),e=await n();return e}export{u as n,i as t};
//# debugId=7509e784-70de-5e75-b344-ee4adbde9f38
