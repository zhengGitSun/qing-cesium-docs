/**
 * 文档数据（一）：使用说明 / 核心 / 底图 / 基础图层
 */
window.DOCS_NAV = [
    { group: '使用说明', items: ['start', 'highlight'] },
    { group: '核心', items: ['map', 'layer', 'event'] },
    { group: '底图图层', items: ['tilelayer'] },
    { group: '基础图层', items: ['point', 'polyline', 'polygon', 'label', 'popup', 'model', 'tileset', 'unitywebgl'] }
];

window.DOCS_PAGES = {};

/* ============ 快速开始 ============ */
window.DOCS_PAGES['start'] = {
    title: '快速开始',
    desc: 'qing-cesium 是基于 Cesium 原生 API 封装的友好地图方法包，统一的图层生命周期设计（init / destroy）与事件分发模式。用最少的代码完成 Cesium 二三维地图开发。',
    blocks: [
        { type: 'h2', text: '安装' },
        { type: 'code', code: `npm install qing-cesium\n# 或\npnpm add qing-cesium` },
        { type: 'note', html: '自 <code>v0.2.0</code> 起 <code>cesium</code> 已作为内嵌 dependency 一起安装，无需再单独安装 cesium。EChartsLayer 为可选功能，使用前需自行安装 <code>echarts</code>。' },
        { type: 'h2', text: '创建地图' },
        { type: 'p', html: '推荐 Vite 项目配合 <code>vite-plugin-cesium</code> 使用（处理 Cesium 静态资源与 CSS）。' },
        { type: 'code', code: `import { createMap, TileLayer, Point } from 'qing-cesium'\nimport 'cesium/Build/Cesium/Widgets/widgets.css'\n\n// 1. 创建地图\nconst map = createMap({\n  id: 'mapContainer',        // 容器 id 或 DOM 元素\n  tileType: 'none',          // 不加载默认底图\n  sceneMode: '3D'\n})\n\n// 2. 添加底图\nmap.add(new TileLayer({\n  name: 'base',\n  type: 'url',\n  url: 'https://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',\n  tilingSchemeType: 'webMercator'\n}))\n\n// 3. 飞到初始视角（经纬度+高度，hpr 为弧度）\nmap.setLocation([104.093, 30.479, 23794], [6.266, -0.806, 0])\n\n// 4. 添加点位\nconst point = map.add(new Point(\n  [{ position: [104.06, 30.66, 0], id: 'p1', text: '成都' }],\n  { image: './assets/point.png', width: 50, height: 50 }\n))\n\n// 5. 监听事件（地图级 / 图层级）\nmap.on('click', (e) => console.log('点击坐标：', e.position))\npoint.on('click', (e) => {\n  console.log('点位点击：', e.id, e.userData)\n  point.setHighlight(e.id)   // 高亮（全图唯一）\n})` },
        { type: 'h2', text: '核心约定' },
        { type: 'ul', items: [
            '所有图层统一用 <code>map.add(layer) / map.remove(layer)</code> 管理生命周期（触发 <code>init / destroy</code>）',
            '坐标统一使用 <b>经纬度 + 度</b>（不使用弧度），仅相机 <code>hpr</code> 用弧度',
            '颜色统一使用 CSS 颜色字符串（<code>#rrggbb</code> / <code>rgba()</code>）',
            '所有图层类继承 <code>EventDispatcher</code>，通过 <code>on / off / emit</code> 收发事件',
            '<b>高亮唯一性</b>：Point / MultiPolygon / StretchPolygon 的高亮在全图同一时刻只有一个，见 <a href="#/apiDetail/highlight">高亮说明</a>'
        ] },
        { type: 'h2', text: '图层全景' },
        { type: 'p', html: '库内共 35+ 图层类，按用途分为以下几类（点击进入对应 API 页）：' },
        { type: 'table', headers: ['分类', '图层'], rows: [
            ['底图', 'TileLayer'],
            ['基础', 'Point、Polyline、Polygon、Label、Popup、Model、Tileset、UnityWebGL'],
            ['几何扩展', 'Circle、Rectangle、Box、Wall、StretchPolygon'],
            ['动态/可视化', 'Water、MultiPolygon、Flowline、Track、Rotate、RoamFly、HeatMap、Cluster'],
            ['特效', 'Flyline、Radar、Ellipsoid、Fire、Fountain、Cloud'],
            ['分析', 'Viewshed、InundationAnalysis、CutAndFill、LimitHeight'],
            ['控件', 'Compass、Zoom、DistanceLegend、EyeMap'],
            ['高级扩展', 'EChartsLayer、S3MTiles、ViewshedShadow、EnvelopeRadar'],
            ['工具', 'Draw、MovePrimitive、KeyBoardEvent、工具函数']
        ] }
    ]
};

