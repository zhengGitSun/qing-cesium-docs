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
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['id', '<code>string | HTMLElement</code>', '<b>是</b>', '—', '地图容器 id 或 DOM 元素'],
            ['tileUrl', '<code>string</code>', '否', '—', '默认底图 url（预留，当前实现未在构造中生效，推荐用 TileLayer 添加底图）'],
            ['tileType', "<code>'url' | 'none'</code>", '否', '—', '底图类型（预留，当前实现未在构造中生效；默认即不加载底图）'],
            ['terrainProvider', '<code>TerrainProvider</code>', '否', '—', '地形 provider'],
            ['maxHeight / minHeight', '<code>number</code>', '否', '—', '相机最大 / 最小高度限制（预留，当前实现未使用）'],
            ['sceneMode', "<code>'3D' | '2D' | 'Columbus'</code>", '否', "<code>'3D'</code>", '场景模式'],
            ['contextOptions', '<code>any</code>', '否', '—', 'WebGL context 配置'],
            ['showDefaultBaseLayer', '<code>boolean</code>', '否', '<code>false</code>', '是否加载 Cesium 默认底图（ion 影像，需先设置 Ion token）']
        ] },
        { type: 'note', html: '当前版本默认<b>不加载任何底图</b>，请通过 <code>map.add(new TileLayer(...))</code> 添加；仅当 <code>showDefaultBaseLayer: true</code> 时使用 Cesium ion 默认影像。' },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['add', '<code>&lt;T extends Layer&gt;(layer: T) =&gt; T</code>', '添加图层，触发 layer.init(viewer, this)'],
            ['remove', '<code>(layer: Layer) =&gt; void</code>', '移除图层，触发 layer.destroy()'],
            ['removeAll', '<code>() =&gt; void</code>', '移除并销毁所有图层'],
            ['addTileLayer', '<code>(name: string, url: string, options? = {}) =&gt; ImageryLayer</code>', '兼容旧 API，快速添加 UrlTemplate 底图，options 透传给 UrlTemplateImageryProvider'],
            ['setTileLayerVisible', '<code>(name: string, visible: boolean) =&gt; void</code>', '按名称切换底图显隐'],
            ['flyTo', '<code>(position: [number, number, number], hpr? = [0, 0, 0], duration? = 3) =&gt; void</code>', '相机飞行（经纬度 + 高度，hpr 为弧度）'],
            ['setLocation', '<code>(position: [number, number, number], hpr? = [0, 0, 0]) =&gt; void</code>', '直接设置相机（无飞行动画）'],
            ['getCameraView', '<code>() =&gt; CameraView</code>', '获取当前视角 { position, hpr }（hpr 弧度）'],
            ['flyToEntity', '<code>(entity: Entity | Cesium3DTileset, duration? = 3) =&gt; Promise&lt;any&gt;</code>', '飞行到 entity / 3DTileset'],
            ['on / off / emit', '<code>继承自 EventDispatcher</code>', '事件监听与分发，见 <a href="#/apiDetail/event">EventDispatcher</a>'],
            ['destroy', '<code>() =&gt; void</code>', '销毁地图与所有图层']
        ] },
        { type: 'h2', text: '地图事件' },
        { type: 'table', headers: ['事件', '回调参数', '说明'], rows: [
            ['click', '<code>{ position, cartesian }</code>', '左键点击；position 为画布像素坐标，cartesian 为椭球面坐标'],
            ['rightClick', '<code>{ position, cartesian }</code>', '右键点击，参数同 click'],
            ['hover', '<code>{ position }</code>', '鼠标移动（position 为画布像素坐标）'],
            ['cameraChange', '<code>{ height, mapLevel }</code>', '相机变化；mapLevel 为按相机高度粗略换算的层级（4~18）']
        ] },
        { type: 'p', html: '属性：<code>map.viewer</code>（Cesium.Viewer 实例）、<code>map.layers</code>（已添加的图层数组）、<code>map.mapLevel</code>（粗略缩放级别，随相机变化自动更新）。' }
    ]
};

