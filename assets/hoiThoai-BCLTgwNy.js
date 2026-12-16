const a=/^((?:\[[^\]]+\]\([^)]+\)|[^\n「\[\]()（）：:\/／]){1,8})(?=「|[：:])/,p=n=>{const t=String(n).replace(/\[([^\]]+)\]\([^)]+\)/g,"$1");return/^[^、。「」\n：:\s　\/／]{1,6}$/.test(t)&&!/[はがをにでとのやへ]$/.test(t)},o=/」[ \t　\/／]*((?:\[[^\]]+\]\([^)]+\)|[^\n\s　「」\[\]()（）。\/／]){1,8})(?=「)/g,S=/([。？！?!」])[ \t　\/／]*((?:\[[^\]]+\]\([^)]+\)|[^\n\s　「」\[\]()（）。、：:？！?!\/／]){1,8})(?=[：:])/g,E=n=>{const t=a.exec(n);return!!t&&p(t[1])},R=n=>String(n||"").replace(/\\n/g,`
`).split(`
`).map(t=>E(t)?t.replace(o,(e,s)=>p(s)?`」
`+s:e).replace(S,(e,s,c)=>p(c)?s+`
`+c:e):t).join(`
`),r="[A-ZĐÀ-ỸＡ-Ｚ][^\\s:：,.]{0,11}",g=new RegExp(`^${r}[ \\t]*[:：][ \\t　]`),i=new RegExp(`([.?!…」”"）)])[ \\t　]+(?=${r}[ \\t]*[:：][ \\t　])`,"g"),_=n=>String(n||"").replace(/\\n/g,`
`).split(`
`).map(t=>g.test(t)?t.replace(i,`$1
`):t).join(`
`);export{a as S,_ as a,p as i,R as s};