/* ============ 高亮说明 ============ */
window.DOCS_PAGES['highlight'] = {
    title: '高亮（全图唯一）',
    desc: 'Point、MultiPolygon、StretchPolygon 支持高亮。内部通过全局高亮管理器（HighlightManager）约束：同一时刻整个地图只保留一个高亮对象，再次高亮会自动清除上一次的高亮 —— 即使上一次发生在其他图层实例上。',
    blocks: [
        { type: 'h2', text: '带高亮能力的类' },
        { type: 'table', headers: ['类', '方法', '签名', '说明'], rows: [
            ['Point', 'setHighlight', '<code>setHighlight(id: string, highlight? = true)</code>', '按点位 id 高亮/取消，高亮图取 <code>style.highlightImage</code>'],
            ['MultiPolygon', 'setHighlight', '<code>setHighlight(id: string, color?)</code>', '按面 id 高亮，颜色默认取 <code>style.highlightColor</code>'],
            ['StretchPolygon', 'highlight', '<code>highlight(v? = true)</code>', '整体高亮/取消（单对象图层）']
        ] },
        { type: 'h2', text: '行为规则' },
        { type: 'ul', items: [
            '调用任一图层的高亮时，自动恢复上一个高亮对象（换回原图/原色），并登记本次高亮',
            '在同一图层内连续切换高亮对象，同样是"一次只有一个"',
            '取消高亮：<code>Point.setHighlight(id, false)</code>、<code>StretchPolygon.highlight(false)</code>；MultiPolygon 高亮切换后自动恢复，无需手动取消',
            '<code>map.remove(layer)</code> / <code>layer.destroy()</code> / 删除正处于高亮的点位或面时，会自动释放高亮登记',
            'Point 的 <code>hover</code> 事件内部也会走同一约束：鼠标悬停高亮一个点，移开后自动恢复'
        ] },
        { type: 'h2', text: '跨图层唯一示例' },
        { type: 'code', code: `const point = map.add(new Point(\n  [{ position: [104.06, 30.66, 0], id: 'p1' }],\n  { image: './assets/point.png', highlightImage: './assets/point-hover.png' }\n))\nconst stretch = map.add(new StretchPolygon({\n  position: [[104.09, 30.48], [104.095, 30.48], [104.095, 30.481]],\n  extrudedHeight: 200,\n  color: 'rgba(0,180,255,0.6)',\n  highlightColor: 'rgba(255,255,0,0.6)'\n}))\n\n// 高亮点位 → 拉伸体的高亮自动被清除（如果它正高亮）\npoint.setHighlight('p1')\n\n// 高亮拉伸体 → 点位 p1 自动恢复普通图\nstretch.highlight(true)\n\n// 取消拉伸体高亮\nstretch.highlight(false)` },
        { type: 'note', html: '实现位置：<code>src/core/HighlightManager.ts</code>（模块级单例，<code>claimHighlight / releaseHighlight</code>），如需扩展自定义图层的高亮，也可以直接复用这两个函数。' }
    ]
};

