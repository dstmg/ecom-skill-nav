
const LOGO = {"拼多多": "拼多", "淘宝": "淘宝", "京东": "京东", "抖音小店": "抖音", "小红书": "小红", "1688": "16", "快手": "快手", "闲鱼": "闲鱼", "Amazon": "AM", "Shopify": "SH", "TikTok Shop": "TS", "eBay": "EB", "Etsy": "ET", "Walmart": "WA", "Shopee": "SH", "Ozon": "OZ", "Mercado Libre": "ML", "Temu": "TE", "WooCommerce": "WO", "SHOPLINE": "SH", "Lazada": "LA", "AliExpress": "AL", "PrestaShop": "PR", "Magento": "MA", "Wildberries": "WI", "Wayfair": "WA", "SHEIN": "SH", "Google Shopping": "GS", "视频号": "视频"};
const PLATFORM_ICON_URLS = {"视频号":"assets/wechat-channels-mark.svg","拼多多":"https://www.yangkeduo.com/favicon.png","淘宝":"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f7/13/a5/f713a5cd-9316-f7f3-9802-fbad55762c04/AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/60x60bb.jpg","京东":"https://www.jd.com/favicon.ico","抖音小店":"https://fxg.jinritemai.com/favicon.ico","小红书":"https://www.xiaohongshu.com/favicon.ico","1688":"https://www.1688.com/favicon.ico","快手":"https://www.kuaishou.com/favicon.ico","闲鱼":"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ed/bb/5d/edbb5dcf-20ea-9daa-827e-dd2e8e96b795/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/100x100bb.jpg","Amazon":"https://www.amazon.com/favicon.ico","Shopify":"https://www.shopify.com/favicon.ico","TikTok Shop":"https://www.tiktok.com/favicon.ico","eBay":"https://www.ebay.com/favicon.ico","Etsy":"https://www.etsy.com/favicon.ico","Walmart":"https://www.walmart.com/favicon.ico","Shopee":"https://deo.shopeemobile.com/shopee/shopee-mobilemall-live-sg/assets/icon_favicon_1_96.47b45a82b9b054b7.png","Ozon":"https://static.rustore.ru/2026/6/30/b6/apk/514239/content/ICON/8a44b15d-a16e-41a4-b926-9088693015ca.png","Mercado Libre":"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a4/3b/19/a43b19a9-4905-a605-52ab-ac3a7010cf40/iOS_Navidad_2026-0-0-1x_U007emarketing-0-6-0-85-220.png/100x100bb.jpg","Temu":"https://www.temu.com/favicon.ico","WooCommerce":"https://woocommerce.com/wp-content/uploads/2024/12/cropped-logo-w-favicon.png","SHOPLINE":"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/27/f4/72/27f47219-640e-6c51-7396-afc1340a677a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.jpeg/100x100bb.jpg","Lazada":"https://lazada-com.oss-ap-southeast-1.aliyuncs.com/static/image/new-lazada-logo-small.png","AliExpress":"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b1/3a/75/b13a7585-aff6-006a-ce55-4a8ef83b3181/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/100x100bb.jpg","PrestaShop":"https://prestashop.com/favicon.ico","Magento":"https://avatars.githubusercontent.com/u/168457?v=4&s=80","Wildberries":"https://www.wildberries.ru/favicon.ico","Wayfair":"https://www.wayfair.com/favicon.ico","SHEIN":"https://www.shein.com/favicon.ico","Google Shopping":"https://www.gstatic.com/shopping/shoppingpage/casa/android/1x/home_60dp.png"};
const DATA = window.SKILL_CATALOG;
const originLabel = {reference:'开源参考库',reviewed:'已核对入口',own:'本站自有 Skill'};
const S = DATA.skills, CATS = DATA.categories, HINT = DATA.category_hints || {};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Platform assets stay on the publisher’s server. Keep the text legible on network failure.
document.addEventListener('load', e=>{
 const img=e.target;
 if(img instanceof HTMLImageElement && img.classList.contains('platform-external-icon'))img.dataset.ready='true';
},true);
const platformMark=name=>{
 const src=PLATFORM_ICON_URLS[name];
 return `<span class="platform-emblem" aria-hidden="true"><span class="platform-letter">${esc(LOGO[name])}</span>${src?`<img class="platform-external-icon" src="${esc(src)}" referrerpolicy="no-referrer" loading="lazy" decoding="async" alt="">`:''}</span>`;
};
const fmt = n => n.toLocaleString('en-US');
const state = {view:'all', plat:'', cat:'', q:'', limit:60, gen:false, onlyNew:false,origin:''};
const COLORS = ['#D9480F','#1B1A17','#2B6E4F','#3B5BDB','#9C36B5','#C2255C','#0B7285','#A07800','#5F3DC4','#087F5B','#E67700','#495057'];
const platCount = {}; S.forEach(s => s.p.forEach(p => platCount[p] = (platCount[p]||0)+1));
const PLATS = Object.keys(platCount).sort((a,b) => (a==='通用')-(b==='通用') || platCount[b]-platCount[a]);
const LOCAL = ['淘宝','拼多多','京东','抖音小店','小红书','1688','视频号','快手','闲鱼'].filter(p => PLATS.includes(p));
const GENERAL = ['独立站','通用'].filter(p => PLATS.includes(p));
const GLOBAL = PLATS.filter(p => !LOCAL.includes(p) && !GENERAL.includes(p));

const repos = new Set(S.map(s => s.r.toLowerCase()));
const newSkills = S.filter(s => s.batch === DATA.updated_at);
$('onlyNew').hidden=!newSkills.length;
$('newCount').textContent='+'+newSkills.length;
S.forEach(s => s._k = [s.t,s.n,s.s,s.d,s.r,s.c,s.note,s.p.includes('淘宝')?'天猫':null,s.p.join(' ')].join(' ').toLowerCase());

$('sSkills').textContent = fmt(S.length);
$('sPlats').textContent = PLATS.filter(p => p!=='通用').length;
$('sRepos').textContent = repos.size;
{ const show = [...LOCAL,...GLOBAL].filter(p => LOGO[p] && platCount[p]).slice(0,16);
  const rest = PLATS.filter(p => p!=='通用').length - show.length;
  $('heroLogos').innerHTML = show.map(p => `<button data-p="${esc(p)}" title="${esc(p)}" aria-label="${esc(p)}">${platformMark(p)}</button>`).join('') + (rest>0?`<button class="lmore" data-p="">+${rest} 个平台</button>`:'');
  $('heroLogos').onclick = e => { const b = e.target.closest('button'); if (!b) return; const el = [...document.querySelectorAll('#plats .plat')].find(x => x.dataset.p === b.dataset.p); if (el) { el.click(); el.scrollIntoView({block:'nearest'}); } }; }
