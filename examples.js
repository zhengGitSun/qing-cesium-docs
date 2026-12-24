/**
 * 在线示例数据：分类 + 示例（代码可在运行页中编辑并运行）
 */
window.EXAMPLE_NAV = [
    { group: '底图图层', items: ['tilelayer-gaode', 'tilelayer-gaode-image', 'tilelayer-tdt', 'tilelayer-arcgis', 'tilelayer-wms', 'tilelayer-wmts', 'tilelayer-image'] },
    { group: '三维地形', items: ['terrain-ion', 'terrain-arcgis'] },
    { group: '矢量图层', items: ['point', 'polyline', 'polygon', 'label', 'popup', 'cluster', 'heatmap', 'multipolygon'] },
    { group: '几何体', items: ['circle', 'rectangle', 'box', 'wall', 'stretchpolygon', 'ellipsoid'] },
    { group: '动态效果', items: ['water', 'flowline', 'track', 'flyline', 'radar', 'envelopeRadar'] },
    { group: '粒子特效', items: ['fire', 'fountain', 'cloud'] },
    { group: '三维分析', items: ['viewshed', 'inundation', 'limitheight', 'cutfill'] },
    { group: '场景控制', items: ['rotate', 'roamfly'] },
    { group: '地图控件', items: ['controls', 'eyemap'] },
    { group: '工具方法', items: ['draw', 'measure', 'keyboard', 'moveprimitive'] }
];

/* 示例卡片缩略图标（位于 docs/assets/） */
window.EXAMPLE_ICONS = {
    'tilelayer-gaode': 'thumbs/tile-vec.svg',
    'tilelayer-gaode-image': 'thumbs/tile-img.svg',
    'tilelayer-tdt': 'thumbs/tile-tdt.svg',
    'tilelayer-arcgis': 'thumbs/tile-arcgis.svg',
    'tilelayer-wms': 'thumbs/tile-wms.svg',
    'tilelayer-wmts': 'thumbs/tile-wmts.svg',
    'tilelayer-image': 'thumbs/tile-pic.svg',
    'terrain-ion': 'thumbs/terrain.svg',
    'terrain-arcgis': 'thumbs/terrain.svg',
    point: 'point.png',
    polyline: 'Polyline.png',
    polygon: 'Polygon.png',
    label: 'Marker.png',
    popup: 'poi-small.png',
    cluster: 'Marker-Select.png',
    heatmap: 'Circle-Select.png',
    multipolygon: 'Polygon-Select.png',
    circle: 'Circle.png',
    rectangle: 'Rectangle.png',
    box: 'Rectangle-Select.png',
    wall: 'Rectangle-Select.png',
    stretchpolygon: 'Polygon-Select.png',
    ellipsoid: 'Circle.png',
    water: 'water.png',
    flowline: 'PolylineArrow.png',
    track: 'arrow.png',
    flyline: 'DiagonalArrow.png',
    radar: 'Circle-Select.png',
    envelopeRadar: 'Circle-Select.png',
    fire: 'explot.png',
    fountain: 'poi-small.png',
    cloud: 'explot.png',
    viewshed: 'StraightArrow.png',
    inundation: 'water.png',
    limitheight: 'Rectangle-Select.png',
    cutfill: 'Polygon-Select.png',
    rotate: 'DiagonalArrow.png',
    roamfly: 'arrow.png',
    controls: '定位.png',
    eyemap: '定位.png',
    draw: 'PolylineArrow.png',
    measure: 'PolylineArrow.png',
    keyboard: 'StraightArrow.png',
    moveprimitive: 'StraightArrow.png'
};

window.EXAMPLES = {};

const E = (id, ex) => { window.EXAMPLES[id] = ex; };

/* ---------- 基础图层 ---------- */