/* ============ Map ============ */
window.DOCS_PAGES['map'] = {
    title: 'Map 地图',
    desc: '地图类，封装 Cesium.Viewer，提供图层生命周期管理、事件分发、相机控制。推荐使用工厂函数 createMap 创建。',
    blocks: [
        { type: 'h2', text: '创建地图' },
        { type: 'code', code: `import { createMap } from 'qing-cesium'\n\nconst map = createMap({ id: 'mapContainer', tileType: 'none' })\n// 等价于\nimport { Map } from 'qing-cesium'\nconst map2 = new Map({ id: 'mapContainer', tileType: 'none' })` },
        { type: 'h2', text: '构造参数 CreateMapOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['id', '<code>string | HTMLElement</code>', '—', '地图容器 DOM，必填'],
            ['tileUrl', '<code>string</code>', '—', '默认底图 url（兼容旧版，推荐用 TileLayer 类）'],
            ['tileType', "<code>'url' | 'none'</code>", "<code>'none'</code>", "底图类型；'none' 不加载底图"],
            ['terrainProvider', '<code>TerrainProvider</code>', '—', '地形 provider'],
            ['maxHeight / minHeight', '<code>number</code>', '—', '相机高度限制'],
            ['sceneMode', "<code>'3D' | '2D' | 'Columbus'</code>", "<code>'3D'</code>", '场景模式'],
            ['contextOptions', '<code>any</code>', '—', 'WebGL context 配置'],
            ['showDefaultBaseLayer', '<code>boolean</code>', '<code>false</code>', '是否加载 Cesium 默认底图']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['add', '<code>&lt;T extends Layer&gt;(layer: T) =&gt; T</code>', '添加图层，触发 layer.init(viewer, this)'],
            ['remove', '<code>(layer: Layer) =&gt; void</code>', '移除图层，触发 layer.destroy()'],
            ['removeAll', '<code>() =&gt; void</code>', '移除所有图层'],
            ['addTileLayer', '<code>(name, url, options?) =&gt; ImageryLayer</code>', '兼容旧 API，快速添加 UrlTemplate 底图'],
            ['setTileLayerVisible', '<code>(name, visible) =&gt; void</code>', '按名称切换底图显隐'],
            ['flyTo', '<code>(position, hpr?, duration?) =&gt; void</code>', '相机飞行（hpr 弧度）'],
            ['setLocation', '<code>(position, hpr?) =&gt; void</code>', '直接设置相机'],
            ['getCameraView', '<code>() =&gt; CameraView</code>', '获取当前视角 {position, hpr}'],
            ['flyToEntity', '<code>(entity, duration?) =&gt; Promise</code>', '飞行到 entity / 3DTileset'],
            ['on / off / emit', '<code>(type, listener)</code>', '事件分发（继承自 EventDispatcher）'],
            ['destroy', '<code>() =&gt; void</code>', '销毁地图与所有图层']
        ] },
        { type: 'h2', text: '地图事件' },
        { type: 'table', headers: ['事件', '回调参数', '说明'], rows: [
            ['click', '<code>{ position, cartesian }</code>', '左键点击'],
            ['rightClick', '<code>{ position, cartesian }</code>', '右键点击'],
            ['hover', '<code>{ position }</code>', '鼠标移动'],
            ['cameraChange', '<code>{ height, mapLevel }</code>', '相机变化']
        ] },
        { type: 'p', html: '属性：<code>map.viewer</code>（Cesium.Viewer 实例）、<code>map.layers</code>（图层集合）、<code>map.mapLevel</code>（粗略缩放级别）。' }
    ]
};