$('vAll').textContent = fmt(S.length);
$('vFlow').textContent = CATS.length + ' 步';

const uiIcon = path => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
const siteIcon = uiIcon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z"/>');
const allIcon = uiIcon('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>');
function renderPlats(){
  const row = (name,label,n) => {
    const selected = state.plat === name;
    const icon = LOGO[name]
      ? `<b class="brand-mark" aria-hidden="true">${platformMark(name)}</b>`
      : (name === '独立站' || !name) ? `<b class="brand-mark neutral" aria-hidden="true">${name ? siteIcon : allIcon}</b>` : '<b class="brand-mark" aria-hidden="true"></b>';
    return `<button class="plat${selected?' on':''}" aria-pressed="${selected}" data-p="${esc(name)}">${icon}<span>${esc(label)}</span><i>${fmt(n)}</i></button>`;
  };
  const group = (label, items) => `<section class="platform-group" role="group" aria-label="${label}"><h2>${label}</h2>${items.map(p=>row(p,p==='通用'?'通用（不限平台）':p,platCount[p])).join('')}</section>`;
  $('plats').innerHTML = row('','全部平台',S.length) + group('国内平台',LOCAL) + group('海外 / 跨境平台',GLOBAL) + group('通用场景',GENERAL);
}

function inPlat(s){ return !state.plat || s.p.includes(state.plat) || (state.plat!=='通用' && state.view==='flow' && s.p.includes('通用')); }
const platOK = s => (!state.origin || state.origin===s.origin) && (!state.onlyNew || s.batch===DATA.updated_at) && (!state.plat || s.p.includes(state.plat) || (state.gen && s.p.includes('通用')));
function filtered(){
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  return S.filter(s => platOK(s) && (!state.cat || s.c===state.cat) && words.every(w => s._k.includes(w)));
}
function renderChips(){
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const base = S.filter(s => platOK(s) && words.every(w => s._k.includes(w)));
  const n = {}; base.forEach(s => n[s.c] = (n[s.c]||0)+1);
  $('chips').innerHTML = `<button class="chip${state.cat?'':' on'}" data-c="">全部<i>${fmt(base.length)}</i></button>` +
    CATS.map(c => `<button class="chip${state.cat===c?' on':''}" data-c="${esc(c)}">${esc(c)}<i>${n[c]||0}</i></button>`).join('');
}
const statusNote = {reference:'仅收录，尚未独立复核。',reviewed:'GitHub 入口已核对，未验证安装。',own:'电商腿毛哥自有项目。'};
const card = s => `<button class="card" data-id="${esc(s.id)}"><span class="cat">${esc(s.c)}${s.batch===DATA.updated_at?'<span class="batch-mark">本批新增</span>':''}</span><h3>${esc(s.t)}</h3><code>${esc(s.n)}</code><p>${esc(s.s || statusNote[s.origin])}</p><div class="tags">${s.p.slice(0,4).map(p=>`<span class="tag">${esc(p)}</span>`).join('')}${s.p.length>4?`<span class="tag">+${s.p.length-4}</span>`:''}</div><div class="src"><span>${esc(s.r)}</span><span>${s.st?'★ '+fmt(s.st)+' · ':''}${esc(s.l)}</span></div></button>`;
function renderGrid(){
  $('onlyNew').classList.toggle('on', state.onlyNew); $('onlyNew').setAttribute('aria-pressed',String(state.onlyNew));
  const list = filtered();
  $('count').innerHTML = `找到 <b>${fmt(list.length)}</b> 个 Skill` + (state.plat?` · 平台：${esc(state.plat)}${state.gen?'（含不限平台的）':''}`:'') + (state.cat?` · 工种：${esc(state.cat)}`:'');
  $('grid').innerHTML = list.length ? list.slice(0,state.limit).map(card).join('') : `<div class="empty" style="grid-column:1/-1">没搜到。换个说法试试，比如把“详情页”换成“商品图”。</div>`;
  $('more').hidden = list.length <= state.limit;
}
function renderFlow(){
  $('flowTitle').textContent = (state.plat && state.plat!=='通用' ? state.plat : '所有平台') + ' · 一家店从头到尾怎么用';
  $('flow').innerHTML = CATS.map((c,i) => {
    const list = S.filter(s => s.c===c && inPlat(s)).sort((a,b) => (b.p.includes(state.plat)-a.p.includes(state.plat)) || b.st-a.st);
    const show = list.slice(0,6);
    return `<div class="stage"><div class="no"><b>${i+1}</b></div><div class="body"><h4>${esc(c)}<i>${list.length} 个</i></h4><div class="hint">${esc(HINT[c]||'')}</div><div class="mini">${show.map(s=>`<button data-id="${esc(s.id)}"><b>${esc(s.t)}</b><span>${esc(s.s || statusNote[s.origin])}</span></button>`).join('')}${list.length>show.length?`<button class="all" data-jump="${esc(c)}">看全部 ${list.length} 个</button>`:''}${list.length?'':'<span class="hint">这个平台暂时没收到这一步的 Skill。</span>'}</div></div></div>`;
  }).join('');
}
function render(){
  document.querySelectorAll('.view').forEach(b => b.classList.toggle('on', b.dataset.view===state.view));
  $('viewAll').hidden = state.view!=='all'; $('viewFlow').hidden = state.view!=='flow';
  renderPlats();
  if(state.view==='all'){ renderChips(); renderGrid(); } else renderFlow();
}
const detailById = new Map(S.map(s => [s.id,s]));
// Verified summaries for two editorial examples. Other entries never inherit these fields.
const detailNotes = new Map([
  ['forest-ustc--ecommerce-visual-planning-skill--ecommerce-visual-planning',{
    prepare:'商品资料、已确认的卖点和可用素材；有现成视觉参考也可以一起给。',
    output:'主图分工、详情页逐屏策划、图内文案和生图提示词，另附风险自查清单。',
    limit:'交付的是设计执行稿，不是可以直接上架的成图。'
  }],
  ['banye0517--ecommerce-detail-page-skill--snack-ecommerce-detail-page',{
    prepare:'商品名称、核心卖点；有竞品链接或参考图可一并提供。',
    output:'竞品分析、每屏文案、画面描述，以及为什么这样安排。',
    limit:'用于详情页前期策划，不直接生成可上线页面。'
  }]
]);
const copyMark = uiIcon('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 6V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h1"/>');
const extMark = uiIcon('<path d="M10 14 20 4m-7 0h7v7"/><path d="M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5"/>');
const chevronMark = uiIcon('<path d="m9 6 6 6-6 6"/>');
let detailTrigger;
function githubLink(value){
  try { const url = new URL(value); return url.origin==='https://github.com' && url.protocol==='https:' && !url.username && !url.password ? url.href : ''; }
  catch (_) { return ''; }
}
function installationSource(s, doc, repo){
  if (!doc || !repo) return null;
  const [owner, project, blob, commit, ...pieces] = new URL(doc).pathname.split('/').slice(1).map(decodeURIComponent);
  const target = new URL(repo).pathname.replace(/\/$/,'');
  if (('/'+owner+'/'+project).toLowerCase() !== target.toLowerCase() || blob !== 'blob' ||
      !/^[a-f0-9]{40}$/i.test(commit) || pieces.length < 1 || !/^skill\.md$/i.test(pieces.at(-1)) ||
      pieces.some(p=>!p || p==='.' || p==='..' || /[\/\\\r\n\u0000]/.test(p))) return null;
  return {path:pieces.slice(0,-1).join('/') || '仓库根目录',commit};
}
function promptFor(s, doc, repo, source){
  return `请帮我在当前 AI 环境安装这个 Skill：${s.n}。
仓库地址：${repo}
Skill 在仓库里的位置：${source.path}
指定版本：${source.commit}
作者说明：${doc}

先核对来源并阅读该版本的 SKILL.md。若安装或校验需要启用钩子、联网服务或额外权限，先说明并征求同意。若当前环境支持独立安装，只将此 Skill 所需文件装到正确的 Skill 目录，并验证入口能被识别。不要覆盖已有文件，也不要自动运行仓库脚本、安装额外依赖、启动插件钩子、开启遥测或授权访问账号。需要额外权限或环境不支持时，请先说明。验证成功后告诉我安装位置和用途；未验证就不要说已安装。`;
}
function openDrawer(id, trigger){
  const s = detailById.get(id); if (!s) return;
  const note = detailNotes.get(id), doc = githubLink(s.u), repo = githubLink(s.ru);
  const source = installationSource(s,doc,repo);
  const installText = source ? promptFor(s,doc,repo,source) : '';
  const platform = p => {
    const label = p==='通用' ? '不限平台' : p;
    const logo = Object.hasOwn(LOGO,p) ? (PLATFORM_ICON_URLS[p] ? platformMark(p) : '') : p==='独立站' ? siteIcon : '';
    return `<span class="detail-platform">${logo}${esc(label)}</span>`;
  };
  $('dKind').textContent = 'Skill 详情';
  $('dCat').textContent = s.c;
  $('dBody').innerHTML = `<div class="detail-intro">
    <h2 id="dTitle" tabindex="-1">${esc(s.t)}</h2><code class="n">${esc(s.n)}</code><p class="s">${esc(s.s || statusNote[s.origin])}</p>
    <div class="detail-platforms" aria-label="适用平台">${s.p.map(platform).join('')}</div>
    </div>
    ${note ? `<dl class="detail-usage"><div><dt>准备什么</dt><dd>${esc(note.prepare)}</dd></div>
        <div><dt>能拿到什么</dt><dd>${esc(note.output)}</dd></div><div><dt>使用边界</dt><dd>${esc(note.limit)}</dd></div></dl>`
      : '<dl class="detail-usage"><div><dt>准备什么</dt><dd class="unknown">目录暂未整理所需资料和依赖，请以原作者说明为准。</dd></div></dl>'}
    ${s.note ? `<dl class="detail-usage"><div><dt>使用边界</dt><dd>${esc(s.note)}</dd></div></dl>` : ''}
    <section class="detail-how" aria-labelledby="dHow">
      <h3 class="detail-title" id="dHow">怎么安装</h3>
      <p>${source?'复制提示词，粘贴到支持安装 Skill 的 AI。AI 会根据你的环境处理，不用手动打开 GitHub。':'此条目的安装来源暂未确认，请查看原作者文档。'}</p>
      ${source ? `<details class="detail-disclose" id="installDetails"><summary>查看安装提示词${chevronMark}</summary><div class="detail-prompts"><pre class="prompt" id="pr">${esc(installText)}</pre></div></details>` : ''}
    </section>
    <section class="detail-source" aria-labelledby="dSource">
      <h3 class="detail-title" id="dSource">来源与许可</h3>
      <dl><dt>来源仓库</dt><dd>${repo ? `<a href="${esc(repo)}" target="_blank" rel="noopener noreferrer">${esc(s.r)}</a>` : esc(s.r || '未标注')}</dd>
      <dt>收录状态</dt><dd>${esc(originLabel[s.origin])} · ${esc(statusNote[s.origin])}</dd><dt>项目许可</dt><dd>${esc(s.l || '未标注')}（以来源仓库为准）</dd>
      <dt>目录位置</dt><dd><code>${esc(source?.path || s.dir || '仓库根目录')}</code></dd>
      ${doc ? `<dt>作者文档</dt><dd><a href="${esc(doc)}" target="_blank" rel="noopener noreferrer">查看 SKILL.md</a></dd>` : ''}</dl>
    </section>`;
  $('dActions').innerHTML = source ? `<button class="copy detail-install" type="button" id="cp">${copyMark}<span>复制安装提示词</span></button><p class="detail-copy-status" id="cpStatus" role="status">粘贴到支持安装 Skill 的 AI</p>` : '';
  $('dActions').hidden = !source;
  if (source) $('cp').onclick = async e => {
    const button = e.currentTarget, status = $('cpStatus'), value = installText;
    let copied = false;
    try { await navigator.clipboard.writeText(value); copied = true; }
    catch (_) {
      const area = document.createElement('textarea');
      area.value = value; area.style.cssText='position:fixed;left:-9999px;top:0';
      $('drawer').append(area); area.select();
      try { copied = document.execCommand('copy'); } catch (_) {} finally { area.remove(); button.focus(); }
    }
    if (!button.isConnected || !$('drawer').classList.contains('on')) return;
    if (copied) { button.querySelector('span').textContent = '已复制安装提示词'; button.classList.add('done'); status.textContent='现在可以粘贴到你的 AI。'; }
    else { $('installDetails').open=true; $('pr').scrollIntoView({block:'nearest'}); const range=document.createRange(); range.selectNodeContents($('pr')); const selection=window.getSelection(); selection.removeAllRanges(); selection.addRange(range); status.textContent='未能访问剪贴板，请手动复制已选中的文字。'; }
  };
  setItem('catalog',id); addShare($('dBody')); revealDetail(trigger);
}
function revealDetail(trigger){
  detailTrigger = trigger || document.activeElement;
  $('drawer').inert = false;
  $('drawer').classList.add('on'); $('drawer').setAttribute('aria-hidden','false');
  $('mask').classList.add('on');
  document.body.classList.add('has-skill-detail');
  $('dBody').scrollTop = 0;
  $('dTitle').focus({preventScroll:true});
  document.querySelector('.app').inert = true;
}
function closeDrawer(updateURL=true){
  if (!$('drawer').classList.contains('on')) return;
  document.querySelector('.app').inert = false;
  if (detailTrigger?.isConnected) detailTrigger.focus({preventScroll:true});
  $('drawer').inert = true; $('drawer').classList.remove('on'); $('drawer').setAttribute('aria-hidden','true');
  $('mask').classList.remove('on'); document.body.classList.remove('has-skill-detail');
  drawerRoute=''; if(updateURL)clearItem();
}
function detailShortcut(e){
  if (!$('drawer').classList.contains('on')) return false;
  if (e.key==='Escape') { e.preventDefault(); closeDrawer(); return true; }
  if (e.key==='Tab'){
    const dialog = $('drawer');
    const all = Array.from(dialog.querySelectorAll('button,summary,a[href]')).filter(el => el.getClientRects().length);
    const first = all[0], last = all.at(-1), current = document.activeElement;
    if (e.shiftKey && (current===first || current===$('dTitle'))) {e.preventDefault(); last?.focus();}
    else if (!e.shiftKey && current===last) {e.preventDefault(); first?.focus();}
  }
  return true;
}

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if(!t) return;
  if(t.dataset.view){ state.view=t.dataset.view; state.gen=false; render(); $('main').scrollTop=0; }
  else if('p' in t.dataset){ state.plat=t.dataset.p; state.gen=false; state.limit=60; render(); }
  else if('c' in t.dataset){ state.cat=t.dataset.c; state.limit=60; renderChips(); renderGrid(); }
  else if(t.dataset.jump){ state.view='all'; state.gen=true; state.onlyNew=false; state.origin=''; $('catalogOrigin').value=''; state.cat=t.dataset.jump; state.q=''; $('q').value=''; state.limit=60; render(); $('main').scrollTop=0; }
  else if(t.dataset.id){ openDrawer(t.dataset.id,t); }
  else if(t.id==='onlyNew'){ state.onlyNew=!state.onlyNew; state.origin=''; $('catalogOrigin').value=''; state.cat=''; state.limit=60; renderChips(); renderGrid(); }
  else if(t.id==='more'){ state.limit+=60; renderGrid(); }
  else if(t.id==='dx'){ closeDrawer(); }
});
$('mask').onclick = () => closeDrawer();
$('catalogOrigin').addEventListener('change', e => { state.origin=e.target.value; state.onlyNew=false; state.cat=''; state.limit=60; renderChips(); renderGrid(); });
$('q').addEventListener('input', e => { state.q=e.target.value; state.limit=60; renderChips(); renderGrid(); });
document.addEventListener('keydown', e => {
  if(detailShortcut(e)) return;
  if(e.key==='/' && !$('catalogContent').hidden && document.activeElement!==$('q')){ e.preventDefault(); state.view='all'; render(); $('q').focus(); }
});
$('foot').innerHTML = `电商腿毛哥维护 · 共 ${fmt(S.length)} 个 Skill，来自 ${repos.size} 个 GitHub 公开仓库。<br>开源参考库 ${fmt(S.filter(s=>s.origin==='reference').length)} 条（仅收录）；本批独立核对 ${fmt(newSkills.length)} 条（含自有 Skill）。项目由各自作者维护，入口核对不等于实测。<br><a href="./NOTICE.md">来源与开源许可</a>`;
render();
const sections = ['catalog','projects','agent','about','reviews','community'];
let catalogScroll=0, activeSection='';
const routeParts = () => {
  const [page, query=''] = location.hash.slice(1).split('?');
  return {section:page==='showcase'?'reviews':sections.includes(page)?page:'catalog', id:new URLSearchParams(query).get('item')};
};
const selectedSection = () => routeParts().section;
let fromList=false, drawerRoute='';
function itemURL(page,id){return '#'+page+'?item='+encodeURIComponent(id);}
function setItem(page,id){
  const hash=itemURL(page,id);
  if(location.hash!==hash){history.pushState(null,'',hash);fromList=true;}
  drawerRoute=hash;
}
function clearItem(){
  if(!routeParts().id)return;
  if(fromList){fromList=false;history.back();}
  else history.replaceState(null,'','#'+selectedSection());
}
function addShare(container){
  const block=document.createElement('div');
  block.innerHTML='<button type="button" class="detail-share">复制分享链接</button><p class="detail-share-feedback" role="status"></p>';
  container.append(block);
  block.querySelector('button').onclick=async()=>{
    const status=block.querySelector('p'), url=location.href;
    if(location.protocol==='file:'){status.textContent='本地预览地址不能发给别人；用网页版打开后再分享。';return;}
    try{await navigator.clipboard.writeText(url);status.textContent='已复制分享链接。';}
    catch(_){const input=document.createElement('input');input.value=url;input.readOnly=true;input.setAttribute('aria-label','手动复制分享链接');status.replaceChildren(input);input.select();}
  };
}
function renderSection(){
  const to=selectedSection(), main=$('main');
  if (to===activeSection) return;
  if (activeSection==='catalog') catalogScroll=main.scrollTop;
  document.querySelector('.app').dataset.section=to;
  $('catalogSide').hidden=to!=='catalog';
  closeDrawer(false);
  for(const modal of [ $('own-project-dialog'),$('own-dashboard-dialog') ]) if(modal?.open) modal.close();
  $('catalogContent').hidden = to!=='catalog';
  for (const page of document.querySelectorAll('[data-site-page]')) page.hidden = page.dataset.sitePage!==to;
  for (const link of document.querySelectorAll('[data-site-route]')) {
    if (link.dataset.siteRoute===to) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.title=(to==='catalog'?'电商腿毛哥 · 电商 Skill 导航':({about:'关于',agent:'Agent 接入',projects:'开源工具箱',reviews:'平台工具实测',community:'社区精选项目'})[to]+' · 电商腿毛哥');
  const first=!activeSection;
  activeSection=to;
  for(const img of document.querySelectorAll('[data-site-page='+to+'] img[data-page-src]')){img.src=img.dataset.pageSrc;delete img.dataset.pageSrc;}
  if (!first && to!=='catalog') $(to+'-title')?.focus({preventScroll:true});
  main.scrollTop=to==='catalog'?catalogScroll:0;
  if (to==='about') window.scrollTo({top:0,behavior:'instant'});
  if (to!=='about' && matchMedia('(max-width: 860px)').matches && !first) document.querySelector('.site-nav').scrollIntoView({block:'start'});
}
function syncRoute(){
  fromList=false;
  renderSection();
  const {section,id}=routeParts();
  if(drawerRoute===location.hash && id)return;
  closeDrawer(false);
  if($('own-project-dialog').open && !(section==='projects' && $('own-project-dialog').dataset.item===id))$('own-project-dialog').close();
  if(!id)return;
  if(section==='catalog')openDrawer(id);
  else if(section==='community'){
    const card=$('allCommunity').querySelector('[data-project="'+CSS.escape(id)+'"]');
    if(card)openCommunity(card,card.querySelector('[data-project-open]'));
  }else if(section==='reviews')openReview(id);
  else if(section==='projects')window.openOwnRoute?.(id);
}
window.addEventListener('hashchange',syncRoute);
$('plats').addEventListener('click', e=>{if (activeSection!=='catalog' && e.target.closest('[data-p]')) location.hash='catalog';});
document.querySelector('.views')?.addEventListener('click',e=>{if (activeSection!=='catalog' && e.target.closest('[data-view]')) location.hash='catalog';});
const exportedCatalog=JSON.parse($('own-projects-data').textContent);
const feed=JSON.stringify(exportedCatalog,null,2);
const exportedSkills=exportedCatalog.entries.reduce((n,x)=>n+x.skills.length,0);
$('agent-scope-count').textContent=exportedCatalog.entries.length+' 个项目目录条目 / '+exportedSkills+' 个 Skill 入口';
$('catalog-download').href=URL.createObjectURL(new Blob([feed],{type:'application/json'}));
$('catalog-copy').addEventListener('click',async()=>{
  const status=$('agent-status');
  try { await navigator.clipboard.writeText(feed); status.textContent='已复制自有工具箱目录。'; }
  catch (_) {
    const a=document.createElement('textarea'); a.value=feed; a.style.cssText='position:fixed;left:-9999px;top:0'; document.body.append(a); a.select();
    let ok=false; try{ok=document.execCommand('copy');}catch(_){}finally{a.remove();$('catalog-copy').focus();}
    status.textContent=ok?'已复制自有工具箱目录。':'无法访问剪贴板，请用「下载 JSON 目录」。';
  }
});
renderSection();
const communityEntries = new Map(JSON.parse($('community-feed').textContent).map(s=>[s.id,s]));
function communityStoreLink(value){
 return /^https:\/\/chromewebstore[.]google[.]com\/detail\/[a-z0-9-]+\/[a-p]{32}$/.test(value||'') ? value : '';
}
function communityInstallPrompt(p,repo,store){
 if (store) return `请指导我从 Chrome 应用商店安装「${p.title}」：
${store}
这是浏览器插件，不要放进 Skill 目录。先说明需要的浏览器权限，再让我在商店确认安装；不从其他来源下载。用公开示例页试一次「提取风格」，检查是否得到 DESIGN.md，再把它作为 Agent 的设计参考。不要读取店铺后台或导出敏感页面。`;
 const desktop = p.owner==='konnga' && p.title==='SkillBuddy';
 if (p.installMode==='desktop-no-cleanup' || p.installMode==='desktop-no-replace'){
  const limit=p.installMode==='desktop-no-cleanup'?'只准备官方应用，不扫描或删除文件，不清理缓存、驱动或注册表。任何清理必须另外确认。':'只安装和确认应用能打开，不替换 Windows 默认任务管理器、不终止进程、不启动后台监控。';
  return `请核对「${p.title}」的作者仓库与官方发布包，再根据我的 Windows 版本和 CPU 架构选用适配版本。\n作者仓库：${repo}\n${limit}如需额外权限或当前环境不支持，请先说明；未验证就不要说已安装。`;
 }
 if (p.installMode==='desktop-no-data') return `请先检查「${p.title}」的官方桌面安装包和系统支持，适配时只安装应用本身。\n作者仓库：${repo}\n不要连接微信、读取或上传聊天记录，不要索要数据库密钥、账号授权或 API Token，也不要启用自动化。安装后只核对应用能否打开；如果当前环境不能安装，请给我官方发布页和适用安装包的选择建议。`;
 return `请帮我安装「${p.title}」。
作者：${p.owner}
作者仓库：${repo}

${desktop?'这是桌面软件，不是 Skill。先按作者 README 和 Releases 核对我的系统、架构及对应的官方安装包。':'先读该仓库的 README、许可和官方发布页，确认它是桌面软件、浏览器扩展、命令行工具还是 Skill，再核对我当前的系统、架构和依赖。不要默认把它装进 Skill 目录。'}
如果来源、兼容性和权限都明确，就用作者提供的方式安装，并验证能否正常启动或被工具识别。找不到官方安装方式、有额外依赖或许可条件、需要管理员权限或账号授权时，请先告诉我。不要自动执行陌生脚本，不要覆盖现有配置。验证后再告诉我结果；当前环境不能安装，就给我对应的手动步骤。`;
}
function connectCommunityCopy(value){
 const button=$('copyCommunityInstall'), status=$('communityCopyStatus');
 button.onclick=async()=>{
  let ok=false;
  try{await navigator.clipboard.writeText(value);ok=true;}catch(_){
   const area=document.createElement('textarea');
   area.value=value;area.style.cssText='position:fixed;left:-9999px;top:0';$('drawer').append(area);area.select();
   try{ok=document.execCommand('copy');}catch(_){}finally{area.remove();if(button.isConnected)button.focus({preventScroll:true});}
  }
  if(!button.isConnected||!$('drawer').classList.contains('on'))return;
  if(ok){button.querySelector('span').textContent='已复制安装提示词';button.classList.add('done');status.textContent='现在可以粘贴到你的 AI。';return;}
  const details=$('communityInstallDetails'), code=$('communityInstallPrompt');
  details.open=true; code.scrollIntoView({block:'nearest'});
  const range=document.createRange();range.selectNodeContents(code);
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  status.textContent='未能访问剪贴板，请手动复制已选中的文字。';
 };
}

function openCommunity(card,trigger){
 const p=communityEntries.get(card.dataset.project); if(!p)return;
 const repo=githubLink(p.repo), store=communityStoreLink(p.store); if(!repo&&!store)return;
 const coverSource=githubLink(p.coverSource);
 const post=/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/.test(p.source||'')?p.source:'';
 const prompt=communityInstallPrompt(p,repo,store);
 const img=(card.querySelector('.marq-cover')?.getAttribute('src') || card.querySelector('.marq-cover')?.dataset.pageSrc) ||
   document.querySelector('[data-market="community"] .marq-track [data-project="'+CSS.escape(p.id)+'"] img')?.getAttribute('src');
 const safeImg = typeof img==='string'&&(/^(?:data:image\/(?:png|webp|svg\+xml);base64,[A-Za-z0-9+/=]+|assets\/[A-Za-z0-9._-]+\.(?:png|webp|svg))$/.test(img));
 $('dKind').textContent='项目详情';
 $('dCat').textContent=p.cat;
 $('dBody').innerHTML=`<div class="detail-intro"><h2 id="dTitle" tabindex="-1">${esc(p.title)}</h2>
  <code class="n">${esc(p.owner)} · ${store?'Chrome 扩展':'第三方社区项目'}</code>
  <p class="s">${esc(p.summary)}</p></div>
  ${(p.use||p.system)?`<dl class="detail-usage">${p.use?`<div><dt>适合用来</dt><dd>${esc(p.use)}</dd></div>`:''}${p.system?`<div><dt>支持系统</dt><dd>${esc(p.system)}</dd></div>`:''}</dl>`:''}
  ${safeImg?`<img class="community-preview" src="${img}" alt="${esc(p.coverAlt||'项目预览图')}">`:''}
  <section class="detail-source" aria-labelledby="dSource">
   <h3 class="detail-title" id="dSource">来源与许可</h3>
   <dl><dt>原作者</dt><dd>${esc(p.owner)}</dd><dt>${store?'获取与授权':'项目许可'}</dt><dd>${esc(p.license||'以原仓库声明为准')}</dd>${post?`<dt>分享来源</dt><dd><a href="${esc(post)}" target="_blank" rel="noopener noreferrer">${esc(p.sourceName||'X 原帖')}</a></dd>`:''}${coverSource?`<dt>封面来源</dt><dd><a href="${esc(coverSource)}" target="_blank" rel="noopener noreferrer">作者仓库原图</a></dd>`:''}</dl>
   ${p.limit?`<p class="orig">${esc(p.limit)}</p>`:''}
  </section><details class="detail-disclose community-install-details" id="communityInstallDetails"><summary>查看安装提示词${chevronMark}</summary><div class="detail-prompts"><pre class="prompt" id="communityInstallPrompt">${esc(prompt)}</pre></div></details>`;
 $('dActions').innerHTML=`<div class="community-actions"><button type="button" class="copy detail-install" id="copyCommunityInstall">${copyMark}<span>复制安装提示词</span></button><a href="${esc(store||repo)}" target="_blank" rel="noopener noreferrer">${store?'打开 Chrome 应用商店':'查看 GitHub'}${extMark}</a></div><p class="detail-copy-status" id="communityCopyStatus" role="status">复制后粘贴到你的 AI，本站不会直接安装。</p>`;
 $('dActions').hidden=false;
 connectCommunityCopy(prompt);
 setItem('community',p.id); addShare($('dBody')); revealDetail(trigger.closest('[data-clone]') ? card.closest('.market-block').querySelector('[data-marq-list]') : trigger);
}
document.querySelector('[data-market="community"]').addEventListener('click',e=>{
 const trigger=e.target.closest('button[data-project-open]');if(!trigger)return;
 openCommunity(trigger.closest('[data-project]'),trigger);
});

function openReview(id,trigger){
 const article=$('allReviews').querySelector('[data-article="'+CSS.escape(id)+'"]');
 if(!article)return;
 const link=article.querySelector('a.marq-link');
 const title=article.querySelector('h3').textContent;
 const listCover=document.querySelector('[data-market="reviews"] .marq-track [data-article="'+CSS.escape(id)+'"] img');
 const img=listCover?.getAttribute('src')||listCover?.dataset.pageSrc||'';
 $('dKind').textContent='实测详情';
 $('dCat').textContent='平台工具实测';
 $('dActions').innerHTML=''; $('dActions').hidden=true;
 $('dBody').innerHTML=`<div class="detail-intro"><h2 id="dTitle" tabindex="-1">${esc(title)}</h2><p>${esc(article.querySelector('.marq-meta').textContent)}</p><p class="s">${esc(article.querySelector('.marq-description').textContent)}</p></div>${img?`<img class="community-preview" src="${esc(img)}" alt="">`:''}<section class="detail-source"><h3>完整实测</h3><a href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">读公众号原文 ↗</a></section>`;
 setItem('reviews',id); addShare($('dBody')); revealDetail(trigger);
}
for(const block of document.querySelectorAll('.market-block')){
 for(const track of block.querySelectorAll('.marq-track')){
  const original=track.querySelector('.marq-group');
  const twin=original.cloneNode(true);twin.setAttribute('aria-hidden','true');twin.dataset.clone='';
  for(const node of twin.querySelectorAll('a,button')) node.tabIndex=-1;
  track.append(twin);
 }
 const pause=block.querySelector('[data-marq-pause]'),toggle=block.querySelector('[data-marq-list]'),archive=block.querySelector('.marq-archive');
 pause.addEventListener('click',()=>{
  const stopped=block.dataset.paused!=='true';block.dataset.paused=stopped;
  pause.textContent=stopped?'继续滚动':'暂停滚动';pause.setAttribute('aria-pressed',stopped);
  if(!stopped) pause.blur();
 });
 toggle?.addEventListener('click',()=>{
  const listing=block.dataset.list!=='true';block.dataset.list=listing;archive.hidden=!listing;
  toggle.textContent=listing?'返回跑马灯':toggle.dataset.label;toggle.setAttribute('aria-expanded',listing);pause.hidden=listing;
 });
 for(const tool of block.querySelectorAll('[data-tool-article]')) tool.addEventListener('click',()=>{
   openReview(tool.dataset.toolArticle,tool.closest('[data-clone]') ? toggle : tool);
 });
}
const communitySearch=$('communitySearch'), categoryBar=$('communityCategories'), communityCards=Array.from($('allCommunity').children);
const communityOrder=['运营工作流','效率工具','内容创作','浏览器自动化','电脑工具'];
const communityTotals=new Map();
for(const p of communityEntries.values())communityTotals.set(p.cat,(communityTotals.get(p.cat)||0)+1);
const knownCategories=Array.from(communityTotals.keys());
const projectCategories=['',...communityOrder.filter(x=>communityTotals.has(x)),...knownCategories.filter(x=>!communityOrder.includes(x))];
categoryBar.innerHTML=projectCategories.map(cat=>`<button type="button" data-community-cat="${esc(cat)}" aria-pressed="${cat===''}">${esc(cat||'全部')} <i>${cat?communityTotals.get(cat):communityEntries.size}</i></button>`).join('');
let selectedCommunityCategory='';
const communityIndex=new Map(Array.from(communityEntries.values(),p=>[p.id,[p.title,p.owner,p.cat,p.summary].join(' ').normalize('NFKC').toLowerCase()]));
function renderCommunityFilter(){
 const words=communitySearch.value.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);
 let hits=0;
 for(const card of communityCards){
   const p=communityEntries.get(card.dataset.project);
   const visible=p&&(!selectedCommunityCategory||p.cat===selectedCommunityCategory)&&words.every(w=>communityIndex.get(p.id).includes(w));
   card.hidden=!visible;
   if(visible)hits++;
 }
 $('communityCount').textContent=hits+' / '+communityEntries.size+' 个项目';
 $('communityEmpty').hidden=hits>0;
 for(const x of categoryBar.children)x.setAttribute('aria-pressed',x.dataset.communityCat===selectedCommunityCategory);
}
categoryBar.addEventListener('click',e=>{const b=e.target.closest('[data-community-cat]');if(!b)return;selectedCommunityCategory=b.dataset.communityCat;renderCommunityFilter();});
communitySearch.addEventListener('input',renderCommunityFilter);
$('jumpCommunityLibrary').addEventListener('click',()=>{
 $('communityLibrary').scrollIntoView({behavior:'instant',block:'start'});
 communitySearch.focus({preventScroll:true});
});
renderCommunityFilter();
const reviewBlock=document.querySelector('[data-market="reviews"]');
for(const article of reviewBlock.querySelectorAll('article[data-article]')){
  const button=document.createElement('button');button.type='button';button.className='marq-link';button.textContent='查看实测详情 →';
  if(article.closest('[data-clone]'))button.tabIndex=-1;
  button.onclick=()=>openReview(article.dataset.article,article.closest('[data-clone]')?reviewBlock.querySelector('[data-marq-list]'):button);
  article.querySelector('a.marq-link').before(button);
}