/* ============ Layer ============ */
window.DOCS_PAGES['layer'] = {
    title: 'Layer 图层基类',
    desc: '所有图层（Point / Polyline / Polygon / ... / 控件 / 工具）继承 Layer，统一生命周期：add 到 Map 时调用 init(viewer, map)，remove 时调用 destroy()。',
    blocks: [
        { type: 'h2', text: '类结构' },
        { type: 'code', code: `abstract class Layer extends EventDispatcher {\n  protected viewer: Viewer | null   // init 后可用\n  protected map: Map | null         // init 后可用\n  protected _initialized: boolean   // 是否已初始化\n  protected _show: boolean          // 显隐状态\n  abstract init(viewer: Viewer, map: Map): void  // 由 map.add 调用\n  abstract destroy(): void                       // 由 map.remove 调用\n  get show(): boolean\n  set show(v: boolean)              // 显隐控制（默认实现，子类可覆写）\n}` },
        { type: 'h2', text: '实例方法（生命周期）' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['init', '<code>(viewer: Viewer, map: Map) =&gt; void</code>', '<b>抽象方法</b>，由 <code>map.add(layer)</code> 调用：创建 Cesium primitive / entity 并挂到 viewer'],
            ['destroy', '<code>() =&gt; void</code>', '<b>抽象方法</b>，由 <code>map.remove(layer)</code> 调用：释放 Cesium 资源、置空引用'],
            ['show', '<code>get / set (boolean)</code>', '显隐控制；基类默认实现仅记录状态，具体图层会覆写以同步 Cesium 对象'],
            ['_markInited', '<code>(viewer: Viewer, map: Map) =&gt; void</code>', '<code>protected</code>：登记 viewer / map 并标记已初始化，子类 init 内调用'],
            ['_markDestroyed', '<code>() =&gt; void</code>', '<code>protected</code>：清空全部事件监听、置空引用并标记已销毁，子类 destroy 内调用']
        ] },
        { type: 'h2', text: '子类约定' },
        { type: 'ul', items: [
            '构造时<b>不接触 viewer</b>，只保存 option 与深拷贝 data',
            '<code>init</code> 内创建 primitive/entity，挂到 <code>viewer.scene.primitives</code> 或 <code>viewer.entities</code>',
            '<code>destroy</code> 内移除 Cesium 资源、置空引用，避免内存泄漏',
            '<code>_markInited</code> / <code>_markDestroyed</code> 由子类主动调用以登记状态'
        ] },
        { type: 'h2', text: '自定义图层示例' },
        { type: 'code', code: `import { Layer } from 'qing-cesium'\n\nclass MyLayer extends Layer {\n  init(viewer, map) {\n    this._markInited(viewer, map)\n    // ...创建 Cesium 对象并挂到 viewer\n  }\n  destroy() {\n    // ...移除 Cesium 对象\n    this._markDestroyed()\n  }\n}\nmap.add(new MyLayer())` },
        { type: 'p', html: 'Layer 基类自身不派发事件，事件能力继承自 <a href="#/apiDetail/event">EventDispatcher</a>，具体事件见各图层页面的"事件"小节。' }
    ]
};

/* ============ EventDispatcher ============ */
window.DOCS_PAGES['event'] = {
    title: 'EventDispatcher 事件',
    desc: '事件总线。Map 与所有图层类继承此类，监听器用 key 标识，便于精确移除。',
    blocks: [
        { type: 'h2', text: 'API' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['on / addEventListener', '<code>(type: string, listener, key? = uuid) =&gt; string</code>', '添加监听，返回 key（不传自动生成；同一 key 重复注册只保留第一个）'],
            ['off / removeEventListener', '<code>(type?, key?) =&gt; void</code>', '移除监听；不传 type 清空全部，不传 key 清空该 type'],
            ['emit', '<code>(type: string, data?) =&gt; void</code>', '触发事件'],
            ['hasEventListener', '<code>(type: string, key?) =&gt; boolean</code>', '是否有监听']
        ] },
        { type: 'code', code: `const point = map.add(new Point(data, style))\n\n// 监听（返回 key）\nconst key = point.on('click', (res) => {\n  console.log(res.id, res.data, res.userData)\n})\n\n// 精确移除\npoint.off('click', key)\n// 移除该事件全部监听\npoint.off('click')` },
        { type: 'note', html: 'EventDispatcher 自身不定义具体事件；各页面"事件"小节列出的均为对应类 <code>emit</code> 出的事件，监听器签名统一为 <code>(data) =&gt; void</code>。' }
    ]
};