/* ============ Layer ============ */
window.DOCS_PAGES['layer'] = {
    title: 'Layer 图层基类',
    desc: '所有图层（Point / Polyline / Polygon / ... / 控件 / 工具）继承 Layer，统一生命周期：add 到 Map 时调用 init(viewer, map)，remove 时调用 destroy()。',
    blocks: [
        { type: 'code', code: `abstract class Layer extends EventDispatcher {\n  protected viewer: Viewer | null   // init 后可用\n  protected map: Map | null         // init 后可用\n  abstract init(viewer: Viewer, map: Map): void  // 由 map.add 调用\n  abstract destroy(): void                       // 由 map.remove 调用\n  get show(): boolean\n  set show(v: boolean)              // 显隐控制（子类可覆写）\n}` },
        { type: 'h2', text: '子类约定' },
        { type: 'ul', items: [
            '构造时<b>不接触 viewer</b>，只保存 option 与深拷贝 data',
            '<code>init</code> 内创建 primitive/entity，挂到 <code>viewer.scene.primitives</code> 或 <code>viewer.entities</code>',
            '<code>destroy</code> 内移除 Cesium 资源、置空引用，避免内存泄漏',
            '<code>_markInited</code> / <code>_markDestroyed</code> 由子类主动调用以登记状态'
        ] },
        { type: 'h2', text: '自定义图层示例' },
        { type: 'code', code: `import { Layer } from 'qing-cesium'\n\nclass MyLayer extends Layer {\n  init(viewer, map) {\n    this._markInited(viewer, map)\n    // ...创建 Cesium 对象并挂到 viewer\n  }\n  destroy() {\n    // ...移除 Cesium 对象\n    this._markDestroyed()\n  }\n}\nmap.add(new MyLayer())` }
    ]
};

/* ============ EventDispatcher ============ */
window.DOCS_PAGES['event'] = {
    title: 'EventDispatcher 事件',
    desc: '事件总线。Map 与所有图层类继承此类，监听器用 key 标识，便于精确移除。',
    blocks: [
        { type: 'h2', text: 'API' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['on / addEventListener', '<code>(type, listener, key?) =&gt; string</code>', '添加监听，返回 key（不传自动生成）'],
            ['off / removeEventListener', '<code>(type?, key?) =&gt; void</code>', '移除监听；不传 type 清空全部，不传 key 清空该 type'],
            ['emit', '<code>(type, data?) =&gt; void</code>', '触发事件'],
            ['hasEventListener', '<code>(type, key?) =&gt; boolean</code>', '是否有监听']
        ] },
        { type: 'code', code: `const point = map.add(new Point(data, style))\n\n// 监听（返回 key）\nconst key = point.on('click', (res) => {\n  console.log(res.id, res.data, res.userData)\n})\n\n// 精确移除\npoint.off('click', key)\n// 移除该事件全部监听\npoint.off('click')` }
    ]
};

/* ============ TileLayer ============ */
window.DOCS_PAGES['tilelayer'] = {
    title: 'TileLayer 底图图层',
    desc: '多类型瓦片底图，支持 4+1 种 provider：url（xyz 模板）/ WMTS / WMS / image（单张图）/ ArcGis。',
    blocks: [
        { type: 'code', code: `map.add(new TileLayer({\n  name: 'tianditu-img',\n  type: 'WMTS',\n  url: 'https://t0.tianditu.gov.cn/img_w/wmts?tk=YOUR_TOKEN',\n  layers: 'img',\n  tileMatrixSetID: 'w',\n  tilingSchemeType: 'webMercator'\n}))` },
        { type: 'h2', text: '构造参数 TileLayerOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['type', "<code>'url' | 'WMS' | 'WMTS' | 'image' | 'ArcGis'</code>", "<code>'url'</code>", '底图类型'],
            ['url', '<code>string</code>', '—', '底图 url 或服务地址，必填'],
            ['name', '<code>string</code>', '—', '名称，用于 setTileLayerVisible'],
            ['show', '<code>boolean</code>', '<code>true</code>', '是否显示'],
            ['alpha', '<code>number</code>', '<code>1</code>', '透明度 0~1'],
            ['brightness / contrast / hue / saturation', '<code>number</code>', '<code>1 / 1 / 0 / 1</code>', '颜色调整'],
            ['tilingSchemeType', "<code>'geographic' | 'webMercator'</code>", "<code>'geographic'</code>", '切片方案'],
            ['rectangle', '<code>[w, s, e, n]</code>', '—', '限制范围（度）'],
            ['minimumLevel / maximumLevel', '<code>number</code>', '<code>0 / —</code>', '层级范围'],
            ['customTags', '<code>Record&lt;string, fn&gt;</code>', '—', '自定义 url 标签'],
            ['layers', '<code>string</code>', "<code>'0'</code>", 'WMS/WMTS 图层名'],
            ['srs', '<code>string</code>', '—', 'WMS srs'],
            ['style', '<code>string</code>', "<code>'default'</code>", 'WMTS style'],
            ['tileMatrixSetID', '<code>string</code>', "<code>'GoogleMapsCompatible'</code>", 'WMTS 瓦片矩阵 ID'],
            ['tileMatrixLabels', '<code>string[]</code>', "<code>['0'..'19']</code>", 'WMTS 瓦片矩阵标签'],
            ['tileWidth / tileHeight', '<code>number</code>', '<code>256</code>', 'image 类型瓦片大小'],
            ['token', '<code>string</code>', '—', 'ArcGis token'],
            ['dynamicLayers', '<code>any[]</code>', '—', 'ArcGis 动态图层'],
            ['index', '<code>number</code>', '—', '在 imageryLayers 中的位置']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['setAlpha(v)', '设置透明度'],
            ['raiseToTop()', '提升到底图顶层'],
            ['lowerToBottom()', '降低到底图底层'],
            ['getNativeLayer()', '获取内部 ImageryLayer']
        ] },
        { type: 'note', html: '<b>url 模板</b>支持 <code>{x}/{y}/{z}</code> 与 <code>{1-4}</code> 子域写法；ArcGis 类型简化为按 xyz 模板拉取。' }
    ]
};