;

{
const root=document.querySelector('.tool-page');
const dialog=document.getElementById('own-dashboard-dialog');
const frame=document.getElementById('own-demo-frame');
root.addEventListener('click',e=>{
 const btn=e.target.closest('button'); if(!btn) return;
 if(btn.dataset.toolJump){
  const card=document.getElementById(btn.dataset.toolJump);
  card?.scrollIntoView({block:card.id==='own-directory'?'start':'nearest'});card?.focus({preventScroll:true});return;
 }
 if(btn.dataset.toolOpen){
  const modal=document.getElementById(btn.dataset.toolOpen);
  if(modal===dialog && !frame.hasAttribute('srcdoc') && !frame.hasAttribute('src')){const data=document.getElementById('own-demo-html');if(data.dataset.src)frame.src=data.dataset.src;else frame.srcdoc=JSON.parse(data.textContent);}
  modal.showModal();return;
 }
 if(btn.id==='own-guide-copy'){
  const value='请在当前支持 Skill 的环境安装 wanxiangtai-wujie。来源：https://github.com/dstmg/wanxiangtai-wujie-skill 。指定提交：2f199c4b5322ec57b64b8d0ce4edc9499a12e69a。先阅读该提交的 SKILL.md，确认正确目录后只安装公开版 SKILL.md 与 references，并验证能被发现。不要覆盖已有版本、运行附带脚本、安装额外依赖、同步私人资料或连接店铺账号；如需其他权限先说明。';
  (async()=>{
   let ok=false;
   try{await navigator.clipboard.writeText(value);ok=true;}catch(_){
    const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.opacity='0';root.append(area);area.select();
    try{ok=document.execCommand('copy');}catch(_){}area.remove();btn.focus();
   }
   document.getElementById('own-guide-status').textContent=ok?'已复制，可粘贴到 AI。':'复制失败，请打开 GitHub 查看安装说明。';
  })();
 }
});
}