E('point', {
    title: 'Point 点位与点击高亮',
    desc: '添加图片点位，点击高亮（全图唯一），监听 click / hover 事件。',
    code: `// 1. 创建地图 + 底图
const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.58, 45000], [0, -1.2, 0])

// 2. 添加点位（普通图标 person.png，点击高亮 person_active.png）
const point = new Point(
  [
    { position: [104.06, 30.66], id: 'p1', text: '成都', userData: { name: '成都' } },
    { position: [104.09, 30.48], id: 'p2', text: '天府新区' },
    { position: [104.14, 30.55], id: 'p3', text: '龙泉驿' }
  ],
  {
    image: './assets/person.png',
    highlightImage: './assets/person_active.png',
    width: 40, height: 40,
    label: { alwaysShow: true, font: '14px sans-serif', fillColor: '#fff', pixelOffset: [0, -32] }
  }
)
map.add(point)

// 4. 事件：点击高亮（全图唯一），悬停自动恢复
point.on('click', (res) => {
  console.log('点击点位:', res.id, res.userData)
  point.setHighlight(res.id)
})
point.on('hover', (res) => console.log('悬停:', res.id))`
});

E('polyline', {
    title: 'Polyline 折线',
    desc: '绘制贴地折线，调整颜色与线宽。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.62, 40000], [0, -1.2, 0])

const line = new Polyline(
  [{ position: [[104.05, 30.58], [104.09, 30.63], [104.13, 30.58]], id: 'l1', text: '巡检路线' }],
  { color: '#14EDF5', width: 6, clampToGround: true }
)
map.add(line)

// 显隐控制：line.show = false`
});

E('polygon', {
    title: 'Polygon 多边形拉伸',
    desc: '多边形填充与拉伸（extrudedHeight），支持 flyTo 定位。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.47, 30000], [0, -1.2, 0])

const polygon = new Polygon(
  [{ position: [[104.07, 30.46], [104.11, 30.46], [104.11, 30.49], [104.07, 30.49]], id: 'pg1' }],
  {
    color: 'rgba(0,255,50,0.35)',
    highlightColor: '#00ff32',
    clampToGround: false,
    extrudedHeight: 300
  }
)
map.add(polygon)
polygon.flyTo()`
});

E('label', {
    title: 'Label 文字标签',
    desc: '带背景的文字标签，可控制字体、颜色与像素偏移。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.58, 40000], [0, -1.2, 0])

const label = new Label(
  [
    { position: [104.06, 30.66], text: '春熙路' },
    { position: [104.09, 30.48], text: '天府新区' }
  ],
  {
    font: '22px sans-serif',
    fillColor: '#ffffff',
    outlineColor: '#003a70', outlineWidth: 2,
    showBackground: true,
    backgroundColor: 'rgba(0,60,120,0.7)',
    pixelOffset: [0, -16]
  }
)
map.add(label)`
});

E('popup', {
    title: 'Popup HTML 弹窗',
    desc: '弹窗 DOM 完全由你编写，点击点位在对应坐标弹出，Popup 让它跟随地图坐标移动。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.53, 30000], [0, -1.2, 0])

// 弹窗 DOM（内容由你自由编写）
const popEl = document.createElement('div')
popEl.id = 'pop'
popEl.className = 'run-temp-dom'
popEl.style.cssText = 'position:fixed;z-index:10;display:none;background:#fff;color:#333;padding:8px 12px;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.3);font-size:14px;line-height:1.6;'
popEl.innerHTML = '<b>天府新区</b><br/>一个 HTML 弹窗'
document.body.appendChild(popEl)

const pop = new Popup([104.09, 30.48], {
  containerId: 'pop',
  pixelOffset: [12, -10],
  autoHide: true
})
map.add(pop)
pop.setVisible(false)   // 初始隐藏，点击点位后弹出

// 添加点位，点击弹出弹窗
const point = new Point(
  [
    { position: [104.09, 30.48], id: 'p1', text: '天府新区' },
    { position: [104.07, 30.58], id: 'p2', text: '青羊区' }
  ],
  { image: './assets/person.png', width: 36, height: 36 }
)
map.add(point)

point.on('click', (res) => {
  pop.setPosition(res.data.position)   // 弹窗显示在点位坐标
  pop.setVisible(true)
})
// 点击空白处关闭
map.on('click', () => pop.setVisible(false))`
});

/* ---------- 几何扩展 ---------- */

E('circle', {
    title: 'Circle 圆 / 椭圆',
    desc: '贴地圆与椭圆（radius 传数组），支持拉伸。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.53, 40000], [0, -1.2, 0])

// 圆
const circle = new Circle(
  [{ position: [104.093, 30.479], id: 'c1', text: '圆形' }],
  { radius: 3000, color: 'rgba(255,0,0,0.5)', clampToGround: true }
)
map.add(circle)

// 椭圆（数组 = [长半径, 短半径]）
const ellipse = new Circle(
  [{ position: [104.14, 30.58], id: 'c2' }],
  { radius: [6000, 3000], color: 'rgba(0,180,255,0.5)' }
)
map.add(ellipse)

circle.flyTo()`
});