/* ============ TileLayer ============ */
window.DOCS_PAGES['tilelayer'] = {
    title: 'TileLayer 底图图层',
    desc: '多类型瓦片底图，支持 5 种 provider：url（xyz 模板）/ WMTS / WMS / image（单张图）/ ArcGis。',
    blocks: [
        { type: 'code', code: `map.add(new TileLayer({\n  name: 'tianditu-img',\n  type: 'WMTS',\n  url: 'https://t0.tianditu.gov.cn/img_w/wmts?tk=YOUR_TOKEN',\n  layers: 'img',\n  tileMatrixSetID: 'w',\n  tilingSchemeType: 'webMercator'\n}))` },
        { type: 'h2', text: '构造参数 TileLayerOption' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['type', "<code>'url' | 'WMS' | 'WMTS' | 'image' | 'ArcGis'</code>", '否', "<code>'url'</code>", '底图类型'],
            ['url', '<code>string</code>', '<b>是</b>', '—', '底图 url 模板或服务地址'],
            ['name', '<code>string</code>', '否', '自动生成', '名称（用于 <code>map.setTileLayerVisible</code>），不传为 <code>tile-时间戳</code>'],
            ['show', '<code>boolean</code>', '否', '<code>true</code>', '是否显示'],
            ['alpha', '<code>number</code>', '否', '<code>1</code>', '透明度 0~1'],
            ['brightness / contrast / hue / saturation', '<code>number</code>', '否', '<code>1 / 1 / 0 / 1</code>', '亮度 / 对比度 / 色调 / 饱和度'],
            ['tilingSchemeType', "<code>'geographic' | 'webMercator'</code>", '否', "<code>'geographic'</code>", '切片方案'],
            ['rectangle', '<code>[w, s, e, n]</code>', '否', '—', '限制范围（度）；image 类型不传时默认全球'],
            ['minimumLevel / maximumLevel', '<code>number</code>', '否', '<code>0 / —</code>', '层级范围'],
            ['customTags', '<code>Record&lt;string, (provider, x, y, level) =&gt; string&gt;</code>', '否', '—', '自定义 url 标签（url 类型）'],
            ['layers', '<code>string</code>', '否', "<code>'0'</code>", 'WMS / WMTS 图层名'],
            ['srs', '<code>string</code>', '否', '—', 'WMS srs 参数'],
            ['style', '<code>string</code>', '否', "<code>'default'</code>", 'WMTS style 参数'],
            ['format', '<code>string</code>', '否', "<code>'image/png'</code>", 'WMTS 图片格式（天地图需传 <code>\'tiles\'</code>）'],
            ['tileMatrixSetID', '<code>string</code>', '否', "<code>'GoogleMapsCompatible'</code>", 'WMTS 瓦片矩阵 ID'],
            ['tileMatrixLabels', '<code>string[]</code>', '否', '—', 'WMTS 瓦片矩阵标签'],
            ['custom', '<code>Record&lt;string, any&gt;</code>', '否', '—', 'WMTS 自定义参数'],
            ['tileWidth / tileHeight', '<code>number</code>', '否', '<code>256</code>', 'image 类型瓦片大小'],
            ['token', '<code>string</code>', '否', '—', 'ArcGis token'],
            ['dynamicLayers', '<code>any[]</code>', '否', '—', 'ArcGis 动态图层（预留，当前实现未使用）'],
            ['index', '<code>number</code>', '否', '—', '在 imageryLayers 中的插入位置']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['setAlpha', '<code>(v: number) =&gt; void</code>', '设置透明度 0~1'],
            ['raiseToTop', '<code>() =&gt; void</code>', '提升到底图顶层'],
            ['lowerToBottom', '<code>() =&gt; void</code>', '降低到底图底层'],
            ['getNativeLayer', '<code>() =&gt; ImageryLayer | null</code>', '获取内部 ImageryLayer'],
            ['show', '<code>get / set</code>', '显隐控制（同步内部 ImageryLayer）']
        ] },
        { type: 'note', html: '<b>url 模板</b>支持 <code>{x}/{y}/{z}</code> 与 <code>{1-4}</code> 子域写法（自动转为 Cesium subdomains）；ArcGis 类型简化为按 <code>{z}/{y}/{x}</code> 模板拉取。TileLayer 自身不派发事件。' }
    ]
};

