/**
 * 商品收藏模块（feature/goods-favorites 分支新增）
 * ------------------------------------------------------------
 * 用 localStorage 保存收藏，键名固定为 taohaowu_favs，
 * 数据结构：[{ name, price, old, img }]，按收藏时间倒序（最新在前）。
 *
 * 收藏以商品名作为唯一键：同一件商品只保留一条，重复点击就是取消。
 */
(function (global) {
  var KEY = 'taohaowu_favs';

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function write(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  /** 是否已收藏 */
  function has(name) {
    return read().some(function (it) { return it.name === name; });
  }

  /** 收藏 / 取消收藏，返回 { ok, added, count } */
  function toggle(item) {
    var list = read();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === item.name) { idx = i; break; }
    }
    var added;
    if (idx >= 0) {
      list.splice(idx, 1);
      added = false;
    } else {
      list.unshift({
        name: item.name,
        price: item.price || '',
        old: item.old || '',
        img: item.img || ''
      });
      added = true;
    }
    if (!write(list)) { return { ok: false, added: added, count: read().length }; }
    return { ok: true, added: added, count: list.length };
  }

  function remove(name) {
    var list = read().filter(function (it) { return it.name !== name; });
    write(list);
    return list.length;
  }

  function count() {
    return read().length;
  }

  /** 同步顶部「我的收藏（N）」角标 */
  function syncBadge() {
    var el = document.getElementById('favCount');
    if (el) { el.textContent = count(); }
  }

  global.Fav = {
    read: read, has: has, toggle: toggle, remove: remove, count: count, syncBadge: syncBadge
  };
})(window);