E('rectangle', {
    title: 'Rectangle 矩形',
    desc: '用西南角、东北角两点定义矩形，支持贴地与拉伸。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.48, 30000], [0, -1.2, 0])

const rect = new Rectangle(
  [{ positions: [[104.05, 30.44], [104.12, 30.52]], id: 'r1', text: '管控区' }],
  { color: 'rgba(0,180,255,0.4)', outlineColor: '#00b4ff', clampToGround: false, extrudedHeight: 200 }
)
map.add(rect)`
});

E('box', {
    title: 'Box 立方体',
    desc: '中心点 + 尺寸（米）绘制立方体，底面自动贴在高度上。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.096, 30.478, 4000], [0, -1.0, 0])

const box = new Box(
  [
    { position: [104.093, 30.479, 0], dimensions: [400, 400, 800], id: 'b1' },
    { position: [104.10, 30.485, 0], dimensions: [300, 300, 400], id: 'b2' }
  ],
  { color: 'rgba(0,180,255,0.6)', outlineColor: '#00b4ff' }
)
map.add(box)`
});

E('wall', {
    title: 'Wall 墙体',
    desc: '沿坐标串拉起墙体，常用于边界、光墙效果。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.095, 30.47, 8000], [0, -1.0, 0])

const wall = new Wall(
  [{ position: [[104.08, 30.46], [104.11, 30.46], [104.11, 30.49], [104.08, 30.49], [104.08, 30.46]], id: 'w1' }],
  { color: 'rgba(255,100,0,0.7)', height: 2000 }
)
map.add(wall)`
});

E('stretchpolygon', {
    title: 'StretchPolygon 拉伸体高亮',
    desc: '单个拉伸体对象，支持整体高亮（全图唯一）。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.092, 30.478, 5000], [0, -1.0, 0])

const sp = new StretchPolygon({
  position: [[104.09, 30.48], [104.095, 30.48], [104.095, 30.484], [104.09, 30.484]],
  extrudedHeight: 500,
  color: 'rgba(0,180,255,0.6)',
  highlightColor: 'rgba(255,255,0,0.6)'
})
map.add(sp)
sp.flyTo()

// 高亮（全图唯一：其他图层的高亮会被自动清除）
sp.highlight(true)
// 取消：sp.highlight(false)`
});

/* ---------- 动态可视化 ---------- */

E('water', {
    title: 'Water 水面',
    desc: '半透明水面材质，用于湖泊、河流等水域可视化。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.095, 30.575, 25000], [0, -1.3, 0])

const water = new Water(
  [{ position: [[104.06, 30.60], [104.13, 30.60], [104.14, 30.55], [104.05, 30.55]], id: 'water1' }],
  { color: 'rgba(0,150,240,1)', frequency: 180, animationSpeed: 0.05, amplitude: 18, specularIntensity: 1.2 }
)
map.add(water)`
});

E('flowline', {
    title: 'Flowline 流光线',
    desc: '发光流动的路线，通过周期调整 glowPower 实现流光。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.61, 40000], [0, -1.2, 0])

const flow = new Flowline(
  [
    { position: [[104.05, 30.56, 10], [104.09, 30.62, 10], [104.13, 30.56, 10]], id: 'f1' },
    { position: [[104.05, 30.66, 10], [104.09, 30.63, 10], [104.13, 30.66, 10]], id: 'f2' }
  ],
  { color: '#14EDF5', width: 8, animationSpeed: 1 }
)
map.add(flow)`
});

E('track', {
    title: 'Track 轨迹回放',
    desc: '按 speed（米/秒）沿路径移动图标，支持循环与相机跟随。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.575, 15000], [0, -1.2, 0])

const track = new Track({
  path: [[104.05, 30.55], [104.08, 30.60], [104.12, 30.62], [104.13, 30.57]],
  image: './assets/arrow.png',
  imageWidth: 32, imageHeight: 32,
  speed: 600,        // 米/秒（一圈约 1 分钟）
  isAgain: true,     // 循环播放
  isFly: false,      // 改为 true 可让相机跟随
  color: 'rgba(255,255,0,1)',
  lineWidth: 6
})
map.add(track)
track.start()

track.on('complete', () => console.log('一轮播放完成'))
// track.pause(true) 暂停 / track.pause(false) 继续 / track.stop() 停止`
});