/* ============ Point ============ */
window.DOCS_PAGES['point'] = {
    title: 'Point 点位',
    desc: '点位图层（Billboard 集合），支持图片点位、点击/右键/悬停事件与高亮。',
    blocks: [
        { type: 'code', code: `const point = new Point(\n  [{ position: [104.58, 30.69], id: 'p1', userData: { name: '示例' } }],\n  { image: './assets/point.png', width: 50, height: 50,\n    highlightImage: './assets/point-hover.png' }\n)\nmap.add(point)\n\npoint.on('click', (res) => {\n  console.log('点击', res.id, res.data)\n  point.setHighlight(res.id)        // 高亮（全图唯一）\n})\npoint.on('hover', (res) => console.log('悬停', res.id))\n\npoint.setHighlight('p1', false)     // 取消高亮\npoint.move('p1', [104.60, 30.70])   // 移动点位\npoint.addPoint({ position: [104.61, 30.71], id: 'p2' })\npoint.removePoint('p2')` },
        { type: 'h2', text: '数据 PointItem[]（第一个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '<b>是</b>', '—', '经纬度 + 高度（度，高度可选）'],
            ['id', '<code>string</code>', '否', '自动生成', '点位 id'],
            ['userData', '<code>any</code>', '否', '—', '自定义数据，随事件回调返回'],
            ['text', '<code>string</code>', '否', '—', '文字标签（接口已声明，当前实现未渲染，文字请配合 Label 图层）']
        ] },
        { type: 'h2', text: '样式 PointStyle（第二个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['image', '<code>string</code>', '否', "<code>''</code>", '普通状态图片 url'],
            ['highlightImage', '<code>string</code>', '否', '同 image', '高亮状态图片 url'],
            ['color', '<code>string</code>', '否', "<code>'#ffffff'</code>", '着色（与图片叠加）'],
            ['width / height', '<code>number</code>', '否', '—', '尺寸（px）'],
            ['scale', '<code>number</code>', '否', '<code>1</code>', '缩放'],
            ['horizontalOrigin', "<code>'center' | 'left' | 'right'</code>", '否', "<code>'center'</code>", '水平原点'],
            ['verticalOrigin', "<code>'top' | 'center' | 'bottom'</code>", '否', "<code>'bottom'</code>", '垂直原点'],
            ['heightReference', "<code>'none' | 'clamp_to_ground' | 'relative_to_ground'</code>", '否', "<code>'none'</code>", '高度参考'],
            ['blendOption', "<code>'opaque' | 'translucent' | 'opaque_and_translucent'</code>", '否', "<code>'translucent'</code>", '混合模式（大量不透明点位可用 opaque 提升性能）'],
            ['disableDepthTestDistance', '<code>number</code>', '否', '<code>0</code>', '禁用深度检测距离'],
            ['scaleByDistance', '<code>[near, nearValue, far, farValue]</code>', '否', '—', '按距离缩放'],
            ['eyeOffset', '<code>[x, y, z]</code>', '否', '<code>[0, 0, 0]</code>', '视口偏移'],
            ['label', '<code>{ alwaysShow, font, fillColor, outlineColor, pixelOffset, show }</code>', '否', '—', '内嵌文字标签配置（接口已声明，当前实现未渲染）']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['setHighlight', '<code>(id: string, highlight? = true) =&gt; void</code>', '设置 / 取消高亮（全图唯一，见 <a href="#/apiDetail/highlight">高亮说明</a>）'],
            ['move', '<code>(id: string, position: [number, number, number?]) =&gt; void</code>', '移动点位到新坐标'],
            ['getData', '<code>() =&gt; PointItem[]</code>', '获取点位原始数据'],
            ['addPoint', '<code>(item: PointItem) =&gt; void</code>', '新增点位'],
            ['removePoint', '<code>(id: string) =&gt; void</code>', '删除点位（若正处高亮会自动释放高亮登记）'],
            ['show', '<code>get / set</code>', '显隐控制（同步整个 BillboardCollection）']
        ] },
        { type: 'h2', text: '事件' },
        { type: 'table', headers: ['事件', '回调参数', '说明'], rows: [
            ['click', '<code>{ id, data, userData }</code>', '左键点击点位；同时钉选高亮该点（全图唯一）'],
            ['rightClick', '<code>{ id, data, userData }</code>', '右键点击点位（data 为对应的 PointItem）'],
            ['hover', '<code>{ id }</code>', '鼠标悬停点位；悬停临时高亮、移开自动恢复（不覆盖点击钉选的高亮）']
        ] },
        { type: 'note', html: '高亮规则详见 <a href="#/apiDetail/highlight">高亮说明</a>：全图同一时刻只保留一个高亮对象，<code>map.remove(layer)</code> / <code>layer.destroy()</code> 时自动释放。' }
    ]
};