/* ============ Point ============ */
window.DOCS_PAGES['point'] = {
    title: 'Point 点位',
    desc: '点位图层（Billboard 集合），支持图片点位、文字标签、点击/右键/悬停事件与高亮。',
    blocks: [
        { type: 'code', code: `const point = new Point(\n  [{ position: [104.58, 30.69], id: 'p1', userData: { name: '示例' } }],\n  { image: './assets/point.png', width: 50, height: 50,\n    highlightImage: './assets/point-hover.png' }\n)\nmap.add(point)\n\npoint.on('click', (res) => {\n  console.log('点击', res.id, res.data)\n  point.setHighlight(res.id)        // 高亮（全图唯一）\n})\npoint.on('hover', (res) => console.log('悬停', res.id))\n\npoint.setHighlight('p1', false)     // 取消高亮\npoint.move('p1', [104.60, 30.70])   // 移动点位\npoint.addPoint({ position: [104.61, 30.71], id: 'p2' })\npoint.removePoint('p2')` },
        { type: 'h2', text: '数据 PointItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '经纬度 + 高度（可选），必填'],
            ['id', '<code>string</code>', '自动生成', '点位 id'],
            ['userData', '<code>any</code>', '—', '自定义数据'],
            ['text', '<code>string</code>', '—', '文字标签']
        ] },
        { type: 'h2', text: '样式 PointStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['image', '<code>string</code>', "<code>''</code>", '普通状态图片 url'],
            ['highlightImage', '<code>string</code>', '同 image', '高亮状态图片 url'],
            ['color', '<code>string</code>', "<code>'#ffffff'</code>", '着色（与图片叠加）'],
            ['width / height', '<code>number</code>', '—', '尺寸（px）'],
            ['scale', '<code>number</code>', '<code>1</code>', '缩放'],
            ['horizontalOrigin', "<code>'center' | 'left' | 'right'</code>", "<code>'center'</code>", '水平原点'],
            ['verticalOrigin', "<code>'top' | 'center' | 'bottom'</code>", "<code>'bottom'</code>", '垂直原点'],
            ['heightReference', "<code>'none' | 'clamp_to_ground' | 'relative_to_ground'</code>", "<code>'none'</code>", '高度参考'],
            ['blendOption', "<code>'opaque' | 'translucent' | 'opaque_and_translucent'</code>", "<code>'translucent'</code>", '混合模式（大量不透明点位可用 opaque 提升性能）'],
            ['disableDepthTestDistance', '<code>number</code>', '<code>0</code>', '禁用深度检测距离'],
            ['scaleByDistance', '<code>[near, nearValue, far, farValue]</code>', '—', '按距离缩放'],
            ['eyeOffset', '<code>[x, y, z]</code>', '<code>[0,0,0]</code>', '视口偏移'],
            ['label.alwaysShow / font / fillColor / outlineColor / pixelOffset / show', '<code>—</code>', '—', '内嵌文字标签配置']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['setHighlight', '<code>(id, highlight? = true)</code>', '设置/取消高亮（全图唯一，见 <a href="#/apiDetail/highlight">高亮说明</a>）'],
            ['move', '<code>(id, position)</code>', '移动点位'],
            ['getData', '<code>() =&gt; PointItem[]</code>', '获取点位原始数据'],
            ['addPoint', '<code>(item: PointItem)</code>', '新增点位'],
            ['removePoint', '<code>(id: string)</code>', '删除点位'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] },
        { type: 'h2', text: '事件' },
        { type: 'table', headers: ['事件', '回调参数', '说明'], rows: [
            ['click', '<code>{ id, data, userData }</code>', '左键点击点位'],
            ['rightClick', '<code>{ id, data, userData }</code>', '右键点击点位'],
            ['hover', '<code>{ id }</code>', '鼠标悬停点位（内部自动高亮，全图唯一）']
        ] }
    ]
};

