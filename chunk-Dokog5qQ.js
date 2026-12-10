function m(n){let t={dateStyle:`medium`,timeStyle:`short`},e=new Date(n);try{let a=document.documentElement.lang||void 0;return new Intl.DateTimeFormat(a,t).format(e)}catch{return new Intl.DateTimeFormat(void 0,t).format(e)}}export{m as t};
//# debugId=8169dda7-5b1c-5cd7-b604-64650568c765
