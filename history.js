/**
 * 搜索历史模块（feature/search-history 分支新增）
 * ------------------------------------------------------------
 * 用 localStorage 记录最近搜索的关键词，键名固定为 taohaowu_history。
 * 规则：最新的排最前，重复的关键词提到最前（不重复），最多保留 8 条。
 */
(function (global) {
  var KEY = 'taohaowu_history';
  var MAX = 8;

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

  /** 记一次搜索，返回最新的列表 */
  function add(keyword) {
    var kw = String(keyword || '').trim();
    if (!kw) { return read(); }
    var list = read().filter(function (x) { return x !== kw; });
    list.unshift(kw);
    if (list.length > MAX) { list = list.slice(0, MAX); }
    write(list);
    return list;
  }

  function clear() {
    write([]);
    return [];
  }

  global.History = { read: read, add: add, clear: clear };
})(window);