/* ============ Polyline ============ */
window.DOCS_PAGES['polyline'] = {
    title: 'Polyline 折线',
    desc: '折线图层（基于 Cesium Entity API）。',
    blocks: [
        { type: 'code', code: `const line = new Polyline(\n  [{ position: [[104.58, 30.69], [104.60, 30.70]], id: 'l1' }],\n  { color: '#14EDF5', width: 5, clampToGround: true }\n)\nmap.add(line)\nline.show = false` },
        { type: 'h2', text: '数据 LineItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon, lat, h?], ...]</code>', '—', '坐标数组，必填'],
            ['id', '<code>string</code>', '自动生成', 'id'],
            ['userData', '<code>any</code>', '—', '自定义数据'],
            ['text', '<code>string</code>', '—', '文字标签']
        ] },
        { type: 'h2', text: '样式 LineStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'#14EDF5'</code>", '线颜色'],
            ['width', '<code>number</code>', '<code>5</code>', '线宽'],
            ['clampToGround', '<code>boolean</code>', '<code>true</code>', '是否贴地']
        ] }
    ]
};

/* ============ Polygon ============ */
window.DOCS_PAGES['polygon'] = {
    title: 'Polygon 多边形',
    desc: '多边形图层（基于 Cesium Entity API），支持单环 / 含洞多边形与拉伸。',
    blocks: [
        { type: 'code', code: `const polygon = new Polygon(\n  [{ position: [[104.58,30.69],[104.60,30.69],[104.60,30.70]], id: 'pg1' }],\n  { color: 'rgba(0,255,50,0.5)', highlightColor: '#00ff32',\n    clampToGround: false, extrudedHeight: 100 }\n)\nmap.add(polygon)\npolygon.flyTo()` },
        { type: 'h2', text: '数据 PolygonItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon,lat],...] 或 [外环, 洞环...]</code>', '—', '多边形坐标，支持含洞，必填'],
            ['id', '<code>string</code>', '自动生成', 'id'],
            ['userData', '<code>any</code>', '—', '自定义数据']
        ] },
        { type: 'h2', text: '样式 PolygonStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'rgba(0,255,50,0.5)'</code>", '填充色'],
            ['highlightColor', '<code>string</code>', '同 color', '描边色'],
            ['clampToGround', '<code>boolean</code>', '<code>true</code>', '是否贴地'],
            ['extrudedHeight', '<code>number</code>', '—', '拉伸高度']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['flyTo', '<code>(duration? = 1.5)</code>', '飞行到所有面'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] }
    ]
};

