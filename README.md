# 淘好物 · 静态电商首页

一个纯前端（HTML + CSS + 原生 JS）的电商首页演示项目，作为 Git 协作实验的代码仓库。

## 现有功能（主线）

| 模块 | 说明 |
|---|---|
| 顶部导航 / 搜索 | 导航栏、搜索框、搜索分类 tab |
| 分类栏 | 衣服 / 鞋子 / 数码 / 配饰 / 零食，点击筛选商品 |
| 商品列表 | 由 `PRODUCTS` 数据动态渲染商品卡片 |
| 搜索 | 按商品名关键词筛选，与分类条件叠加 |
| 广告位 | 右下角悬浮广告、搜索时弹出的弹窗广告 |

## 目录结构

```
index.html      电商首页（主线基线）
product.html    商品详情页（feature/product-detail 分支新增）
cart.js         购物车模块（feature/shopping-cart 分支新增）
favorites.js    收藏模块（feature/goods-favorites 分支新增）
favorites.html  我的收藏页（feature/goods-favorites 分支新增）
history.js      搜索历史模块（feature/search-history 分支新增）
recent.js       最近浏览模块（feature/recent-viewed 分支新增）
README.md       项目说明
```

## 分支与协作约定

- `main`：主线，始终保持可运行，只通过 Pull Request 合入
- `feature/<功能名>`：子功能开发分支，一人一分支，完成后提 PR
- 提交信息遵循 `type(scope): 说明`，例如 `feat(detail): 新增商品详情页`

## 子功能开发记录

| 分支 | 功能 | 状态 |
|---|---|---|
| `feature/product-detail` | 商品详情页，修复卡片点击 404 | 已合并 |
| `feature/price-sort` | 价格 / 销量排序，与分类、搜索联动 | 已合并 |
| `feature/shopping-cart` | 基于 localStorage 的购物车与角标 | 已合并 |
| `feature/goods-favorites` | 商品收藏：卡片 ☆ 按钮 + 「我的收藏」页面 | 已合并 |
| `feature/search-history` | 搜索历史：记录最近 8 条关键词，可点回搜、可清空 | 已合并 |
| `feature/recent-viewed` | 最近浏览：详情页记录，首页横向展示最近 6 件 | 已合并 |
| `feature/recent-remove` | 最近浏览：单条移除（条目右上角 ×） | 已合并 |