E('heatmap', {
    title: 'HeatMap 热力图',
    desc: '纯 Canvas2D 实现，数据点加权渲染成渐变热力贴图。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.10, 30.49, 30000], [0, -1.3, 0])

// 模拟 60 个热力点
const points = Array.from({ length: 60 }, () => ({
  x: 104.06 + Math.random() * 0.08,
  y: 30.45 + Math.random() * 0.08,
  value: Math.round(Math.random() * 100)
}))

const heat = new HeatMap(points, { radius: 30, max: 100 })
map.add(heat)`
});

E('cluster', {
    title: 'Cluster 点位聚合',
    desc: '相机变化时按屏幕像素距离聚合相邻点位，数字图标显示计数；未聚合的单点显示独立图标，聚合点与单点支持不同点击事件。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.48, 25000], [0, -1.3, 0])

const cluster = new Cluster(
  Array.from({ length: 200 }, (_, i) => ({
    position: [104.06 + Math.random() * 0.06, 30.45 + Math.random() * 0.06],
    id: 'c' + i
  })),
  {
    clusterRadius: 45,
    image: './assets/person.png',   // 未聚合的单点显示的图标
    width: 30, height: 30
  }
)
map.add(cluster)

// 点击聚合点（如弹出聚合列表）
cluster.on('clusterclick', (res) => {
  console.log('聚合点点击，共', res.count, '个点位：', res.items)
})
// 点击单点（如弹出详情弹窗）
cluster.on('pointclick', (res) => {
  console.log('单点点击：', res.id, res.userData)
})
// 两者都会触发 cluster.on('click', res)，res.isCluster 区分类型

// 缩放地图观察聚合变化；cluster.refresh() 可手动重新聚合`
});

/* ---------- 特效 ---------- */

E('flyline', {
    title: 'Flyline 飞线',
    desc: '两点之间的贝塞尔弧形飞线，流动动画。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.10, 30.56, 60000], [0, -1.3, 0])

const fly = new Flyline(
  [
    { position: [[104.00, 30.50], [104.15, 30.60]] },
    { position: [[104.20, 30.45], [104.15, 30.60]] },
    { position: [[104.02, 30.66], [104.15, 30.60]] }
  ],
  { color: '#09f', width: 8, height: 8000, speed: 0.15 }
)
map.add(fly)`
});

E('radar', {
    title: 'Radar 雷达扫描',
    desc: '椭圆几何 + 扫描材质的雷达效果，支持贴地。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.458, 12000], [0, -1.2, 0])

const radar = new Radar(
  [{ position: [104.093, 30.479, 0] }],
  { radius: 4000, color: '#ff0077', speed: 90, isGround: true }
)
map.add(radar)`
});

E('fire', {
    title: 'Fire 火焰粒子',
    desc: 'Cesium ParticleSystem + 锥形发射器实现的火焰特效。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.474, 1500], [0, -0.9, 0])

const fire = new Fire(
  [{ position: [104.093, 30.479, 0] }],
  { particleSize: 100, endScale: 4 }
)
map.add(fire)`
});

E('fountain', {
    title: 'Fountain 喷泉粒子',
    desc: '圆形发射器 + 重力模拟的喷泉特效。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.4765, 900], [0, -0.8, 0])

const fountain = new Fountain(
  [{ position: [104.093, 30.479, 0] }],
  { particleSize: 10, color: '#7fd4ff', emissionRate: 60 }
)
map.add(fountain)`
});

/* ---------- 分析 ---------- */