/* ============ Label ============ */
window.DOCS_PAGES['label'] = {
    title: 'Label 文字标签',
    desc: '文字标签图层（LabelCollection）。',
    blocks: [
        { type: 'code', code: `const label = new Label(\n  [{ position: [104.58, 30.69], text: '示例点' }],\n  { font: '20px sans-serif', fillColor: '#fff', pixelOffset: [0, -20] }\n)\nmap.add(label)` },
        { type: 'h2', text: '数据 LabelItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '坐标，必填'],
            ['text', '<code>string</code>', '—', '文字内容，必填'],
            ['id / userData', '<code>—</code>', '—', 'id 与自定义数据']
        ] },
        { type: 'h2', text: '样式 LabelStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['font', '<code>string</code>', "<code>'20px sans-serif'</code>", '字体'],
            ['fillColor', '<code>string</code>', "<code>'#ffffff'</code>", '填充色'],
            ['outlineColor / outlineWidth', '<code>string / number</code>', "<code>'#000000' / 1</code>", '描边'],
            ['showBackground', '<code>boolean</code>', '<code>false</code>', '显示背景'],
            ['backgroundColor', '<code>string</code>', "<code>'rgba(0,0,0,0.5)'</code>", '背景色'],
            ['backgroundPadding', '<code>[number, number]</code>', '<code>[10, 6]</code>', '背景内边距'],
            ['pixelOffset', '<code>[number, number]</code>', '<code>[0, 0]</code>', '像素偏移'],
            ['scale', '<code>number</code>', '<code>1</code>', '缩放'],
            ['horizontalOrigin / verticalOrigin', '<code>—</code>', "<code>'center'</code>", '原点'],
            ['heightReference', "<code>'none' | 'clamp_to_ground' | 'relative_to_ground'</code>", "<code>'none'</code>", '高度参考']
        ] }
    ]
};

/* ============ Popup ============ */
window.DOCS_PAGES['popup'] = {
    title: 'Popup 弹窗',
    desc: 'HTML 弹窗图层：通过 postRender 监听让 DOM 跟随地图坐标。弹窗 DOM 由使用者提供（containerId），内容由使用者自由编写。',
    blocks: [
        { type: 'code', code: `// HTML 中先有弹窗元素\n// &lt;div id="pop"&gt;&lt;b&gt;Hello&lt;/b&gt;&lt;/div&gt;\n\nconst pop = new Popup([104.58, 30.69], {\n  containerId: 'pop',\n  pixelOffset: [10, -20],\n  autoHide: true\n})\nmap.add(pop)\n\npop.setPosition([104.60, 30.70])   // 更新位置\npop.setVisible(true)               // 显示弹窗\npop.setVisible(false)              // 隐藏弹窗` },
        { type: 'h2', text: '构造参数 PopupOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '弹窗锚点坐标（第一个参数），必填'],
            ['containerId', '<code>string</code>', '—', '弹窗 DOM 元素 id，必填'],
            ['pixelOffset', '<code>[number, number]</code>', '<code>[0, 0]</code>', '像素偏移'],
            ['autoHide', '<code>boolean</code>', '<code>true</code>', '是否在屏幕外自动隐藏']
        ] }
    ]
};

/* ============ Model ============ */
window.DOCS_PAGES['model'] = {
    title: 'Model glTF 模型',
    desc: 'glTF / glb 模型图层。',
    blocks: [
        { type: 'code', code: `const model = new Model({\n  url: './assets/box.gltf',\n  position: [104.58, 30.69, 100],\n  hpr: [0, 0, 0],           // 度\n  scale: 100,\n  minimumPixelSize: 64,\n  enableLighting: true\n})\nmap.add(model)` },
        { type: 'h2', text: '构造参数 ModelOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '—', 'glTF/glb 模型 url，必填'],
            ['position', '<code>[lon, lat, h?]</code>', '<code>[0,0,0]</code>', '经纬度 + 高度'],
            ['hpr', '<code>[heading, pitch, roll]</code>（度）', '<code>[0,0,0]</code>', '朝向'],
            ['scale', '<code>number</code>', '<code>1</code>', '缩放'],
            ['minimumPixelSize', '<code>number</code>', '<code>0</code>', '最小屏幕像素'],
            ['enableLighting', '<code>boolean</code>', '<code>false</code>', '是否启用光照']
        ] }
    ]
};