/* ============ Polyline ============ */
window.DOCS_PAGES['polyline'] = {
    title: 'Polyline 折线',
    desc: '折线图层（基于 Cesium Entity API），支持贴地与自定义颜色、线宽。',
    blocks: [
        { type: 'code', code: `const line = new Polyline(\n  [{ position: [[104.58, 30.69], [104.60, 30.70]], id: 'l1' }],\n  { color: '#14EDF5', width: 5, clampToGround: true }\n)\nmap.add(line)\nline.show = false` },
        { type: 'h2', text: '数据 LineItem[]（第一个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['position', '<code>[[lon, lat, h?], ...]</code>', '<b>是</b>', '—', '折线坐标数组（度）'],
            ['id', '<code>string</code>', '否', '自动生成', '折线 id'],
            ['userData', '<code>any</code>', '否', '—', '自定义数据'],
            ['text', '<code>string</code>', '否', '—', '文字标签（接口已声明，当前实现未渲染）']
        ] },
        { type: 'h2', text: '样式 LineStyle（第二个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['color', '<code>string</code>', '否', "<code>'#14EDF5'</code>", '线颜色'],
            ['width', '<code>number</code>', '否', '<code>5</code>', '线宽（px）'],
            ['clampToGround', '<code>boolean</code>', '否', '<code>true</code>', '是否贴地']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['show', '<code>get / set</code>', '显隐控制（同步所有折线 entity）']
        ] },
        { type: 'p', html: 'Polyline 自身不派发事件；如需点击交互，可监听地图级事件（见 <a href="#/apiDetail/map">Map</a>）。' }
    ]
};