E('inundation', {
    title: 'InundationAnalysis 淹没分析',
    desc: '水面随时间推升高度，模拟淹没过程动画。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.09, 30.465, 15000], [0, -1.2, 0])

const flood = new InundationAnalysis({
  center: [104.09, 30.48],
  radius: 3000,          // 也可用 polygon: [[lon,lat], ...]
  startHeight: 0,
  endHeight: 120,
  duration: 12,
  color: '#1e90ff'
})
map.add(flood)`
});

E('limitheight', {
    title: 'LimitHeight 限高分析',
    desc: '垂直拉伸的半透明红色区域表示限高范围。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.095, 30.475, 4000], [0, -1.0, 0])

const lh = new LimitHeight({
  positions: [[104.08, 30.47], [104.11, 30.47], [104.11, 30.49], [104.08, 30.49]],
  height: 300
})
map.add(lh)`
});

/* ---------- 控件与交互 ---------- */

E('controls', {
    title: '常用控件组合',
    desc: 'Compass 指南针（可拖拽旋转）、Zoom 缩放按钮、DistanceLegend 比例尺。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])

// 指南针（rotation: true 开启拖拽旋转俯仰角）
map.add(new Compass({ position: { top: 20, right: 20 }, rotation: true }))
// 缩放按钮
map.add(new Zoom({ position: { bottom: 100, right: 20 } }))
// 比例尺
map.add(new DistanceLegend({ position: { bottom: 20, left: 20 } }))`
});

E('eyemap', {
    title: 'EyeMap 鹰眼图',
    desc: '右下角小尺寸缩略图，同步主视角。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])

map.add(new EyeMap({
  position: { right: 20, bottom: 20 },
  width: 220, height: 160
}))`
});

E('rotate', {
    title: 'Rotate 环绕旋转',
    desc: '相机绕目标点逐帧旋转，常用于展示场景。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.47, 6000], [0, -1.0, 0])

const rotate = new Rotate({
  position: [104.093, 30.479],
  height: 6000,
  speed: 0.3        // 度/帧
})
map.add(rotate)
rotate.start()

// rotate.stop() 暂停旋转`
});

E('draw', {
    title: 'Draw 绘制工具',
    desc: '支持点 / 线 / 多边形 / 矩形 / 圆绘制；线型可配（solid 实线 / dashed 虚线 / dotted 点线）；lineStyle / fillStyle / labelStyle 三组样式可自定义；构造第一个参数直接传 map 实例（也兼容 map.viewer）。左键加点、右键结束，矩形/圆两次点击完成。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 15000], [0, -1.2, 0])

// ---- 页面内工具条：切换绘制类型（挂到地图容器内，显示在地图可视区域） ----
const toolbar = document.createElement('div')
toolbar.className = 'run-temp-dom demo-toolbar'
toolbar.innerHTML = \`
  <button data-t="point">绘制点</button>
  <button data-t="line">绘制线</button>
  <button data-t="polygon">绘制面</button>
  <button data-t="rectangle">绘制矩形</button>
  <button data-t="circle">绘制圆</button>
  <select data-a="lineType">
    <option value="solid">实线</option>
    <option value="dashed">虚线</option>
    <option value="dotted">点线</option>
  </select>
  <button data-a="clear" class="danger">清除</button>
\`
document.getElementById('mapContainer').appendChild(toolbar)

let draw
let lineType = 'solid'
function startDraw(type) {
  draw && draw.destroy()
  draw = new Draw(map, {                    // 直接传 map 实例，也兼容传 map.viewer
    type,
    lineStyle: { color: '#4fd1ff', width: 3, lineType },   // 线颜色/宽度/线型
    fillStyle: { color: 'rgba(0,180,255,0.3)' },           // 面填充色
    labelStyle: { font: '14px sans-serif', fillColor: '#fff' }, // 实时长度/面积标签样式
    onFinish: (res) => {
      // res.positions 经纬度；line: res.distance；polygon/rectangle/circle: res.area；circle: res.radius
      console.log('绘制完成:', res)
    }
  })
  draw.start()
}

toolbar.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.a === 'clear') {
      draw && draw.clear()
      return
    }
    toolbar.querySelectorAll('[data-t]').forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    startDraw(btn.dataset.t)
  })
})
toolbar.querySelector('[data-a="lineType"]').addEventListener('change', (e) => {
  lineType = e.target.value
  const active = toolbar.querySelector('[data-t].active')
  startDraw(active ? active.dataset.t : 'line')
})
startDraw('line')   // 默认绘制线（虚线效果切换下拉框查看）`
});