/* ============ Tileset ============ */
window.DOCS_PAGES['tileset'] = {
    title: 'Tileset 3D Tiles',
    desc: '加载 3D Tiles（.json / .tileset）服务，支持重定位、缩放、自动飞行。',
    blocks: [
        { type: 'code', code: `const tileset = new Tileset({\n  url: 'https://.../tileset.json',\n  maximumScreenSpaceError: 2,\n  position: [104.06, 30.66, 0],   // 重定位\n  hpr: [0, 0, 0],\n  scale: 1.5,\n  flyTo: true\n})\nmap.add(tileset)\n\ntileset.flyTo()                     // 手动飞行\ntileset.getNativeTileset()          // 获取内部 Cesium3DTileset` },
        { type: 'h2', text: '构造参数 TilesetOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '—', '3D Tiles 服务 url，必填'],
            ['show', '<code>boolean</code>', '<code>true</code>', '是否显示'],
            ['maximumScreenSpaceError', '<code>number</code>', '<code>2</code>', '最大屏幕空间误差（越大加载越快、精度越低）'],
            ['scale', '<code>number</code>', '<code>1</code>', '缩放系数'],
            ['flyTo', '<code>boolean</code>', '<code>false</code>', '加载完自动飞行定位'],
            ['position', '<code>[lon, lat, h?]</code>', '<code>[0,0,0]</code>', '重定位坐标'],
            ['hpr', '<code>[heading, pitch, roll]</code>（度）', '<code>[0,0,0]</code>', '朝向，与 position 一起使用']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['flyTo', '<code>(duration? = 3) =&gt; Promise</code>', '飞行定位到当前 tileset'],
            ['getNativeTileset', '<code>() =&gt; Cesium3DTileset | null</code>', '获取内部实例'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] }
    ]
};

/* ============ UnityWebGL ============ */
window.DOCS_PAGES['unitywebgl'] = {
    title: 'UnityWebGL Unity 嵌入',
    desc: '通过 iframe 嵌入 Unity WebGL Build，支持双向 postMessage 通信与相机同步。适用于 BIM / 工业控制场景。',
    blocks: [
        { type: 'code', code: `const unity = new UnityWebGL({\n  url: 'https://example.com/UnityBuild/index.html',\n  position: [104.06, 30.66, 0],\n  size: { w: 1280, h: 720 },\n  screenPosition: { left: 0, top: 0 },\n  onMessage: (data) =&gt; console.log('Unity 发来:', data),\n  syncCamera: true\n})\nmap.add(unity)\n\nunity.postMessage('FocusObject', { id: 'pump-1' })   // 向 Unity 发消息` },
        { type: 'h2', text: '构造参数 UnityWebGLOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '—', 'Unity WebGL Build 页面地址，必填'],
            ['position', '<code>[lon, lat, h?]</code>', '—', '锚定地图坐标'],
            ['size', '<code>{ w, h }</code>', '—', 'iframe 尺寸'],
            ['screenPosition', '<code>{ left, top }</code>', '—', '屏幕位置'],
            ['onMessage', '<code>(data) =&gt; void</code>', '—', '接收 Unity 消息回调'],
            ['syncCamera', '<code>boolean</code>', '—', '是否同步地图相机到 Unity']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['postMessage', '<code>(type: string, data? = {}) =&gt; void</code>', '向 Unity 发送消息'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] },
        { type: 'note', html: 'Unity C# 端监听：<code>Application.ExternalEval("window.addEventListener(\'message\', ...)")</code> 或在 jslib 中注册 message 监听。' }
    ]
};
