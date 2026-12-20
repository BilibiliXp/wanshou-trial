'use strict';
const Expedition = (() => {
  const bundles = {"index.wasm":[["game-79a1a82572d3bc363e646f74.bin",4194304,true,1303149,"79a1a82572d3bc363e646f74675b71fc65cfd465dfb000c481f7477687a04047"],["game-10eb2e66bc4613038158185f.bin",4194304,true,1182922,"10eb2e66bc4613038158185f76a41da123619f6c3d3207b886e6caab4d94d1b2"],["game-141594c1fc985b4fbb1c56ea.bin",4194304,true,1090996,"141594c1fc985b4fbb1c56eace42277dd1fe5a217aa697ad1220dd05363bdbb3"],["game-db152c3a2774e9ad0adf6fd7.bin",4194304,true,858834,"db152c3a2774e9ad0adf6fd7f651bcbe5a062a50f9cafdab38e8b1ebb110ff04"],["game-e191099ce55b744a6ba3b9b2.bin",4194304,true,793530,"e191099ce55b744a6ba3b9b2666a6cc93fbabb94e3a2e6ff419cefcd49fe8dd1"],["game-f6f758f46ba527da8601f935.bin",4194304,true,956436,"f6f758f46ba527da8601f9351631ef9d8c6f39076299b65b0d4502bccd6e2ada"],["game-15f52fe184604e15cce1a9a5.bin",4194304,true,778607,"15f52fe184604e15cce1a9a58cbd13985fc726709739a21bfdd08bb4a38cd157"],["game-00722053cf4ba110082c6c19.bin",4194304,true,1048673,"00722053cf4ba110082c6c1965658efe226124a103a14a295abb727eef78fbfc"],["game-39d70ec61c5682f6d4eb71af.bin",4194304,true,1403138,"39d70ec61c5682f6d4eb71af536ca56d7368f37d06f46dd01777be7ab7ea35fe"],["game-2206635ed043bd1dd55ab113.bin",1766018,true,776871,"2206635ed043bd1dd55ab113040456ae93f9d41597897cc2733795b9447cc2de"]],"index.pck":[["game-aeb44e9cc30cba93fd31d646.bin",4194304,false,4194304,"aeb44e9cc30cba93fd31d646e11bcb65968cad49fbdeacdcc52ebd9ae3a08000"],["game-f72a0f9e3f9b4638cccb4459.bin",4194304,false,4194304,"f72a0f9e3f9b4638cccb4459a56f87773740d3ee9d5b7e260816c6d11128a646"],["game-d65808fb6e76c6ebd7d02b0d.bin",4194304,false,4194304,"d65808fb6e76c6ebd7d02b0d1afd69525ce46032c6341fe54c7ad80ada046c2c"],["game-d39953163fb7066ebe089bb4.bin",4194304,false,4194304,"d39953163fb7066ebe089bb4df94287f82366d6f760c904eae4fcbee9dd9f414"],["game-55d784e84def479c491d9ce5.bin",4194304,false,4194304,"55d784e84def479c491d9ce5b8c8ab4b5e57b069ccd5f2d40615844685e20bd2"],["game-65d7f7f892e36bdeddab1817.bin",4194304,false,4194304,"65d7f7f892e36bdeddab1817ce00ff71ffc1609b549a6165768ee42a34d28021"],["game-7b33759282369846b8c5c62e.bin",4194304,false,4194304,"7b33759282369846b8c5c62e2e29eac4a0e22dddc376659afb2dffa10f5a39a6"],["game-7d821fa163273876fd6cb5c4.bin",4194304,false,4194304,"7d821fa163273876fd6cb5c46303f33f735814974d660152c3e7dd4ead40cfb7"],["game-7d755863c145737b91f4cf92.bin",4194304,false,4194304,"7d755863c145737b91f4cf92dc5c4196f001372ccc67d33cbf235179f4309ea6"],["game-30a8926b41ddc25a41e5dadb.bin",4194304,false,4194304,"30a8926b41ddc25a41e5dadb230866ecef53fcde3ee1d5086b48908e385f91f9"],["game-b862d082c10b7221e9bca87b.bin",4194304,false,4194304,"b862d082c10b7221e9bca87baf6af77722a837e194557ab1bd12951e5029cd49"],["game-90db0be5484fafc5241cb2c0.bin",4194304,false,4194304,"90db0be5484fafc5241cb2c06f8965f2d09faaf3d1cea1943af70b7d527c5a45"],["game-cf67d61ff1afbe3642565f2b.bin",4194304,false,4194304,"cf67d61ff1afbe3642565f2bfd34de5cf9972984f26d900e3e14d89c792e5be9"],["game-11c099f3e4039d3283d8ec71.bin",4194304,false,4194304,"11c099f3e4039d3283d8ec71c3f98be9bc009f604c08104d57e7679b83a604bf"],["game-830b2a88d1901afc3fa4031f.bin",4194304,false,4194304,"830b2a88d1901afc3fa4031f43baaf6f4e62753ce89850e81be43d1df6c0f70c"],["game-ef74c93378bc271216dbc3ed.bin",4194304,true,4005167,"ef74c93378bc271216dbc3edb424999246c9c2d90e6f7556afc79e81bfcb1ef5"],["game-eafca847a4e91bb92b3c8647.bin",4194304,true,4017235,"eafca847a4e91bb92b3c8647b98f96d24a86bd1b75471ba59cd0948efef555ae"],["game-285d763674e729ff32af7999.bin",4194304,true,3805985,"285d763674e729ff32af7999d2edd81dd9797182afd09dd0885f2049ca49edfc"],["game-23dc7038b06beeda849fef28.bin",4194304,false,4194304,"23dc7038b06beeda849fef2868f06e5340e40b8ea19cf60115b21915a8605e49"],["game-7b4bc57caecbef0623288206.bin",4194304,false,4194304,"7b4bc57caecbef06232882064a4c37d21c6a2a843560ac3e44abf0a90246743e"],["game-d68fa337b62e6c55088567f2.bin",4194304,false,4194304,"d68fa337b62e6c55088567f2fc4f6aeccfe86bbd706044b94177a4e7c8276e46"],["game-1539585a97ddfcf5b8246b2e.bin",4194304,false,4194304,"1539585a97ddfcf5b8246b2ecdb3652efef1cc4ec505535e954a10a568e9115d"],["game-87c3feb83d5c7d0582bb2ea2.bin",4194304,false,4194304,"87c3feb83d5c7d0582bb2ea23847c2b7e5aa4f67903dd1dc7e69c2657d39087c"],["game-695057468b8a6df3cd902323.bin",4194304,true,2690467,"695057468b8a6df3cd902323eb91220dbfa8a1320d5c30a59398a252e78d08fe"],["game-0682affac542d2cdb0a8cad0.bin",4194304,true,2702844,"0682affac542d2cdb0a8cad03ea53fdecf81f0430735930d83fb5c06914a595b"],["game-f3b7596c7e807ec11d016ece.bin",589524,true,337906,"f3b7596c7e807ec11d016ece6dc49d88180523d49fa34c86ec8401573070b5d2"]]};
  const note = document.querySelector('#offline');
  const bar = document.querySelector('#bar');
  const message = document.querySelector('#progress');
  // The regular player view is automatic. A local fragment keeps the file
  // tools available for testing without sending anything to the server.
  function backupView() {
    const show = location.hash === '#backup';
    document.querySelector('#manage').hidden = !show;
    document.querySelector('#status').hidden = !show;
    if (!show && document.querySelector('#panel').open) document.querySelector('#close').click();
  }
  backupView();
  window.addEventListener('hashchange',backupView);
  let waiting = false, offline = true, wasm, rejectInit, stopped = false;
  const total = Object.values(bundles).flat().reduce((sum,part)=>sum + part[3],0);
  let loaded = 0;
  function report(title, percent) {
    if (stopped) return;
    bar.value = Math.max(bar.value, percent);
    message.textContent = title;
  }
  function limit(promise, ms, action) {
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(action)), ms);
    });
    return Promise.race([promise,timeout]).finally(()=>clearTimeout(timer));
  }
  async function install() {
    if (!navigator.serviceWorker) throw Error('offline unavailable');
    const sw = navigator.serviceWorker;
    sw.addEventListener('message', ({data}) => {
      if (data?.kind !== 'offline-check' || waiting) return;
      const complete = data.complete && offline;
      note.textContent = complete ? '可离线玩' : '仅联网可玩';
      note.classList.toggle('complete',complete);
    });
    const registration = await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
    function update() {
      waiting = true;
      note.textContent = '重开可更新';
    }
    if (registration.waiting) update();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange',()=>{
        if (worker.state === 'installed' && registration.active) update();
      });
    });
    return (await sw.ready).active;
  }

  async function readPart(part, cache, progress) {
    const [address, size, compressed, length, hash] = part;
    // Keep downloads independent of service-worker activation. Safari may
    // pause it while a page loads or refuse disk writes in private mode.
    let cached = null;
    if (cache) {
      try { cached = await limit(cache.match(address),4000,'cache read'); }
      catch { offline = false; }
    }
    for (let attempt=0; attempt<3; attempt++) {
      if (stopped) throw Error('cancelled');
      const abort = new AbortController();
      let timer;
      const resetTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(()=>abort.abort(),20000);
      };
      try {
        resetTimer();
        const res = cached || await fetch(address,{signal:abort.signal,cache:attempt ? 'reload' : 'default'});
        if (!res.ok) throw Error('HTTP ' + res.status);
        const bytes = new Uint8Array(length);
        const reader = res.body.getReader();
        let pos = 0;
        while (true) {
          const {value,done} = await limit(reader.read(),21000,'读取超时');
          if (done) break;
          bytes.set(value,pos);
          pos += value.length;
          resetTimer();
          progress(pos);
        }
        clearTimeout(timer);
        if (pos !== length) throw Error('文件大小不符');
        const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
        if (Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('') !== hash) throw Error('文件校验失败');
        if (cache && !cached) {
          try { await limit(cache.put(address,new Response(bytes)),5000,'cache write'); }
          catch { offline = false; }
        }
        if (!compressed) return bytes;
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
        const decoded = new Uint8Array(await limit(new Response(stream).arrayBuffer(),20000,'解压超时'));
        if (decoded.length !== size) throw Error('解压不完整');
        return decoded;
      } catch(err) {
        abort.abort();
        cached = null;
        if (attempt === 2 || !navigator.onLine) throw err;
        report('连接中断，正在重试第 ' + (attempt + 1) + ' 次…',bar.value);
        await new Promise(resolve=>setTimeout(resolve,800*(attempt+1)));
      } finally { clearTimeout(timer); }
    }
  }

  async function load(name, cache) {
    const parts = bundles[name];
    const data = new Uint8Array(parts.reduce((sum,p)=>sum+p[1],0));
    let start = 0, index = 0;
    let last = 0;
    async function next() {
      while (index < parts.length) {
        const part = parts[index++], offset = start;
        start += part[1];
        let counted = 0;
        const result = await readPart(part,cache,received=>{
          if (received > counted) { loaded += received - counted; counted = received; }
          if (performance.now() - last < 100 && loaded < total) return;
          last = performance.now();
          const pct = Math.floor(1 + loaded / total * 95);
          const title = name.endsWith('.wasm') ? '载入游戏引擎' : '载入第一章';
          report(title + '　' + pct + '%　' + (loaded/1e6).toFixed(1) + ' / ' + (total/1e6).toFixed(1) + ' MB',pct);
        });
        data.set(result,offset);
      }
    }
    await Promise.all([next(),next(),next()]);
    return data.buffer;
  }
  function takeWasm() {
    const response = new Response(wasm,{headers:{'Content-Type':'application/wasm'}});
    wasm = null;
    return response;
  }
  function initError(err) { rejectInit(err); }

  // On iOS, sampling a mutable render target can leave subsequent draws
  // writing to stale storage (godotengine/godot#126426). The camp's first
  // rounded panel samples the background before the buttons are drawn.
  function prepareAppleCanvas(canvas) {
    if (!/iPhone|iPad|iPod/.test(navigator.userAgent) &&
        !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return;
    const gl = canvas.getContext('webgl2');
    if (!gl || !gl.texStorage2D) return;
    const allocate = gl.texImage2D;
    const fixed = new WeakSet();
    // Only Godot 4.7's full-size, opaque RGB10_A2 render targets on this
    // canvas. Leave uploaded artwork, depth and the WebGL canvas itself alone.
    gl.texImage2D = function(...args) {
      const [target, level, internal, w, h, border, format, type, pixels] = args;
      if (target === gl.TEXTURE_2D && internal === gl.RGB10_A2 && format === gl.RGBA &&
          type === gl.UNSIGNED_INT_2_10_10_10_REV && pixels === null && border === 0) {
        const texture = gl.getParameter(gl.TEXTURE_BINDING_2D);
        if (texture && fixed.has(texture)) return; // mip levels already allocated
        if (texture && level === 0 && w === gl.drawingBufferWidth && h === gl.drawingBufferHeight &&
            gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING)) {
          // Godot allocates the main color texture on a new framebuffer,
          // then the mipmapped copy while the main color is still attached.
          const empty = gl.getFramebufferAttachmentParameter(gl.DRAW_FRAMEBUFFER,
            gl.COLOR_ATTACHMENT0, gl.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) === gl.NONE;
          const levels = empty ? 1 : 1 + Math.floor(Math.log2(Math.max(w,h)));
          gl.texStorage2D(target, levels, internal, w, h);
          if (gl.getTexParameter(target, gl.TEXTURE_IMMUTABLE_FORMAT)) {
            fixed.add(texture);
            return;
          }
        }
      }
      return allocate.apply(this,args);
    };
  }

  function engine(config) {
    return {async startGame(options) {
      prepareAppleCanvas(options.canvas);
      const shell = limit(install(),90000,'offline cache').catch(()=>null);
      let cache;
      try {
        const key = 'wanshou-data-' + new URL('./',location.href).href;
        cache = await limit(caches.open(key),4000,'cache open');
      } catch { offline = false; }
      const runtime = new Engine({...config,...options,onProgress:()=>{}});
      try {
        wasm = await load('index.wasm', cache);
        report('正在启动引擎…',bar.value);
        const failed = new Promise((_, reject) => { rejectInit = reject; });
        await limit(Promise.race([runtime.init('index'),failed]),60000,'引擎启动超时');
        // Allocate the full data buffer only after freeing the Wasm input.
        let pack = await load('index.pck', cache);
        report('正在布置营地…',98);
        await runtime.preloadFile(pack,'index.pck');
        pack = null;
        shell.then(worker=>{
          if (worker) worker.postMessage('offline-check');
          else note.textContent='仅联网可玩';
        });
        await runtime.start({args:['--main-pack','index.pck',...config.args]});
      } catch(error) {
        stopped = true;
        throw error;
      }
    }};
  }
  async function boot(config) {
    if (!window.DecompressionStream) {
      message.textContent = '请使用支持解压缩的新版 Safari 或其他现代浏览器打开。';
      bar.hidden = true;
      return;
    }
    report('准备载入游戏…',1);
    await Trial.boot(config);
  }
  return {boot,engine,takeWasm,initError};
})();