E('measure', {
    title: 'Measure 测量',
    desc: '工具条切换测距 / 测面，左键加点、右键结束，实时显示距离与面积标注。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 15000], [0, -1.2, 0])

const measure = new Measure(map, {          // 直接传 map 实例，也兼容传 map.viewer
  lineStyle: { color: '#4fd1ff', width: 3, lineType: 'solid' },
  fillColor: 'rgba(79,209,255,0.25)',
  labelStyle: { font: '14px sans-serif', fillColor: '#fff' },
  onFinish: (res) => {
    console.log(res.type, res.distance, res.area)
    // line: res.distance 总长（米）；area: res.area 面积（平方米）
  }
})

// ---- 页面内工具条（挂到地图容器内，显示在地图可视区域） ----
const toolbar = document.createElement('div')
toolbar.className = 'run-temp-dom demo-toolbar'
toolbar.innerHTML = \`
  <button data-t="line">测距离</button>
  <button data-t="area">测面积</button>
  <button data-a="clear" class="danger">清除</button>
\`
document.getElementById('mapContainer').appendChild(toolbar)

toolbar.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.a === 'clear') {
      measure.clear()
      return
    }
    toolbar.querySelectorAll('[data-t]').forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    btn.dataset.t === 'line' ? measure.measureLine() : measure.measureArea()
  })
})
measure.measureLine()   // 默认测距`
});

/* ---------- 补充示例 ---------- */

E('multipolygon', {
    title: 'MultiPolygon 多多边形',
    desc: '每个面可单独设置 height、extrudedHeight、color，支持按面 id 高亮（全图唯一）。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.10, 30.48, 12000], [0, -1.2, 0])

const mp = new MultiPolygon(
  [
    { position: [[104.09, 30.48], [104.095, 30.48], [104.095, 30.481]], height: 0, extrudedHeight: 100, id: 'mp1' },
    { position: [[104.10, 30.49], [104.105, 30.49], [104.105, 30.491]], color: 'rgba(255,0,0,0.5)', id: 'mp2' }
  ],
  { color: 'rgba(0,180,255,0.5)', highlightColor: '#00b4ff' }
)
map.add(mp)

// 点击面高亮（自动恢复上一个高亮）
mp.on('click', (res) => mp.setHighlight(res.id))`
});

E('ellipsoid', {
    title: 'Ellipsoid 椭球体',
    desc: '三轴半径定义球体，可控制时钟角 / 锥角范围做半球、扇形球。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.472, 3500], [0, -0.9, 0])

const sph = new Ellipsoid(
  [{ position: [104.093, 30.479, 100] }],
  { radii: [500, 500, 500], color: 'rgba(255,0,0,0.3)', materialType: 'Color' }
)
map.add(sph)`
});

E('cloud', {
    title: 'Cloud 云层粒子',
    desc: '粒子系统模拟的云雾效果。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.474, 2500], [0, -0.6, 0])

const cloud = new Cloud(
  [{ position: [104.093, 30.479, 200] }],
  { particleSize: 60, endScale: 12, emissionRate: 80 }
)
map.add(cloud)`
});

E('envelopeRadar', {
    title: 'EnvelopeRadar 包络雷达',
    desc: '双层椭圆包络 + 扫描动画，radius 传数组即双层包络。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.458, 12000], [0, -1.2, 0])

const radar = new EnvelopeRadar(
  [{ position: [104.093, 30.479, 50] }],
  { radius: [3000, 2000], color: 'rgba(255,80,80,0.4)', speed: 90 }
)
map.add(radar)`
});

E('viewshed', {
    title: 'Viewshed 可视域分析',
    desc: '以观察点为中心发射射线，绿色可见、红色遮挡。红色遮挡来自地形或 obstacles 虚拟障碍物（模拟建筑物）；无地形影像上默认全部可见。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.06, 30.66, 3500], [0, -1.0, 0])

// obstacles：虚拟建筑物（橙色柱体），遮挡其后方区域（红色）
// 接入真实地形后无需 obstacles，遮挡由地形高程自动计算
const vs = new Viewshed({
  center: [104.06, 30.66],
  radius: 1500,
  steps: 48, step: 24,
  height: 2,                       // 观察点离地高度（米）
  obstacles: [
    { position: [104.068, 30.666], radius: 180, height: 120 },
    { position: [104.052, 30.668], radius: 150, height: 90 }
  ]
})
map.add(vs)`
});

E('cutfill', {
    title: 'CutAndFill 挖填方分析',
    desc: '按设计高程对比地形，红色挖方、绿色填方（简化实现，无需真实地形）。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.065, 30.665, 3000], [0, -1.0, 0])

const cf = new CutAndFill({
  positions: [[104.06, 30.66], [104.07, 30.66], [104.07, 30.67], [104.06, 30.67]],
  designHeight: 500
})
map.add(cf)`
});