/* ============ Polygon ============ */
window.DOCS_PAGES['polygon'] = {
    title: 'Polygon 多边形',
    desc: '多边形图层（基于 Cesium Entity API），支持单环 / 含洞多边形与拉伸。',
    blocks: [
        { type: 'code', code: `const polygon = new Polygon(\n  [{ position: [[104.58,30.69],[104.60,30.69],[104.60,30.70]], id: 'pg1' }],\n  { color: 'rgba(0,255,50,0.5)', highlightColor: '#00ff32',\n    clampToGround: false, extrudedHeight: 100 }\n)\nmap.add(polygon)\npolygon.flyTo()` },
        { type: 'h2', text: '数据 PolygonItem[]（第一个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['position', '<code>[[lon, lat], ...]</code> 或 <code>[外环, 洞环, ...]</code>', '<b>是</b>', '—', '多边形坐标（度），支持含洞'],
            ['id', '<code>string</code>', '否', '自动生成', '多边形 id'],
            ['userData', '<code>any</code>', '否', '—', '自定义数据']
        ] },
        { type: 'h2', text: '样式 PolygonStyle（第二个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['color', '<code>string</code>', '否', "<code>'rgba(0,255,50,0.5)'</code>", '填充色'],
            ['highlightColor', '<code>string</code>', '否', '同 color', '描边色（outline）'],
            ['clampToGround', '<code>boolean</code>', '否', '<code>true</code>', '是否贴地（false 时按坐标高度绘制）'],
            ['extrudedHeight', '<code>number</code>', '否', '—', '拉伸高度（米），拉伸为体']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['flyTo', '<code>(duration? = 1.5) =&gt; void</code>', '飞行到所有多边形'],
            ['show', '<code>get / set</code>', '显隐控制（同步所有面 entity）']
        ] },
        { type: 'p', html: 'Polygon 自身不派发事件；如需点击交互，可监听地图级事件（见 <a href="#/apiDetail/map">Map</a>）。' }
    ]
};

/* ============ Label ============ */
window.DOCS_PAGES['label'] = {
    title: 'Label 文字标签',
    desc: '文字标签图层（LabelCollection）。',
    blocks: [
        { type: 'code', code: `const label = new Label(\n  [{ position: [104.58, 30.69], text: '示例点' }],\n  { font: '20px sans-serif', fillColor: '#fff', pixelOffset: [0, -20] }\n)\nmap.add(label)` },
        { type: 'h2', text: '数据 LabelItem[]（第一个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '<b>是</b>', '—', '坐标（度）'],
            ['text', '<code>string</code>', '<b>是</b>', '—', '文字内容'],
            ['id', '<code>string</code>', '否', '自动生成', '标签 id'],
            ['userData', '<code>any</code>', '否', '—', '自定义数据']
        ] },
        { type: 'h2', text: '样式 LabelStyle（第二个参数）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['font', '<code>string</code>', '否', "<code>'20px sans-serif'</code>", '字体'],
            ['fillColor', '<code>string</code>', '否', "<code>'#ffffff'</code>", '填充色'],
            ['outlineColor / outlineWidth', '<code>string / number</code>', '否', "<code>'#000000' / 1</code>", '描边颜色 / 宽度'],
            ['showBackground', '<code>boolean</code>', '否', '<code>false</code>', '显示背景'],
            ['backgroundColor', '<code>string</code>', '否', "<code>'rgba(0,0,0,0.5)'</code>", '背景色'],
            ['backgroundPadding', '<code>[number, number]</code>', '否', '<code>[10, 6]</code>', '背景内边距（px）'],
            ['pixelOffset', '<code>[number, number]</code>', '否', '<code>[0, 0]</code>', '像素偏移（px）'],
            ['scale', '<code>number</code>', '否', '<code>1</code>', '缩放'],
            ['horizontalOrigin', "<code>'center' | 'left' | 'right'</code>", '否', "<code>'center'</code>", '水平原点'],
            ['verticalOrigin', "<code>'top' | 'center' | 'bottom'</code>", '否', "<code>'center'</code>", '垂直原点'],
            ['heightReference', "<code>'none' | 'clamp_to_ground' | 'relative_to_ground'</code>", '否', "<code>'none'</code>", '高度参考']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['show', '<code>get / set</code>', '显隐控制（同步整个 LabelCollection）']
        ] },
        { type: 'p', html: 'Label 自身不派发事件；如需点击交互，可监听地图级事件（见 <a href="#/apiDetail/map">Map</a>）。' }
    ]
};

