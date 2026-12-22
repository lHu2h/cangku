/**
 * 最近浏览模块（feature/recent-viewed 分支新增）
 * ------------------------------------------------------------
 * 详情页打开时把当前商品记进 localStorage，键名 taohaowu_recent。
 * 规则：最新浏览排最前，同一商品只留一条，最多 6 条。
 */
(function (global) {
  var KEY = 'taohaowu_recent';
  var MAX = 6;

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

  /** 记一次浏览，返回最新列表 */
  function add(item) {
    if (!item || !item.name) { return read(); }
    var list = read().filter(function (x) { return x.name !== item.name; });
    list.unshift({
      name: item.name,
      price: item.price || '',
      old: item.old || '',
      img: item.img || ''
    });
    if (list.length > MAX) { list = list.slice(0, MAX); }
    write(list);
    return list;
  }

  function clear() {
    write([]);
    return [];
  }

  /** 删掉单条记录（feature/recent-remove 新增） */
  function remove(name) {
    var list = read().filter(function (x) { return x.name !== name; });
    write(list);
    return list;
  }

  global.Recent = { read: read, add: add, clear: clear, remove: remove };
})(window);