E('roamfly', {
    title: 'RoamFly 路径漫游',
    desc: '相机沿路径分段飞行，可控制俯仰角与循环。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.095, 30.485, 8000], [0, -1.0, 0])

const roam = new RoamFly({
  path: [[104.09, 30.48, 5000], [104.10, 30.49, 5000], [104.095, 30.485, 5000]],
  duration: 3,       // 每段秒数
  pitch: -20,        // 俯仰角（度）
  isLoop: true
})
map.add(roam)
roam.start()

roam.on('complete', () => console.log('漫游结束'))
// roam.stop() 停止漫游`
});

E('keyboard', {
    title: 'KeyBoardEvent 键盘漫游',
    desc: '方向键 / WASD 控制相机按步长移动，先点击地图获得焦点。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 5000], [0, -1.0, 0])

const k = new KeyBoardEvent({ step: 50 })   // 步长 50 米
map.add(k)`
});

E('moveprimitive', {
    title: 'MovePrimitive 实体拖拽',
    desc: '鼠标拖拽地图上的实体，实时回调经纬度坐标。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base', type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 15000], [0, -1.2, 0])

const move = new MovePrimitive({
  onMove: (coord) => console.log('移动中', coord),   // [lon, lat, h]
  onEnd: (coord) => console.log('结束', coord)
})
map.add(move)

move.enable()    // 开始监听拖拽
// move.disable() 停止监听`
});

/* ---------- 底图图层 ---------- */