/* ============ Popup ============ */
window.DOCS_PAGES['popup'] = {
    title: 'Popup 弹窗',
    desc: 'HTML 弹窗图层：通过 postRender 监听让 DOM 跟随地图坐标。弹窗 DOM 由使用者提供（containerId），内容由使用者自由编写。',
    blocks: [
        { type: 'code', code: `// HTML 中先有弹窗元素\n// &lt;div id="pop"&gt;&lt;b&gt;Hello&lt;/b&gt;&lt;/div&gt;\n\nconst pop = new Popup([104.58, 30.69], {\n  containerId: 'pop',\n  pixelOffset: [10, -20],\n  autoHide: true\n})\nmap.add(pop)\n\npop.setPosition([104.60, 30.70])   // 更新位置\npop.setVisible(true)               // 显示弹窗\npop.setVisible(false)              // 隐藏弹窗` },
        { type: 'h2', text: '构造参数（position + PopupOption）' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '<b>是</b>', '—', '弹窗锚点坐标（构造函数第一个参数）'],
            ['containerId', '<code>string</code>', '<b>是</b>', '—', '弹窗 DOM 元素 id（需在 <code>map.add</code> 前已存在）'],
            ['pixelOffset', '<code>[number, number]</code>', '否', '<code>[0, 0]</code>', '像素偏移（px）'],
            ['autoHide', '<code>boolean</code>', '否', '<code>true</code>', '坐标超出画布 / 屏幕外时自动隐藏']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['setPosition', '<code>(position: [number, number, number?]) =&gt; void</code>', '更新弹窗锚点坐标'],
            ['setVisible', '<code>(v: boolean) =&gt; void</code>', '显示 / 隐藏弹窗（Popup 不走 show 属性，显隐请用本方法）']
        ] },
        { type: 'p', html: 'Popup 自身不派发事件。<code>map.add</code> 时会把容器设为 <code>position: fixed; z-index: 10</code>，并在每帧渲染后跟随地图坐标更新位置。' }
    ]
};

/* ============ Model ============ */
window.DOCS_PAGES['model'] = {
    title: 'Model glTF 模型',
    desc: 'glTF / glb 模型图层。',
    blocks: [
        { type: 'code', code: `const model = new Model({\n  url: './assets/box.gltf',\n  position: [104.58, 30.69, 100],\n  hpr: [0, 0, 0],           // 度\n  scale: 100,\n  minimumPixelSize: 64\n})\nmap.add(model)` },
        { type: 'h2', text: '构造参数 ModelOption' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '<b>是</b>', '—', 'glTF / glb 模型 url'],
            ['position', '<code>[lon, lat, h?]</code>', '否', '<code>[0, 0, 0]</code>', '经纬度 + 高度（度）'],
            ['hpr', '<code>[heading, pitch, roll]</code>', '否', '<code>[0, 0, 0]</code>', '朝向（单位为<b>度</b>，内部转弧度）'],
            ['scale', '<code>number</code>', '否', '<code>1</code>', '缩放'],
            ['minimumPixelSize', '<code>number</code>', '否', '<code>0</code>', '模型最小屏幕像素大小'],
            ['enableLighting', '<code>boolean</code>', '否', '<code>false</code>', '是否启用光照（接口已声明，当前实现未透传给 Cesium）']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['show', '<code>get / set</code>', '显隐控制']
        ] },
        { type: 'p', html: 'Model 自身不派发事件。模型通过 <code>Model.fromGltfAsync</code> 异步加载，挂载到 <code>viewer.scene.primitives</code>。' }
    ]
};

