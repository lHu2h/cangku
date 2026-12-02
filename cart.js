/**
 * 购物车模块（feature/shopping-cart 分支新增）
 * ------------------------------------------------------------
 * 用 localStorage 保存购物车，键名固定为 taohaowu_cart，
 * 数据结构：[{ name, price, img, count }]
 *
 * 之所以单独拆一个文件，是因为首页和详情页都要读写同一份数据，
 * 放在两处各写一遍必然出现两边不一致的问题。
 */
(function (global) {
  var KEY = 'taohaowu_cart';

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      // localStorage 被禁用 / 数据被改坏时，当作空车处理，不抛错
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

  /** 加入购物车：同名商品只累加数量，不写重复条目 */
  function add(item) {
    var list = read();
    var hit = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === item.name) { hit = list[i]; break; }
    }
    if (hit) {
      hit.count = (hit.count || 1) + 1;
    } else {
      list.push({ name: item.name, price: item.price || '', img: item.img || '', count: 1 });
    }
    return write(list) ? count() : 0;
  }

  /** 商品总件数：按数量累加，不是条目数 */
  function count() {
    return read().reduce(function (n, it) { return n + (it.count || 1); }, 0);
  }

  function clear() {
    write([]);
    return 0;
  }

  /** 把首页/详情页上的角标数字同步成最新值 */
  function syncBadge() {
    var el = document.getElementById('cartCount');
    if (el) { el.textContent = count(); }
  }

  global.Cart = { read: read, add: add, count: count, clear: clear, syncBadge: syncBadge };
})(window);
