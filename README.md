# 一米星空

以 A-Frame 製作的互動式 3D 星空示意。觀看者位於一個直徑 **1 m** 的天球中心，背景星光均勻分布在球體內壁，並可自由環視。

## 目前版本

- camera 固定在世界原點，也就是天球中心。
- 天球半徑為 `0.5 m`，對應直徑 `1 m`。
- 112 顆背景星均勻隨機分布在球面上，避免星點集中於兩極。
- 每顆星都帶有星等資料；星等越小，畫面上越明亮。
- 星空保持稀疏，作為未來標示星座的底圖。
- 可透過滑鼠或觸控拖曳環視，並可使用「回到初始視角」按鈕。

## 啟動方式

這是一個無需建置步驟的靜態網站。以任意本機網頁伺服器開啟專案根目錄，再前往首頁即可。

```sh
python3 -m http.server 4173
```

接著在瀏覽器開啟 <http://localhost:4173>。

> 首次開啟時需要網路連線載入 A-Frame CDN。

## 檔案結構

| 檔案 | 用途 |
| --- | --- |
| `index.html` | A-Frame 場景、camera 與畫面上的說明介面。 |
| `app.js` | 以固定亂數種子建立球面星場、星等亮度映射與視角重設。 |
| `style.css` | 全螢幕夜空版面、標題、圖例與響應式樣式。 |

## 加入星座

背景星和星座星刻意分開管理。`app.js` 內的 `window.constellationStars` 是後續加入命名星星的位置：

```js
window.constellationStars = [
  {
    id: 'ori-betelgeuse',
    constellation: 'Orion',
    position: [0.1, 0.2, -0.44],
    magnitude: 0.4
  }
];
```

之後可依序加入各星座的主星、名稱標籤，並視需要加上可切換的連線；背景星場則維持不變。

## 技術

- [A-Frame 1.8.0](https://aframe.io/)
- Three.js（由 A-Frame 提供）
- 原生 HTML、CSS 與 JavaScript
