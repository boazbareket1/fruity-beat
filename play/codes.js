/* Fruity beat · קודי פתיחה (משותף למשחק ולדף המנהל) · © Bareket Studio
   הבדיקה נעשית בדפדפן בלבד (אתר סטטי) – מספיק למשחק משפחתי, לא נעילה מאובטחת. */
(function(){
  const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const SALT = 'FruityBeat·Bareket·2026·tut-shum-kruv';
  const TYPES = { B:'קונה ערכה', T:'מורה / סדנה', G:'מתנה', M:'קוד כללי' };
  /* ===== קוד כללי פשוט – כדי להחליף, משנים כאן (אפשר כמה, מופרדים בפסיק) ===== */
  const MASTER = ['88888888'];
  /* ============================================================================== */
  function h53(str, seed=7){
    let h1=0xdeadbeef^seed, h2=0x41c6ce57^seed;
    for(let i=0;i<str.length;i++){ const ch=str.charCodeAt(i); h1=Math.imul(h1^ch,2654435761); h2=Math.imul(h2^ch,1597334677); }
    h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
    h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
    return 4294967296*(2097151&h2)+(h1>>>0);
  }
  function sig(body){ let n=h53(SALT+body), s=''; for(let i=0;i<3;i++){ s+=ALPH[n%31]; n=Math.floor(n/31); } return s; }
  function clean(s){ return String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,''); }
  function fmt(c){ return c.slice(0,4)+'-'+c.slice(4); }
  function make(type){
    let r=''; const a=new Uint32Array(4); (window.crypto||{getRandomValues:x=>x.map(()=>Math.random()*1e9)}).getRandomValues(a);
    for(const v of a) r+=ALPH[v%31];
    const body=type+r; return fmt(body+sig(body));
  }
  function check(input){
    const c=clean(input);
    if(MASTER.map(clean).includes(c)) return { code:c, type:'M', typeLabel:TYPES.M };
    if(c.length!==8) return null;
    const body=c.slice(0,5), t=c[0];
    if(!TYPES[t] || sig(body)!==c.slice(5)) return null;
    return { code:fmt(c), type:t, typeLabel:TYPES[t] };
  }
  window.FBCodes = { make, check, TYPES };
})();
