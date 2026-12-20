'use strict';

// The game always reads the current session snapshot, even if iOS denies
// storage. A completed IndexedDB transaction is the only durable save signal.
window.Trial = (() => {
  const $ = id => document.getElementById(id);
  const canvas = $('canvas'), panel = $('panel');
  let db, profile = '', previous = '', revision = 0, pending = 0;
  let pause, validate, restart, candidate = '', busy = false, reviewOK = false;
  let warning = '', ready = false, saved = false, fileToken = 0;
  function status() {
    $('status').classList.toggle('warn', !!warning);
    $('status').textContent = warning ? '请手动备份' : pending ? '保存中…' : saved ? '已自动保存' : '自动存档开启';
    $('details').textContent = warning || (pending ? '正在保存进度…' : '自动存档已开启。导出会保存最近一次游戏进度。');
  }
  function openStorage() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('maitian-chapter-trial', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('saves');
      request.onerror = request.onblocked = () => reject(new Error('storage unavailable'));
      request.onsuccess = () => {
        const store = request.result;
        const read = store.transaction('saves').objectStore('saves').get('chapter-one');
        read.onerror = () => reject(read.error);
        read.onsuccess = () => {
          db = store;
          if (read.result) {
            ({profile, previous, revision} = read.result);
            saved = true;
          }
          db.onversionchange = () => db.close();
          resolve();
        };
      };
    });
  }
  // Serialized read/write transactions prevent an older tab from replacing
  // newer progress. On import, the old and new snapshots commit together.
  function persist(text, backup) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction('saves', 'readwrite');
      const store = tx.objectStore('saves');
      const read = store.get('chapter-one');
      let conflict = false;
      read.onsuccess = () => {
        if ((read.result?.revision || 0) !== revision) {
          conflict = true;
          tx.abort();
          return;
        }
        store.put({profile: text, previous: backup, revision: revision + 1}, 'chapter-one');
      };
      tx.oncomplete = () => { revision++; saved = true; resolve(); };
      tx.onabort = () => reject(new Error(conflict ? '其他页面已更新进度，请导出备份后刷新。' : '本机保存失败，请及时导出备份。'));
    });
  }
  function save(text) {
    profile = text;
    if (!db) return;
    pending++;
    status();
    persist(text, previous).then(() => { warning = ''; }, err => {
      warning = err.message.includes('其他页面') ? err.message : '本机保存失败，请及时导出备份。';
    }).finally(() => { pending--; status(); });
  }
  function reset() {
    fileToken++;
    candidate = '';
    reviewOK = false;
    $('review').hidden = true;
    $('actions').hidden = false;
    $('previous').hidden = !previous;
    $('file').value = '';
    $('message').textContent = '';
  }
  function close() {
    if (busy) return;
    reset();
    panel.close();
    pause(false);
    canvas.focus({preventScroll: true});
  }
  $('close').onclick = close;
  $('cancel').onclick = reset;
  panel.oncancel = event => { event.preventDefault(); close(); };
  $('manage').onclick = () => {
    pause(true);
    reset();
    status();
    panel.showModal();
  };
  function download(text, label) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([text], {type: 'application/json'}));
    link.href = url;
    link.download = '万兽远征-' + label + '-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $('message').textContent = '已请求下载，请确认备份文件已保存。';
  }
  $('download').onclick = () => download(profile, '第一章存档');
  $('previous').onclick = () => download(previous, '替换前存档');
  $('select').onclick = () => { reset(); $('file').click(); };
  $('file').onchange = async () => {
    const file = $('file').files[0], token = ++fileToken;
    if (!file) return;
    $('message').textContent = '正在检查备份…';
    try {
      if (!file.size || file.size > 32 * 1024 * 1024) throw new Error();
      const text = await file.text();
      if (token !== fileToken) return;
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || !Array.isArray(data.records) || data.records.length > 10 ||
          !Array.isArray(data.loadout) || !data.loadout.every(id => typeof id === 'string') ||
          !data.run || Array.isArray(data.run) || typeof data.run !== 'object') throw new Error();
      candidate = text;
      validate(text);
      if (candidate && !reviewOK) throw new Error();
    } catch {
      if (token === fileToken) review(false, '请选择完整的第一章 JSON 存档（最大 32 MB）。当前进度已保留。');
    } finally {
      if (token === fileToken) $('file').value = '';
    }
  };
  function review(ok, message) {
    reviewOK = ok;
    if (!ok) {
      candidate = '';
      $('message').textContent = message;
      return;
    }
    $('message').textContent = '';
    $('summary').textContent = message;
    $('actions').hidden = true;
    $('review').hidden = false;
    $('cancel').focus();
  }
  $('apply').onclick = async () => {
    if (!reviewOK || !candidate || busy) return;
    busy = true;
    for (const id of ['apply', 'cancel', 'close']) $(id).disabled = true;
    try {
      if (db) await persist(candidate, profile);
      previous = profile;
      profile = candidate;
      if (db) warning = '';
      restart();
    } catch {
      $('message').textContent = '未能保存备份，当前进度已保留。请检查可用空间和其他游戏页面。';
      busy = false;
      for (const id of ['apply', 'cancel', 'close']) $(id).disabled = false;
    }
  };
  function mount(onPause, onValidate, onRestart, blank) {
    pause = onPause;
    validate = onValidate;
    restart = onRestart;
    if (!profile) profile = blank;
    ready = true;
    $('loading').hidden = true;
    $('manage').disabled = false;
    status();
    if (busy) {
      busy = false;
      for (const id of ['apply', 'cancel', 'close']) $(id).disabled = false;
      reset();
      $('message').textContent = db ? '导入成功，已返回营地。' : '已导入本次游戏，请在离开前导出存档。';
    }
    if (panel.open) setTimeout(() => pause(true), 0);
  }
  function resize() {
    const stage = $('stage');
    const width = Math.min(stage.clientWidth, stage.clientHeight * 16 / 9);
    canvas.style.setProperty('--width', width + 'px');
    canvas.style.setProperty('--height', (width * 9 / 16) + 'px');
  }
  new ResizeObserver(resize).observe($('stage'));
  resize();
  if (document.fullscreenEnabled) {
    $('full').hidden = false;
    $('full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    document.onfullscreenchange = () => { $('full').textContent = document.fullscreenElement ? '退出' : '全屏'; };
  }
  $('retry').onclick = () => location.reload();
  function failed(message) {
    $('progress').textContent = message;
    $('bar').hidden = true;
    $('retry').hidden = false;
  }
  async function boot(config) {
    if (location.protocol === 'file:') return failed('请通过网页地址打开，或在电脑上运行「启动网页试玩」。');
    if (typeof Engine === 'undefined') return failed('游戏引擎加载失败，请检查网络。');
    // Reuse one context. Retaining the back buffer causes repeated blit
    // errors on WebKit, and the game already redraws every frame.
    const gl = canvas.getContext('webgl2', {alpha: false, antialias: false, preserveDrawingBuffer: false});
    if (!gl || !Engine.isFetchAvailable() || !panel.showModal) return failed('请用支持 WebGL 2 的新版 Safari 或其他现代浏览器打开。');
    try { await openStorage(); }
    catch { warning = '此页无法保存到本机。离开前请手动导出存档。'; }
    try {
      const engine = Expedition.engine(config);
      await engine.startGame({canvas, persistentPaths: [], canvasResizePolicy: 0,
        onProgress(current, total) {
          if (ready || !total) return;
          const pct = Math.floor(100 * current / total);
          $('bar').value = pct;
          $('progress').textContent = pct >= 100 ? '正在布置营地…' : '正在加载第一章　' + pct + '%';
        },
        onExit: () => { if (!ready) failed('游戏初始化失败，请刷新后重试。'); }
      });
    } catch (err) {
      console.error(err);
      failed('加载失败，请检查网络及可用内存，关闭其他页面后再试。');
    }
  }
  return {mount, boot, save, review, get profile() { return profile; }};
})();