E('tilelayer-gaode', {
    title: 'TileLayer 高德矢量底图',
    desc: 'XYZ 瓦片服务（url 类型），{1-4} 子域名模板自动分发到多台服务器，加载更快。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })

// 高德矢量底图（webrd = 矢量+路网+注记，style=8）
map.add(new TileLayer({
  name: 'gaode',
  type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])`
});

E('tilelayer-gaode-image', {
    title: 'TileLayer 高德影像叠加路网',
    desc: '影像底图（style=6）叠加路网注记（style=8），两个 TileLayer 叠加使用。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })

// 卫星影像
map.add(new TileLayer({
  name: 'img',
  type: 'url',
  url: 'https://webst0{1-4}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
  tilingSchemeType: 'webMercator'
}))

// 叠加路网与注记
map.add(new TileLayer({
  name: 'road',
  type: 'url',
  url: 'https://webst0{1-4}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}',
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])`
});

E('tilelayer-tdt', {
    title: 'TileLayer 天地图矢量底图',
    desc: '天地图 XYZ 服务（DataServer），需申请 tk 密钥；矢量底图叠加中文注记。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
const tk = '88fe123c6cd928d62b2a23c29ababc92'   // 天地图 tk，需到官网申请

// 矢量底图（T=vec_w 墨卡托 / vec_c 经纬度）
map.add(new TileLayer({
  name: 'tdt-vec',
  type: 'url',
  url: 'https://t{0-7}.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=' + tk,
  tilingSchemeType: 'webMercator'
}))

// 叠加中文注记（T=cva_w）
map.add(new TileLayer({
  name: 'tdt-cva',
  type: 'url',
  url: 'https://t{0-7}.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=' + tk,
  tilingSchemeType: 'webMercator'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])`
});

E('tilelayer-arcgis', {
    title: 'TileLayer ArcGIS 底图',
    desc: 'type: ArcGis 接 ArcGIS Server REST 地图服务（世界影像）。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })

map.add(new TileLayer({
  name: 'arcgis',
  type: 'ArcGis',
  url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])`
});

E('tilelayer-wms', {
    title: 'TileLayer WMS 服务',
    desc: 'type: WMS 接 OGC WMS 服务（示例为 Terrestris 公共 OSM WMS）。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })

map.add(new TileLayer({
  name: 'wms',
  type: 'WMS',
  url: 'https://ows.terrestris.de/osm/service',
  layers: 'OSM-WMS',
  srs: 'EPSG:4326'
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])`
});

E('tilelayer-wmts', {
    title: 'TileLayer 天地图 WMTS',
    desc: 'type: WMTS 接天地图 WMTS 服务（影像+注记），注意 format 需传 tiles、切片矩阵为 w。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
const tk = '88fe123c6cd928d62b2a23c29ababc92'

// 天地图影像 WMTS
map.add(new TileLayer({
  name: 'tdt-wmts-img',
  type: 'WMTS',
  url: 'https://t0.tianditu.gov.cn/img_w/wmts?tk=' + tk,
  layers: 'img',
  style: 'default',
  format: 'tiles',              // 天地图必须用 tiles
  tileMatrixSetID: 'w',         // 墨卡托为 w，经纬度为 c
  tilingSchemeType: 'webMercator',
  maximumLevel: 18
}))

// 叠加影像中文注记（layer=cia）
map.add(new TileLayer({
  name: 'tdt-wmts-cia',
  type: 'WMTS',
  url: 'https://t0.tianditu.gov.cn/cia_w/wmts?tk=' + tk,
  layers: 'cia',
  style: 'default',
  format: 'tiles',
  tileMatrixSetID: 'w',
  tilingSchemeType: 'webMercator',
  maximumLevel: 18
}))
map.setLocation([104.093, 30.479, 50000], [0, -1.2, 0])`
});

E('tilelayer-image', {
    title: 'TileLayer 单张图片底图',
    desc: 'type: image 把一张图片平铺到指定矩形范围，常用于小区平面图、园区图。',
    code: `const map = createMap({ id: 'mapContainer', tileType: 'none' })
map.add(new TileLayer({
  name: 'base',
  type: 'url',
  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
  tilingSchemeType: 'webMercator'
}))

// 把一张图片贴到 [西, 南, 东, 北] 矩形范围
map.add(new TileLayer({
  name: 'pic',
  type: 'image',
  url: './assets/water.png',
  rectangle: [104.05, 30.44, 104.15, 30.55]
}))
map.setLocation([104.10, 30.50, 60000], [0, -1.2, 0])`
});

/* ---------- 三维地形 ---------- */

E('terrain-ion', {
    title: '地形 Cesium ion 全球地形',
    desc: 'Cesium World Terrain（asset 1），需 ion token；token 存放在 tokens.js（不展示在代码里），通过 window.DOCS_TOKENS.ion 获取。',
    code: `// 运行环境已内置原生 Cesium（也可 const Cesium = (await import('cesium')).default）
// token 保存在 docs/tokens.js，不在页面代码中明文展示
const ionToken = window.DOCS_TOKENS.ion

// Cesium World Terrain（asset id = 1），注意选项键是 accessToken（不是 token）
const terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl(
  Cesium.IonResource.fromAssetId(1, { accessToken: ionToken })
)

const map = createMap({ id: 'mapContainer', tileType: 'none', terrainProvider })

// 叠加高德底图，方便观察地形起伏
map.add(new TileLayer({
  name: 'gaode',
  type: 'url',
  url: 'https://webst0{1-4}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
  tilingSchemeType: 'webMercator'
}))
// 视角：四川龙门山区域（山地起伏明显）
map.setLocation([103.85, 31.35, 30000], [0, -0.9, 0])`
});

E('terrain-arcgis', {
    title: '地形 ArcGIS 全球高程',
    desc: 'ArcGIS WorldElevation3D（TopoBathy3D），无需 token，国内可直连。',
    code: `// 运行环境已内置原生 Cesium（Cesium.ArcGISTiledElevationTerrainProvider）

// ArcGIS 全球高程服务（陆地+海底地形）
const terrainProvider = await Cesium.ArcGISTiledElevationTerrainProvider.fromUrl(
  'https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/TopoBathy3D/ImageServer'
)

const map = createMap({ id: 'mapContainer', tileType: 'none', terrainProvider })

map.add(new TileLayer({
  name: 'gaode',
  type: 'url',
  url: 'https://webst0{1-4}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
  tilingSchemeType: 'webMercator'
}))
// 视角：四川龙门山区域（山地起伏明显）
map.setLocation([103.85, 31.35, 30000], [0, -0.9, 0])`
});