/* ============ Tileset ============ */
window.DOCS_PAGES['tileset'] = {
    title: 'Tileset 3D Tiles',
    desc: '加载 3D Tiles（.json / .tileset）服务，支持重定位、缩放、自动飞行。',
    blocks: [
        { type: 'code', code: `const tileset = new Tileset({\n  url: 'https://.../tileset.json',\n  maximumScreenSpaceError: 2,\n  position: [104.06, 30.66, 0],   // 重定位\n  hpr: [0, 0, 0],\n  scale: 1.5,\n  flyTo: true\n})\nmap.add(tileset)\n\ntileset.flyTo()                     // 手动飞行\ntileset.getNativeTileset()          // 获取内部 Cesium3DTileset` },
        { type: 'h2', text: '构造参数 TilesetOption' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '<b>是</b>', '—', '3D Tiles 服务 url（tileset.json）'],
            ['show', '<code>boolean</code>', '否', '<code>true</code>', '是否显示'],
            ['maximumScreenSpaceError', '<code>number</code>', '否', '<code>2</code>', '最大屏幕空间误差（越大加载越快、精度越低）'],
            ['scale', '<code>number</code>', '否', '<code>1</code>', '缩放系数（≠ 1 时生效）'],
            ['flyTo', '<code>boolean</code>', '否', '<code>false</code>', '加载完成后自动飞行定位'],
            ['position', '<code>[lon, lat, h?]</code>', '否', '<code>[0, 0, 0]</code>', '重定位坐标（lon / lat 不全为 0 时应用变换）'],
            ['hpr', '<code>[heading, pitch, roll]</code>', '否', '<code>[0, 0, 0]</code>', '朝向（度），与 position 一起使用']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['flyTo', '<code>(duration? = 3) =&gt; Promise&lt;any&gt;</code>', '飞行定位到当前 tileset（未加载完成时直接 resolve）'],
            ['getNativeTileset', '<code>() =&gt; Cesium3DTileset | null</code>', '获取内部 Cesium3DTileset 实例'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] },
        { type: 'p', html: 'Tileset 自身不派发事件。加载通过 <code>Cesium3DTileset.fromUrl</code> 异步进行，加载失败仅输出 warn 日志。' }
    ]
};

/* ============ UnityWebGL ============ */
window.DOCS_PAGES['unitywebgl'] = {
    title: 'UnityWebGL Unity 嵌入',
    desc: '通过 iframe 嵌入 Unity WebGL Build，支持双向 postMessage 通信与相机同步。适用于 BIM / 工业控制场景。',
    blocks: [
        { type: 'code', code: `const unity = new UnityWebGL({\n  url: 'https://example.com/UnityBuild/index.html',\n  size: { w: 1280, h: 720 },\n  screenPosition: { left: 0, top: 0 },\n  onMessage: (data) =&gt; console.log('Unity 发来:', data),\n  syncCamera: true\n})\nmap.add(unity)\n\nunity.postMessage('FocusObject', { id: 'pump-1' })   // 向 Unity 发消息` },
        { type: 'h2', text: '构造参数 UnityWebGLOption' },
        { type: 'table', headers: ['参数', '类型', '必填', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '<b>是</b>', '—', 'Unity WebGL Build 页面地址'],
            ['position', '<code>[lon, lat, h?]</code>', '否', '<code>[0, 0, 0]</code>', 'Unity 场景原点对应的经纬度（预留，当前实现未使用）'],
            ['size', '<code>{ w, h }</code>', '否', '<code>{ w: 800, h: 600 }</code>', 'iframe 尺寸（px）'],
            ['screenPosition', '<code>{ left?, top?, right?, bottom? }</code>', '否', '<code>{ left: 0, top: 0 }</code>', '屏幕定位（px，可混用 left/top/right/bottom）'],
            ['onMessage', '<code>(data: any) =&gt; void</code>', '否', '空函数', '接收 Unity 发来的消息（仅接受来自本 iframe 的 message）'],
            ['syncCamera', '<code>boolean</code>', '否', '<code>true</code>', '每帧将 Cesium 相机同步给 Unity（<code>type: \'CameraSync\'</code>）']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['postMessage', '<code>(type: string, data: any = {}) =&gt; void</code>', '向 Unity 发送消息（实际发送 <code>{ type, ...data }</code>），Unity 端需监听 <code>message</code> 事件'],
            ['show', '<code>get / set</code>', '显隐控制（切换容器 display）']
        ] },
        { type: 'note', html: '相机同步消息结构：<code>{ type: \'CameraSync\', camera: { lon, lat, height, heading, pitch, roll } }</code>（角度单位为度）。Unity 端（jslib / C#）需注册 <code>message</code> 事件监听以接收消息。' }
    ]
};