;

{
const data=JSON.parse(document.getElementById('own-projects-data').textContent);
const root=document.getElementById('own-directory'),result=document.getElementById('own-dir-results'),dialog=document.getElementById('own-project-dialog'),category=document.getElementById('own-filter-category'),platform=document.getElementById('own-filter-platform'),search=document.getElementById('own-filter-query'),skillFilter=document.getElementById('own-filter-skill'),detail=document.getElementById('own-project-detail');
let skillOnly=false, active=null;
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)} ↗</a>`;
const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[，、,：:·]/g,' ');
data.categories.forEach(val=>category.add(new Option(val,val)));
data.platforms.forEach(val=>platform.add(new Option(val,val)));
const names=data.entries.filter(x=>x.skills.length).length,count=data.entries.reduce((a,x)=>a+x.skills.length,0);
const labels={demo:'看样例', 'demo-guide':'看演示说明',extension:'安装扩展',skill:'复制 Skill 提示词',setup:'查看安装说明',guide:'看项目说明',details:'查看工具与 Skill'};
function badge(x){return `<div class="own-badges">${x.badges.map(s=>`<span${s.includes('实际提交')?' class="own-warning"':''}>${h(s)}</span>`).join('')}</div>`;}
function paint(){
 const q=norm(search.value).trim().split(/\s+/).filter(Boolean);
 const matches=data.entries.filter(x=>(!category.value||x.category===category.value)&&(!platform.value||x.platforms.includes(platform.value))&&(!skillOnly||x.skills.length)&&q.every(k=>norm([x.title,x.summary,x.kind,x.platform,x.repo,x.category,...x.aliases,...x.badges,...x.skills.map(s=>s.key)].join(' ')).includes(k)));
 document.getElementById('own-dir-count').textContent=`显示 ${matches.length} / ${data.entries.length} 个目录条目${platform.value?' · '+platform.value:''} · ${names} 个仓库带 Skill，共 ${count} 个 Skill 入口`;
 result.innerHTML=data.categories.map(cat=>{
  const group=matches.filter(x=>x.category===cat);
  if(!group.length)return '';
  return `<section class="own-group"><h3>${h(cat)}<span>${group.length}</span></h3><ul>${group.map(x=>`<li class="own-row"><div><h4 class="own-row-name">${h(x.title)}<span class="own-row-key"><span>${h(x.kind)}</span>${h(x.platform)}</span></h4><p>${h(x.summary)}</p>${badge(x)}</div><div><div class="own-row-actions"><button class="own-action" type="button" data-own-action="${h(x.action)}" data-own-project="${h(x.repo)}" aria-label="${h(labels[x.action])}：${h(x.title)}">${h(labels[x.action])}</button>${x.action==='details'?'':`<button class="own-action own-action-secondary" type="button" data-own-action="details" data-own-project="${h(x.repo)}" aria-label="查看 ${h(x.title)} 的详情">详情</button>`}</div><span class="own-row-state" role="status"></span></div></li>`).join('')}</ul></section>`;
 }).join('')||'<div class="own-empty">没有匹配。清空筛选，或试试常用任务词。<div><button type="button" data-own-try="">清空筛选</button><button type="button" data-own-try="活动报名">活动报名</button><button type="button" data-own-try="竞品改价">竞品改价</button><button type="button" data-own-try="测款">测款</button></div></div>';
}
for(const ctrl of [category,platform])ctrl.addEventListener('change',paint);
search.addEventListener('input',paint);
skillFilter.addEventListener('click',()=>{skillOnly=!skillOnly;skillFilter.setAttribute('aria-pressed',String(skillOnly));paint();});
function projectDetail(x,action){
 active=x;
 document.getElementById('own-project-title').textContent=active.title;
 document.getElementById('own-project-meta').textContent=[active.kind,active.platform,active.license].join(' · ');
 let title=action==='extension'?'浏览器扩展安装说明':action==='setup'?'本地工具安装说明':action==='demo-guide'?'打开演示说明':'项目说明';
 const url=action==='demo-guide'?'https://github.com/dstmg/wanxiang-data-workbench#无报表体验演示模式':active.readme;
 const listing=active.skills.length?`<h3>仓库里的 Skill 入口</h3><ul class="own-project-skill-list">${active.skills.map((sk,i)=>`<li><code>${h(sk.key)}</code><br>${link(sk.url,'查看 SKILL.md')} <button type="button" data-own-copy="${i}" aria-label="复制 ${h(sk.key)} 的安装提示词">复制安装提示词</button><span role="status"></span></li>`).join('')}</ul>`:'';
 detail.innerHTML=`<p>${h(active.summary)}</p><p><strong>使用条件：</strong>${h(active.note)}</p><div class="own-footer-links">${link(url,title)}${link(active.github,'查看 GitHub')}</div>${listing}`;
 const hash=itemURL('projects',x.repo);
 if(location.hash!==hash){history.pushState(null,'',hash);fromList=true;}
 dialog.dataset.item=x.repo;
 addShare(detail);
 if(!dialog.open)dialog.showModal();
}
window.openOwnRoute=id=>{const x=data.entries.find(row=>row.repo===id);if(x && (!dialog.open || dialog.dataset.item!==id))projectDetail(x,'details');};
dialog.addEventListener('close',()=>{if(!dialog.open && selectedSection()==='projects' && routeParts().id===dialog.dataset.item)clearItem();});
async function copyInstall(x,skill,rootNode,btn,status){
 const path=skill.path.replace(/\/?SKILL\.md$/,'')||'仓库根目录';
 const value=`请帮我检查当前环境能否安装 Skill：${skill.key}。\n来源：${x.github}\n目录：${path}\n固定提交：${x.commit}\n仓库入口：${skill.url}\n先读该版本的 SKILL.md 和项目说明，核对宿主与依赖。当前宿主支持时，仅安装选中的 Skill 所需文件，验证能被识别。不要覆盖已有文件或自动运行仓库脚本，不要开启联网服务、登录账号、读取经营或聊天数据、修改店铺或提交业务操作。需要联网依赖、登录或其他权限时先说明并征求同意。`;
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true;}catch(_){
  const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.opacity='0';rootNode.append(area);area.select();
  try{ok=document.execCommand('copy');}catch(_){}area.remove();btn.focus();
 }
 if(ok){status.textContent='已复制，可粘贴到 AI。';return;}
 status.textContent='未能访问剪贴板。请从详情打开 SKILL.md，或手动复制以下内容。';
 const fallback=document.createElement('textarea');fallback.value=value;fallback.setAttribute('aria-label','手动复制安装提示词');fallback.readOnly=true;fallback.rows=5;fallback.style.width='100%';status.after(fallback);fallback.select();
}
result.addEventListener('click',e=>{
 const tryBtn=e.target.closest('button[data-own-try]');
 if(tryBtn){search.value=tryBtn.dataset.ownTry;category.value='';platform.value='';skillOnly=false;skillFilter.setAttribute('aria-pressed','false');paint();search.focus();return;}
 const btn=e.target.closest('button[data-own-project]');if(!btn)return;
 const x=data.entries.find(row=>row.repo===btn.dataset.ownProject);if(!x)return;
 const action=btn.dataset.ownAction;
 if(action==='demo'){document.querySelector('#tool-dashboard [data-tool-open]').click();const demo=document.getElementById('own-dashboard-dialog');demo.addEventListener('close',()=>btn.focus(),{once:true});return;}
 if(action==='skill'){copyInstall(x,x.skills[0],root,btn,btn.closest('.own-row').querySelector('.own-row-state'));return;}
 projectDetail(x,action);
});
detail.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-own-copy]');if(!btn||!active)return;
 const skill=active.skills[Number(btn.dataset.ownCopy)];if(!skill)return;
 copyInstall(active,skill,dialog,btn,btn.parentElement.querySelector('[role=status]'));
});
paint();
}
syncRoute();

