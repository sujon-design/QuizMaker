/* PWA — অ্যাডমিন "App Install" অংশ (আলাদা ফাইল; বাদ দিতে চাইলে এই ফাইল মুছুন) */
(function(){
 if(typeof IM==='undefined'||typeof inst==='undefined')return;
 const at=IM.findIndex(m=>m[2]==='#/support');IM.splice(at<0?IM.length:at,0,['📲','App Install','#/pwa']);
 let DP=null,TMR=null;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();DP=e;const b=document.getElementById('pwaDi');if(b)b.disabled=false});
 const base=()=>location.href.split('#')[0].replace(/[^\/]*$/,'');
 const fmt=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h+' ঘণ্টা '+m+' মিনিট'};
 window.PWA_R={pwa:function(){
  inst('App Install',`${ttl('App Install')}
  <div class="qc" style="background:var(--cd);border-radius:16px;padding:16px;margin-bottom:14px"><b>১) আপনার নিজের ফোনে ইন্সটল</b><p class="mu" style="margin:6px 0">অ্যাডমিন অ্যাপ হিসেবে এই ফোনে ইন্সটল করুন।</p><button class="bt" id="pwaDi" disabled onclick="pwaInstallAdmin()">📲 অ্যাপ ইন্সটল করুন</button><p class="mu" id="pwaHint" style="margin-top:8px"></p></div>
  <div class="qc" style="background:var(--cd);border-radius:16px;padding:16px"><b>২) শিক্ষার্থীদের জন্য ইন্সটল লিংক</b><p class="mu" style="margin:6px 0">লিংক প্রতি ১২ ঘণ্টায় বদলায়। ইন্সটল করতে শিক্ষার্থীকে আপনার দেওয়া কোড লাগবে।</p>
  <p><b>কোড</b> (৪–২০ ইংরেজি অক্ষর/সংখ্যা)</p><div class="fm"><input id="pwaCode" placeholder="কোড লিখুন" autocomplete="off"></div><button class="bt" onclick="pwaSave()">💾 কোড সেভ করুন</button>
  <p style="margin-top:14px"><b>বর্তমান লিংক</b></p><p id="pwaLnk" style="word-break:break-all;color:#1a0dab">লোড হচ্ছে…</p><p class="mu" id="pwaExp"></p>
  <button class="bt" onclick="pwaCopy()">📋 লিংক কপি করুন</button>
  <button class="bt" style="background:#dc2626;box-shadow:none;margin-top:14px" onclick="pwaRevoke()">⛔ সব শিক্ষার্থীর অ্যাক্সেস বাতিল</button></div>`);
  try{const l=document.querySelector('link[rel=manifest]')||Object.assign(document.createElement('link'),{rel:'manifest',href:'manifest-admin.json'});if(!l.parentNode)document.head.appendChild(l);if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
  if(DP)document.getElementById('pwaDi').disabled=false;
  else document.getElementById('pwaHint').textContent=(/iphone|ipad|ipod/i.test(navigator.userAgent)?'iPhone: Safari-র Share → Add to Home Screen।':'বাটন সক্রিয় না হলে ব্রাউজার মেনু (⋮) থেকে Install app চাপুন।');
  pwaLoad()}};
 window.pwaInstallAdmin=async function(){if(!DP)return;DP.prompt();await DP.userChoice;DP=null};
 let ST=null;
 window.pwaLoad=async function(){clearInterval(TMR);const r=await api('pwaState',{});if(!r||r.err||!document.getElementById('pwaLnk'))return;ST=r;
  document.getElementById('pwaCode').value=r.code||'';
  const tick=()=>{const e=document.getElementById('pwaExp');if(!e){clearInterval(TMR);return}const left=r.exp-Date.now();if(left<=0){clearInterval(TMR);pwaLoad();return}e.textContent='এই লিংকের মেয়াদ বাকি: '+fmt(left)+(r.code?'':' — আগে কোড সেভ করুন')};
  document.getElementById('pwaLnk').textContent=base()+'pwa-install.html?k='+r.key;tick();TMR=setInterval(tick,30000)};
 window.pwaSave=async function(){const c=bn2en(document.getElementById('pwaCode').value.trim());const r=await api('pwaSetCode',{code:c});if(r&&r.ok){toast('কোড সেভ হয়েছে ✔');pwaLoad()}else toast((r&&r.err)||'ত্রুটি')};
 window.pwaCopy=function(){if(!ST)return;cp(base()+'pwa-install.html?k='+ST.key)};
 window.pwaRevoke=async function(){if(!confirm('সব শিক্ষার্থীর ইন্সটল/অ্যাক্সেস বাতিল হবে। চালিয়ে যাবেন?'))return;const r=await api('pwaRevoke',{});if(r&&r.ok){toast('বাতিল হয়েছে ✔');pwaLoad()}else toast('ত্রুটি')};
})();
