/**
 * 文档数据（二）：几何扩展 / 动态 / 特效 / 分析 / 控件 / 高级 / 工具
 */
window.DOCS_NAV.push(
    { group: '几何扩展', items: ['circle', 'rectangle', 'box', 'wall', 'stretchpolygon'] },
    { group: '动态与可视化', items: ['water', 'multipolygon', 'flowline', 'track', 'rotate', 'roamfly', 'heatmap', 'cluster'] },
    { group: '特效类', items: ['flyline', 'radar', 'ellipsoid', 'fire', 'fountain', 'cloud'] },
    { group: '分析类', items: ['viewshed', 'inundation', 'cutandfill', 'limitheight'] },
    { group: '控件类', items: ['compass', 'zoom', 'distancelegend', 'eyemap'] },
    { group: '高级扩展', items: ['echarts', 's3m', 'viewshedshadow', 'enveloperadar'] },
    { group: '工具', items: ['draw', 'moveprimitive', 'keyboard', 'utils'] }
);

const P = (id, page) => { window.DOCS_PAGES[id] = page; };

/* ============ Circle ============ */
P('circle', {
    title: 'Circle 圆/椭圆',
    desc: '圆/椭圆图层（基于 Cesium Entity API 的 ellipse），支持贴地、拉伸、椭圆。',
    blocks: [
        { type: 'code', code: `const circle = new Circle(\n  [{ position: [104.093, 30.479], id: 'c1' }],\n  { radius: 1000, color: 'rgba(255,0,0,0.5)' }\n)\nmap.add(circle)\ncircle.flyTo()` },
        { type: 'h2', text: '数据 CircleItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '圆心坐标，必填'],
            ['id / userData / text', '<code>—</code>', '—', 'id、自定义数据、标签']
        ] },
        { type: 'h2', text: '样式 CircleStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['radius', '<code>number | [number, number]</code>', '<code>1000</code>', '半径；数组 = 椭圆 [长半径, 短半径]'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度'],
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.5)'</code>", '填充色'],
            ['outlineColor', '<code>string</code>', "<code>'#00b4ff'</code>", '描边色'],
            ['clampToGround', '<code>boolean</code>', '<code>true</code>', '是否贴地'],
            ['extrudedHeight', '<code>number</code>', '—', '拉伸高度']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['flyTo(duration?)', '飞行到所有圆'],
            ['show', '显隐控制']
        ] }
    ]
});

/* ============ Rectangle ============ */
P('rectangle', {
    title: 'Rectangle 矩形',
    desc: '矩形图层（基于 Cesium Entity API 的 rectangle），支持贴地与拉伸。',
    blocks: [
        { type: 'code', code: `const rect = new Rectangle(\n  [{ positions: [[104.0, 30.0], [104.1, 30.1]], id: 'r1' }],\n  { color: 'rgba(0,180,255,0.4)' }\n)\nmap.add(rect)` },
        { type: 'h2', text: '数据 RectangleItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['positions', '<code>[[west, south], [east, north]]</code>', '—', '西南角、东北角坐标，必填'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度'],
            ['id / userData / text', '<code>—</code>', '—', 'id、自定义数据、标签']
        ] },
        { type: 'h2', text: '样式 RectangleStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.4)'</code>", '填充色'],
            ['outlineColor', '<code>string</code>', "<code>'#00b4ff'</code>", '描边色'],
            ['clampToGround', '<code>boolean</code>', '<code>true</code>', '是否贴地'],
            ['extrudedHeight', '<code>number</code>', '—', '拉伸高度']
        ] }
    ]
});

/* ============ Box ============ */
P('box', {
    title: 'Box 立方体',
    desc: '立方体/盒子图层（基于 Cesium Entity API 的 box），中心点抬高 height/2，使盒子底面贴在 h。',
    blocks: [
        { type: 'code', code: `const box = new Box(\n  [{ position: [104.093, 30.479, 0], dimensions: [100, 100, 200], id: 'b1' }],\n  { color: 'rgba(0,180,255,0.6)' }\n)\nmap.add(box)` },
        { type: 'h2', text: '数据 BoxItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '中心点（h 为底面高度），必填'],
            ['dimensions', '<code>[x, y, z]</code>', '—', '长、宽、高（米），必填'],
            ['id / userData / text', '<code>—</code>', '—', 'id、自定义数据、标签']
        ] },
        { type: 'h2', text: '样式 BoxStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.6)'</code>", '填充色'],
            ['outlineColor', '<code>string</code>', "<code>'#00b4ff'</code>", '描边色']
        ] }
    ]
});

/* ============ Wall ============ */
P('wall', {
    title: 'Wall 墙体',
    desc: '墙图层（基于 Cesium Entity API 的 wall），常用作边界、光墙。',
    blocks: [
        { type: 'code', code: `const wall = new Wall(\n  [{ position: [[104.09, 30.48], [104.095, 30.48], [104.095, 30.481]], id: 'w1' }],\n  { color: 'rgba(255,100,0,0.7)', height: 5000 }\n)\nmap.add(wall)` },
        { type: 'h2', text: '数据 WallItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon, lat, h?], ...]</code>', '—', '墙顶坐标串，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 WallStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.7)'</code>", '墙体颜色'],
            ['height', '<code>number</code>', '<code>100</code>', '墙总高度（顶部 - 底部）'],
            ['startHeight', '<code>number</code>', '<code>0</code>', '起始高度（离地）'],
            ['outlineColor', '<code>string</code>', "<code>'#00b4ff'</code>", '描边色']
        ] }
    ]
});

/* ============ StretchPolygon ============ */
P('stretchpolygon', {
    title: 'StretchPolygon 拉伸体',
    desc: '单个多边形拉伸为体（基于 Entity 的 polygon + extrudedHeight）。与 Polygon 的区别：Polygon 管理多个面，StretchPolygon 是单个拉伸体对象，语义更明确，常用于建筑体块、地块拉伸可视化。支持整体高亮（全图唯一）。',
    blocks: [
        { type: 'code', code: `const sp = new StretchPolygon({\n  position: [[104.09, 30.48], [104.095, 30.48], [104.095, 30.481], [104.09, 30.481]],\n  extrudedHeight: 200,\n  color: 'rgba(0,180,255,0.6)',\n  highlightColor: 'rgba(255,255,0,0.6)'\n})\nmap.add(sp)\n\nsp.highlight(true)      // 高亮（全图唯一）\nsp.highlight(false)     // 取消\nsp.flyTo()\nsp.getRectangle()       // 计算拉伸体矩形范围` },
        { type: 'h2', text: '构造参数 StretchPolygonOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon,lat],...] 或 [外环, 洞环...]</code>', '—', '多边形坐标，支持含洞，必填'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度'],
            ['extrudedHeight', '<code>number</code>', '<code>50</code>', '拉伸高度'],
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.6)'</code>", '普通颜色'],
            ['highlightColor', '<code>string</code>', '同 color', '高亮颜色'],
            ['id / userData / text', '<code>—</code>', '—', 'id、自定义数据、标签']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['highlight', '<code>(v? = true)</code>', '高亮/取消高亮（全图唯一，见 <a href="#/apiDetail/highlight">高亮说明</a>）'],
            ['flyTo', '<code>(duration? = 1.5)</code>', '飞行定位到当前拉伸体'],
            ['getRectangle', '<code>() =&gt; Rectangle | null</code>', '计算拉伸体矩形范围'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] }
    ]
});

/* ============ Water ============ */
P('water', {
    title: 'Water 水面',
    desc: '水面图层（基于 Cesium 内置 Water 材质 + Primitive），默认使用内置 waterNormals 贴图，水面有波纹流动动画。',
    blocks: [
        { type: 'code', code: `const water = new Water(\n  [{ position: [[104.09,30.48],[104.095,30.48],[104.095,30.481],[104.09,30.481]], id: 'water1' }],\n  { color: 'rgba(0,150,240,0.6)' }\n)\nmap.add(water)` },
        { type: 'h2', text: '数据 WaterItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon,lat],...] 或 [外环, 洞环...]</code>', '—', '水面多边形，必填'],
            ['height', '<code>number</code>', '<code>0</code>', '水面高度'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 WaterStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'rgba(0,150,240,0.6)'</code>", '水面基础颜色'],
            ['normalMapUrl', '<code>string</code>', 'Cesium 内置贴图', '法线贴图 url，不传则使用 Cesium 自带 waterNormals'],
            ['frequency', '<code>number</code>', '<code>1000</code>', '水波频率'],
            ['animationSpeed', '<code>number</code>', '<code>2</code>', '动画速度'],
            ['amplitude', '<code>number</code>', '<code>5</code>', '振幅']
        ] }
    ]
});

/* ============ MultiPolygon ============ */
P('multipolygon', {
    title: 'MultiPolygon 多多边形',
    desc: '与 Polygon 的区别：每个 item 支持单独 height、extrudedHeight、color，更灵活。支持按面 id 高亮（全图唯一）。',
    blocks: [
        { type: 'code', code: `const mp = new MultiPolygon(\n  [\n    { position: [[104.09,30.48],[104.095,30.48],[104.095,30.481]], height: 0, extrudedHeight: 100, id: 'mp1' },\n    { position: [[104.10,30.49],[104.105,30.49],[104.105,30.491]], color: 'rgba(255,0,0,0.5)', id: 'mp2' }\n  ],\n  { color: 'rgba(0,180,255,0.5)', highlightColor: '#00b4ff' }\n)\nmap.add(mp)\n\nmp.setHighlight('mp1')            // 高亮（自动恢复上一个高亮）\nmp.setHighlight('mp2', '#ff0')    // 指定高亮色\nmp.removePolygon('mp2')\nmp.flyTo()` },
        { type: 'h2', text: '数据 MultiPolygonItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon,lat],...] 或 [外环, 洞环...]</code>', '—', '多边形坐标，必填'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度（单独）'],
            ['extrudedHeight', '<code>number</code>', '—', '拉伸高度（单独）'],
            ['color', '<code>string</code>', '全局 color', '单独颜色（覆盖全局）'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 MultiPolygonStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.5)'</code>", '默认填充色'],
            ['highlightColor', '<code>string</code>', "<code>'#00b4ff'</code>", '默认高亮色（同时作为描边色）'],
            ['clampToGround', '<code>boolean</code>', '<code>true</code>', '是否贴地']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '签名', '说明'], rows: [
            ['setHighlight', '<code>(id, color?)</code>', '高亮指定面（全图唯一，见 <a href="#/apiDetail/highlight">高亮说明</a>）'],
            ['addPolygon', '<code>(item)</code>', '新增面'],
            ['removePolygon', '<code>(id)</code>', '删除面'],
            ['flyTo', '<code>(duration? = 1.5)</code>', '飞行到所有面'],
            ['show', '<code>get / set</code>', '显隐控制']
        ] }
    ]
});

/* ============ Flowline ============ */
P('flowline', {
    title: 'Flowline 流光线',
    desc: '流光线图层（Primitive + 自定义 GLSL 流动材质），沿线滑动的光带（彗星拖尾效果）。',
    blocks: [
        { type: 'code', code: `const flow = new Flowline(\n  [{ position: [[104.09,30.48,10],[104.095,30.481,10],[104.09,30.482,10]], id: 'f1' }],\n  { color: '#14EDF5', width: 8, animationSpeed: 0.4 }\n)\nmap.add(flow)` },
        { type: 'h2', text: '数据 FlowlineItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon, lat, h?], ...]</code>', '—', '线坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 FlowlineStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'#14EDF5'</code>", '颜色'],
            ['width', '<code>number</code>', '<code>8</code>', '线宽'],
            ['animationSpeed', '<code>number</code>', '<code>0.4</code>', '流动速度，越大越快']
        ] }
    ]
});

/* ============ Track ============ */
P('track', {
    title: 'Track 轨迹回放',
    desc: '运动轨迹图层：用 viewer.clock.onTick 驱动位置推进，动态重绘轨迹线和移动图标，路径按 speed（米/秒）重采样。',
    blocks: [
        { type: 'code', code: `const track = new Track({\n  path: [[104.09, 30.48], [104.095, 30.481], [104.092, 30.483]],\n  image: './car.png',\n  speed: 100,          // 米/秒\n  isAgain: true,       // 循环\n  isFly: false,        // 相机跟随\n  color: 'rgba(255,255,0,1)'\n})\nmap.add(track)\n\ntrack.start()      // 开始\ntrack.pause(true)  // 暂停\ntrack.pause(false) // 继续\ntrack.stop()       // 停止` },
        { type: 'h2', text: '构造参数 TrackOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['path', '<code>[[lon, lat], ...]</code>', '—', '轨迹经纬度数组，必填'],
            ['image', '<code>string</code>', '—', '移动图标 URL'],
            ['imageWidth / imageHeight', '<code>number</code>', '<code>40 / 40</code>', '图标尺寸'],
            ['speed', '<code>number</code>', '<code>100</code>', '移动速度（米/秒）'],
            ['isAgain', '<code>boolean</code>', '<code>true</code>', '是否循环'],
            ['isFly', '<code>boolean</code>', '<code>false</code>', '是否相机跟随'],
            ['color', '<code>string</code>', "<code>'rgba(255,255,0,1)'</code>", '轨迹线颜色'],
            ['lineWidth', '<code>number</code>', '<code>4</code>', '轨迹线宽'],
            ['height', '<code>number</code>', '<code>0</code>', '轨迹高度（米）'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '实例方法与事件' },
        { type: 'table', headers: ['成员', '说明'], rows: [
            ['start()', '开始回放'],
            ['pause(v? = true)', '暂停 / 继续'],
            ['stop()', '停止'],
            ['show', '显隐控制'],
            ["事件 'complete'", '一轮轨迹播放完成时触发']
        ] }
    ]
});

/* ============ Rotate ============ */
P('rotate', {
    title: 'Rotate 环绕旋转',
    desc: '相机绕点旋转：在 scene.postRender 中逐帧修改 camera.lookAt 的 heading 实现旋转。不传中心点则取当前视角中心。',
    blocks: [
        { type: 'code', code: `const rotate = new Rotate({ position: [104.093, 30.479], height: 5000 })\nmap.add(rotate)\n\nrotate.start()   // 开始（可再次传入 position/height/pitch/speed）\nrotate.stop()    // 暂停` },
        { type: 'h2', text: '构造参数 RotateOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat]</code>', '当前视角中心', '旋转中心点'],
            ['height', '<code>number</code>', '由相机高度推算', '旋转高度（米）'],
            ['pitch', '<code>number</code>（弧度）', '当前 pitch', '俯仰角'],
            ['speed', '<code>number</code>', '<code>0.01</code>', '旋转速度（度/帧）']
        ] }
    ]
});

/* ============ RoamFly ============ */
P('roamfly', {
    title: 'RoamFly 路径漫游',
    desc: '按 path 分段调用 camera.flyTo，每段 complete 回调触发下一段；自动计算朝向（朝向下一个点）。',
    blocks: [
        { type: 'code', code: `const roam = new RoamFly({\n  path: [[104.09, 30.48, 5000], [104.10, 30.49, 5000], [104.095, 30.485, 5000]],\n  duration: 3,       // 每段秒数\n  pitch: -20,        // 俯仰角（度）\n  isLoop: true\n})\nmap.add(roam)\n\nroam.start()\nroam.stop()\nroam.on('complete', () => console.log('漫游结束'))` },
        { type: 'h2', text: '构造参数 RoamFlyOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['path', '<code>[[lon, lat, h?], ...]</code>', '—', '飞行路径，必填'],
            ['duration', '<code>number</code>', '<code>3</code>', '每段飞行时长（秒）'],
            ['pitch', '<code>number</code>（度）', '<code>-20</code>', '俯仰角'],
            ['isLoop', '<code>boolean</code>', '<code>false</code>', '是否循环'],
            ['height', '<code>number</code>', '<code>10000</code>', '飞行高度（path 项不传 h 时用此值）']
        ] },
        { type: 'h2', text: '事件' },
        { type: 'table', headers: ['事件', '说明'], rows: [
            ['complete', '非循环漫游完成时触发']
        ] }
    ]
});

/* ============ HeatMap ============ */
P('heatmap', {
    title: 'HeatMap 热力图',
    desc: '纯 Canvas2D 实现（不依赖 heatmap.js）：把数据点画到 canvas 上，作为 image material 贴到 Entity rectangle。',
    blocks: [
        { type: 'code', code: `const heat = new HeatMap(\n  [\n    { x: 104.093, y: 30.479, value: 80 },\n    { x: 104.095, y: 30.481, value: 50 }\n  ],\n  { radius: 30, max: 100 }\n)\nmap.add(heat)` },
        { type: 'h2', text: '数据 HeatMapDataItem[]' },
        { type: 'table', headers: ['字段', '类型', '说明'], rows: [
            ['x', '<code>number</code>', '经度'],
            ['y', '<code>number</code>', '纬度'],
            ['value', '<code>number</code>', '数值（权重）']
        ] },
        { type: 'h2', text: '构造参数 HeatMapOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['radius', '<code>number</code>', '<code>30</code>', '单点半径（像素）'],
            ['maxCanvasSize / minCanvasSize', '<code>number</code>', '<code>1000 / 200</code>', 'canvas 边长限制'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度'],
            ['clampToGround', '<code>boolean</code>', '<code>false</code>', '是否贴地'],
            ['minValue / maxValue', '<code>number</code>', '从数据推断', '归一化范围'],
            ['gradient', '<code>{ [t]: css色 }</code>', '蓝→红渐变', '渐变配置，t 取 0~1'],
            ['maxOpacity', '<code>number</code>', '<code>1</code>', '最大不透明度']
        ] }
    ]
});

/* ============ Cluster ============ */
P('cluster', {
    title: 'Cluster 点位聚合',
    desc: '用 BillboardCollection 渲染聚合点（canvas 生成数字图标），相机变化时按屏幕像素距离聚合相邻点位。',
    blocks: [
        { type: 'code', code: `const cluster = new Cluster(\n  Array.from({ length: 100 }, (_, i) =&gt; ({\n    position: [104.09 + Math.random() * 0.02, 30.48 + Math.random() * 0.02],\n    id: 'c' + i\n  })),\n  { image: './assets/point.png', clusterRadius: 40 }\n)\nmap.add(cluster)\ncluster.refresh()   // 重新聚合` },
        { type: 'h2', text: '数据 ClusterItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '坐标，必填'],
            ['value', '<code>number</code>', '—', '数值（用于聚合图标显示计数）'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 ClusterStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['clusterRadius', '<code>number</code>', '<code>40</code>', '聚合半径（像素）'],
            ['image', '<code>string</code>', '画一个色圆', '单点图标 URL'],
            ['width / height', '<code>number</code>', '<code>30 / 30</code>', '单点尺寸'],
            ['clusterColor', '<code>string</code>', "<code>'rgba(0,120,255,0.8)'</code>", '聚合圆背景色'],
            ['clusterTextColor', '<code>string</code>', "<code>'#fff'</code>", '聚合圆文字颜色'],
            ['pixelThreshold', '<code>number</code>', '<code>2</code>', '触发重新聚合的像素阈值']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['refresh()', '重新聚合并渲染'],
            ['show', '显隐控制']
        ] }
    ]
});

/* ============ Flyline ============ */
P('flyline', {
    title: 'Flyline 飞线',
    desc: '两点之间用二次贝塞尔曲线生成弧形轨迹，自定义 GLSL 材质沿线流动光带。',
    blocks: [
        { type: 'code', code: `const fly = new Flyline(\n  [\n    { position: [[104.0, 30.6], [104.5, 30.7]] },\n    { position: [[104.3, 30.5], [104.5, 30.7]] }\n  ],\n  { color: '#09f', width: 8, height: 8000 }\n)\nmap.add(fly)` },
        { type: 'h2', text: '数据 FlylineItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[[lon,lat], [lon,lat]]</code>', '—', '[起点, 终点]，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 FlylineStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['color', '<code>string</code>', "<code>'#09f'</code>", '线颜色'],
            ['width', '<code>number</code>', '<code>6</code>', '线宽'],
            ['height', '<code>number</code>', '<code>2000</code>', '飞线弧顶高度（米）'],
            ['speed', '<code>number</code>', '<code>0.15</code>', '流动速度，越大越快'],
            ['image', '<code>string</code>', '纯色', '流动贴图 url（可选）']
        ] }
    ]
});

/* ============ Radar ============ */
P('radar', {
    title: 'Radar 雷达扫描',
    desc: '椭圆几何 + 自定义 GLSL 扫描材质，旋转扫过的高亮扇形拖尾，支持贴地。',
    blocks: [
        { type: 'code', code: `const radar = new Radar(\n  [{ position: [104.06, 30.66, 0] }],\n  { radius: 1000, color: '#ff0077', speed: 60 }\n)\nmap.add(radar)` },
        { type: 'h2', text: '数据 RadarItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '中心坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 RadarStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['radius', '<code>number | [number, number]</code>', '<code>1000</code>', '半径；数组 = 椭圆'],
            ['color', '<code>string</code>', "<code>'#09f'</code>", '颜色'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度'],
            ['isGround', '<code>boolean</code>', '<code>false</code>', '是否贴地'],
            ['speed', '<code>number</code>', '<code>90</code>', '扫描速度（度/秒）']
        ] }
    ]
});

/* ============ Ellipsoid ============ */
P('ellipsoid', {
    title: 'Ellipsoid 椭球',
    desc: '椭球图层，支持纯色 / 电球（Electric）材质，可控制时钟角与锥角形成球缺。',
    blocks: [
        { type: 'code', code: `const sph = new Ellipsoid(\n  [{ position: [104.51, 31.30, 100] }],\n  { radii: [500, 500, 500], color: 'rgba(255,0,0,0.3)', materialType: 'Color' }\n)\nmap.add(sph)` },
        { type: 'h2', text: '数据 EllipsoidItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 EllipsoidStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['radii', '<code>[x, y, z]</code>', '<code>[500,500,500]</code>', '三轴半径（米）'],
            ['minimumClock / maximumClock', '<code>number</code>（度）', '<code>0 / 360</code>', '时钟角范围'],
            ['minimumCone / maximumCone', '<code>number</code>（度）', '<code>0 / 180</code>', '锥角范围'],
            ['materialType', "<code>'Color' | 'Electric'</code>", "<code>'Color'</code>", '材质类型'],
            ['color', '<code>string</code>', "<code>'#960000'</code>", '颜色'],
            ['speed', '<code>number</code>', '<code>10</code>', 'Electric 动画速度']
        ] }
    ]
});

/* ============ Fire ============ */
P('fire', {
    title: 'Fire 火焰粒子',
    desc: '火焰粒子图层（Cesium ParticleSystem + ConeEmitter），默认内置火苗贴图。',
    blocks: [
        { type: 'code', code: `const fire = new Fire(\n  [{ position: [104.51, 31.30, 0] }],\n  { particleSize: 200, endScale: 5 }\n)\nmap.add(fire)` },
        { type: 'h2', text: '数据 FireItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 FireStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['image', '<code>string</code>', '内置火苗', '粒子贴图'],
            ['emissionRate', '<code>number</code>', '—', '每秒发射数'],
            ['gravity', '<code>number</code>', '—', '重力'],
            ['minimumParticleLife / maximumParticleLife', '<code>number</code>', '—', '生命周期范围'],
            ['minimumSpeed / maximumSpeed', '<code>number</code>', '—', '速度范围'],
            ['startScale / endScale', '<code>number</code>', '—', '起始/结束缩放'],
            ['particleSize', '<code>number</code>', '—', '粒子像素大小']
        ] }
    ]
});

/* ============ Fountain ============ */
P('fountain', {
    title: 'Fountain 喷泉粒子',
    desc: '喷泉粒子图层（Cesium ParticleSystem + CircleEmitter），带重力模拟。',
    blocks: [
        { type: 'code', code: `const fountain = new Fountain(\n  [{ position: [104.51, 31.30, 0] }],\n  { particleSize: 12, color: '#7fd4ff', emissionRate: 40 }\n)\nmap.add(fountain)` },
        { type: 'h2', text: '数据 FountainItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 FountainStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['emissionRate', '<code>number</code>', '—', '每秒发射数'],
            ['startScale / endScale', '<code>number</code>', '—', '起始/结束缩放'],
            ['minimumParticleLife / maximumParticleLife', '<code>number</code>', '—', '生命周期范围'],
            ['minimumSpeed / maximumSpeed', '<code>number</code>', '—', '速度范围'],
            ['particleSize', '<code>number</code>', '—', '粒子像素大小'],
            ['color', '<code>string</code>', '—', '颜色'],
            ['emitterRadius', '<code>number</code>', '—', '喷射半径']
        ] }
    ]
});

/* ============ Cloud ============ */
P('cloud', {
    title: 'Cloud 云雾粒子',
    desc: '云雾粒子图层（BoxEmitter 盒发射器）。',
    blocks: [
        { type: 'code', code: `const cloud = new Cloud(\n  [{ position: [104.51, 31.30, 200] }],\n  { particleSize: 60, endScale: 12, emissionRate: 80 }\n)\nmap.add(cloud)` },
        { type: 'h2', text: '数据 CloudItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 CloudStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['emissionRate', '<code>number</code>', '<code>50</code>', '每秒发射数'],
            ['minimumParticleLife / maximumParticleLife', '<code>number</code>', '—', '生命周期范围'],
            ['minimumSpeed / maximumSpeed', '<code>number</code>', '—', '速度范围'],
            ['startScale / endScale', '<code>number</code>', '—', '起始/结束缩放'],
            ['particleSize', '<code>number</code>', '—', '粒子像素大小'],
            ['color', '<code>string</code>', '—', '颜色'],
            ['boxSize', '<code>[x, y, z]</code>', '—', '盒发射器尺寸']
        ] }
    ]
});

/* ============ Viewshed ============ */
P('viewshed', {
    title: 'Viewshed 可视域分析',
    desc: '以中心点为视点向四周发射射线，比较中间点高程判断可见性，绘制绿/红线段（简化实现，不依赖 turf）。',
    blocks: [
        { type: 'code', code: `const vs = new Viewshed({ center: [104.06, 30.66], radius: 500, steps: 64 })\nmap.add(vs)` },
        { type: 'h2', text: '构造参数 ViewshedOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['center', '<code>[lon, lat]</code>', '—', '视点中心，必填'],
            ['height', '<code>number</code>', '<code>1.5</code>', '观察高度（米）'],
            ['radius', '<code>number</code>', '<code>200</code>', '半径（米）'],
            ['step', '<code>number</code>', '<code>50</code>', '步长（米），每条射线采样间隔'],
            ['steps', '<code>number</code>', '<code>360</code>', '射线条数'],
            ['visibleColor', '<code>string</code>', "<code>'rgba(0,255,0,0.6)'</code>", '可见颜色'],
            ['invisibleColor', '<code>string</code>', "<code>'rgba(255,0,0,0.6)'</code>", '不可见颜色']
        ] },
        { type: 'note', warn: true, html: '依赖 <code>viewer.terrainProvider</code> 进行高程采样，使用前需先设置地形。' }
    ]
});

/* ============ InundationAnalysis ============ */
P('inundation', {
    title: 'InundationAnalysis 淹没分析',
    desc: '用一个平面/Polygon 显示水面，按时间动画推升高度模拟淹没过程。区域用 radius（圆）或 polygon（多边形）二选一。',
    blocks: [
        { type: 'code', code: `const flood = new InundationAnalysis({\n  center: [104.06, 30.66],\n  radius: 1000,          // 或 polygon: [[104.06,30.66], ...]\n  startHeight: 0,\n  endHeight: 100,\n  duration: 10\n})\nmap.add(flood)` },
        { type: 'h2', text: '构造参数 InundationOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['center', '<code>[lon, lat]</code>', '—', '中心点，必填'],
            ['startHeight', '<code>number</code>', '—', '起始高度（米）'],
            ['endHeight', '<code>number</code>', '—', '目标高度（米）'],
            ['radius', '<code>number</code>', '—', '淹没半径（米），与 polygon 二选一'],
            ['polygon', '<code>[[lon,lat], ...]</code>', '—', '多边形区域，与 radius 二选一'],
            ['duration', '<code>number</code>', '<code>10</code>', '动画时长（秒）'],
            ['color', '<code>string</code>', "<code>'#1e90ff'</code>", '水面颜色']
        ] }
    ]
});

/* ============ CutAndFill ============ */
P('cutandfill', {
    title: 'CutAndFill 挖填方',
    desc: '挖填方分析（简化版）：显示填挖对比区域，高程高于设计值为挖方（红），低于为填方（绿）。',
    blocks: [
        { type: 'code', code: `const cf = new CutAndFill({\n  positions: [[104.06, 30.66], [104.07, 30.66], [104.07, 30.67], [104.06, 30.67]],\n  designHeight: 500\n})\nmap.add(cf)` },
        { type: 'h2', text: '构造参数 CutAndFillOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['positions', '<code>[[lon,lat], ...]</code>', '—', '多边形顶点，必填'],
            ['designHeight', '<code>number</code>', '—', '设计高程（米），必填'],
            ['cutColor', '<code>string</code>', "<code>'rgba(255,0,0,0.5)'</code>", '挖方颜色'],
            ['fillColor', '<code>string</code>', "<code>'rgba(0,255,0,0.5)'</code>", '填方颜色'],
            ['isGround', '<code>boolean</code>', '<code>true</code>', '是否贴地']
        ] }
    ]
});

/* ============ LimitHeight ============ */
P('limitheight', {
    title: 'LimitHeight 限高分析',
    desc: '显示一个垂直拉伸的半透明红色多面体表示限高区域。',
    blocks: [
        { type: 'code', code: `const lh = new LimitHeight({\n  positions: [[104.06, 30.66], [104.07, 30.66], [104.07, 30.67], [104.06, 30.67]],\n  height: 100\n})\nmap.add(lh)` },
        { type: 'h2', text: '构造参数 LimitHeightOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['positions', '<code>[[lon,lat], ...]</code>', '—', '限高区域顶点，必填'],
            ['height', '<code>number</code>', '<code>100</code>', '限高高度（米）'],
            ['color', '<code>string</code>', "<code>'rgba(255,0,0,0.3)'</code>", '颜色']
        ] }
    ]
});

/* ============ Compass ============ */
P('compass', {
    title: 'Compass 指南针',
    desc: '指南针控件：旋转一个 DOM 指针跟随相机 heading，可选拖拽旋转俯仰角。',
    blocks: [
        { type: 'code', code: `map.add(new Compass({ position: { top: 20, right: 20 }, rotation: true }))` },
        { type: 'h2', text: '构造参数 CompassOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['id', '<code>string</code>', '自动创建', '指针 DOM id（必须存在）'],
            ['rotation', '<code>boolean</code>', '<code>false</code>', '是否启用拖拽旋转俯仰角'],
            ['position', '<code>{ left?, right?, top?, bottom? }</code>', '<code>{ top: 20, right: 20 }</code>', '位置（px）']
        ] }
    ]
});

/* ============ Zoom ============ */
P('zoom', {
    title: 'Zoom 缩放按钮',
    desc: '缩放控件（+ / − 按钮）：放大 = 视角拉近一半，缩小 = 视角拉远一倍。',
    blocks: [
        { type: 'code', code: `map.add(new Zoom({ position: { bottom: 80, right: 20 } }))` },
        { type: 'h2', text: '构造参数 ZoomOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>{ left?, right?, top?, bottom? }</code>', '<code>{ bottom: 80, right: 20 }</code>', '位置（px）']
        ] }
    ]
});

/* ============ DistanceLegend ============ */
P('distancelegend', {
    title: 'DistanceLegend 比例尺',
    desc: '比例尺控件：根据相机高度动态显示比例尺（m / km）。',
    blocks: [
        { type: 'code', code: `map.add(new DistanceLegend({ position: { bottom: 20, left: 20 } }))` },
        { type: 'h2', text: '构造参数 DistanceLegendOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>{ left?, right?, top?, bottom? }</code>', '<code>{ bottom: 20, left: 20 }</code>', '位置（px）']
        ] }
    ]
});

/* ============ EyeMap ============ */
P('eyemap', {
    title: 'EyeMap 鹰眼图',
    desc: '鹰眼图（缩略图）控件：一个小尺寸 viewer 同步主视角。',
    blocks: [
        { type: 'code', code: `map.add(new EyeMap({ position: { right: 20, bottom: 20 }, width: 200, height: 150 }))` },
        { type: 'h2', text: '构造参数 EyeMapOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>{ left?, right?, top?, bottom? }</code>', '<code>{ right: 20, bottom: 20 }</code>', '位置（px）'],
            ['width / height', '<code>number</code>', '<code>200 / 150</code>', '鹰眼尺寸'],
            ['url', '<code>string</code>', '高德卫星图', '底图 url 模板']
        ] }
    ]
});

/* ============ EChartsLayer ============ */
P('echarts', {
    title: 'EChartsLayer 图表叠加',
    desc: '在 Cesium 地图上叠加 ECharts 图表，series.data 可直接使用 [lng, lat, value?] 地理坐标。内部动态 import("echarts")，注册自定义 cesium 坐标系，监听 camera.changed + scene.preRender 自动重绘。需自行安装 echarts（peerDependency，可选）。',
    blocks: [
        { type: 'code', code: `import { EChartsLayer } from 'qing-cesium'\n\nconst chart = new EChartsLayer({\n  echartsOption: {\n    backgroundColor: 'transparent',\n    series: [{\n      type: 'scatter',\n      coordinateSystem: 'cesium',\n      data: [[104.06, 30.66, 10], [104.08, 30.68, 20]],\n      symbolSize: 20\n    }]\n  }\n})\nmap.add(chart)\n\nchart.setOption(newOption)   // 更新配置\nchart.getChart()             // 获取 echarts 实例` },
        { type: 'h2', text: '构造参数 EChartsLayerOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['echartsOption', '<code>EChartsOption</code>', '—', 'ECharts 配置项，必填'],
            ['pointerEvents', '<code>boolean</code>', '<code>false</code>', 'canvas 是否接收鼠标事件（默认不拦截地图交互）'],
            ['zIndex', '<code>number</code>', '<code>10</code>', 'overlay 的 z-index'],
            ['autoResize', '<code>boolean</code>', '<code>true</code>', '是否自动跟随相机重绘']
        ] },
        { type: 'note', html: '如需 3D 图表请额外 <code>import "echarts-gl"</code>。' }
    ]
});

/* ============ S3MTiles ============ */
P('s3m', {
    title: 'S3MTiles 三维切片',
    desc: 'SuperMap S3M 三维切片图层（轻量集成）。S3M 解析器由 SuperMap 改造版 Cesium 提供，使用者需先加载 SuperMap Cesium，并显式传入构造器或保证 window.Cesium.S3MTiles 存在，否则初始化时输出 warning 跳过。',
    blocks: [
        { type: 'code', code: `// 1. index.html 中先引入 SuperMap 改造版 Cesium\n// &lt;script src="/libs/SuperMap.Cesium.js"&gt;&lt;/script&gt;\n\n// 2. 传构造器\nimport { S3MTiles } from 'qing-cesium'\nconst s3m = new S3MTiles({\n  url: 'http://www.supermapol.com/realspace/services/3D-OBJ/rest/realspace',\n  position: [104.06, 30.66, 0],\n  S3MTilesConstructor: window.Cesium.S3MTiles,\n  flyTo: true\n})\nmap.add(s3m)` },
        { type: 'h2', text: '构造参数 S3MTilesOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['url', '<code>string</code>', '—', 'S3M 服务地址，必填'],
            ['position', '<code>[lon, lat, h?]</code>', '—', '重定位'],
            ['hpr', '<code>[heading, pitch, roll]</code>（度）', '<code>[0,0,0]</code>', '姿态'],
            ['scale', '<code>number</code>', '<code>1</code>', '缩放'],
            ['maximumScreenSpaceError', '<code>number</code>', '<code>16</code>', 'SSE'],
            ['flyTo', '<code>boolean</code>', '<code>false</code>', '加载完自动飞行定位'],
            ['flyToDuration', '<code>number</code>', '<code>1.5</code>', '飞行秒数'],
            ['S3MTilesConstructor', '<code>any</code>', '—', '显式传入 SuperMap 构造器（推荐）'],
            ['layerName', '<code>string</code>', '—', 'SuperMap 图层名']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['flyTo(duration?)', '飞行定位'],
            ['getNativeLayer()', '获取内部图层'],
            ['readyPromise', '加载完成 Promise'],
            ['show', '显隐控制']
        ] }
    ]
});

/* ============ ViewshedShadow ============ */
P('viewshedshadow', {
    title: 'ViewshedShadow 可视域阴影',
    desc: '可视域阴影分析（简化实现）：用半透明 ConeGeometry 表示阴影锥，GroundPrimitive EllipseGeometry 表示地面阴影范围，发光小球表示光源。',
    blocks: [
        { type: 'code', code: `const vss = new ViewshedShadow({\n  position: [104.06, 30.66, 150],\n  radius: 800,\n  direction: 60,     // 度，0=北 顺时针\n  pitch: 55\n})\nmap.add(vss)` },
        { type: 'h2', text: '构造参数 ViewshedShadowOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, height]</code>', '—', '光源坐标，必填'],
            ['radius', '<code>number</code>', '<code>500</code>', '阴影影响半径（米）'],
            ['direction', '<code>number</code>', '<code>45</code>', '光源方向（度，0=北 顺时针）'],
            ['pitch', '<code>number</code>', '<code>60</code>', '光源俯仰角（度）'],
            ['shadowColor', '<code>string</code>', "<code>'rgba(0,0,0,0.45)'</code>", '阴影颜色'],
            ['lightColor', '<code>string</code>', "<code>'#ffe082'</code>", '光源颜色'],
            ['showCone', '<code>boolean</code>', '<code>true</code>', '是否显示阴影锥'],
            ['showGround', '<code>boolean</code>', '<code>true</code>', '是否显示地面阴影'],
            ['segments', '<code>number</code>', '<code>32</code>', '锥体分段数']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['setPosition([lon, lat, h])', '更新光源位置'],
            ['setDirection(deg, pitch?)', '更新方向与俯仰'],
            ['getBoundingSphere()', '获取包围球']
        ] }
    ]
});

/* ============ EnvelopeRadar ============ */
P('enveloperadar', {
    title: 'EnvelopeRadar 包络雷达',
    desc: '包络雷达扫描图层（简化实现）：多层半透明包络椭圆 + 旋转扫描扇形（modelMatrix 旋转）+ 发光扫描线，由 scene.preUpdate 驱动动画。',
    blocks: [
        { type: 'code', code: `const radar = new EnvelopeRadar(\n  [{ position: [104.06, 30.66, 50] }],\n  { radius: [3000, 2000], color: 'rgba(255,80,80,0.4)', speed: 90 }\n)\nmap.add(radar)` },
        { type: 'h2', text: '数据 EnvelopeRadarItem[]' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['position', '<code>[lon, lat, h?]</code>', '—', '中心坐标，必填'],
            ['id / userData', '<code>—</code>', '—', 'id、自定义数据']
        ] },
        { type: 'h2', text: '样式 EnvelopeRadarStyle' },
        { type: 'table', headers: ['字段', '类型', '默认', '说明'], rows: [
            ['radius', '<code>number | [outer, inner]</code>', '<code>2000</code>', '半径；数组 = 双层包络'],
            ['color', '<code>string</code>', "<code>'rgba(0,180,255,0.35)'</code>", '包络颜色'],
            ['scanColor', '<code>string</code>', "<code>'#7df9ff'</code>", '扫描颜色'],
            ['height', '<code>number</code>', '<code>0</code>', '离地高度（米）'],
            ['isGround', '<code>boolean</code>', '<code>false</code>', '是否贴地'],
            ['speed', '<code>number</code>', '<code>60</code>', '扫描速度（度/秒）'],
            ['showRing / showScan', '<code>boolean</code>', '<code>true</code>', '是否显示外环 / 扫描扇形'],
            ['ringCount', '<code>number</code>', '<code>1</code>', '包络圈层数']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['setSpeed(degPerSec)', '设置扫描速度'],
            ['setColor(color)', '设置包络颜色']
        ] }
    ]
});

/* ============ Draw ============ */
P('draw', {
    title: 'Draw 绘制工具',
    desc: '交互绘制工具，支持点 / 线 / 面。注意：不继承 Layer，构造时直接传 viewer。',
    blocks: [
        { type: 'code', code: `const draw = new Draw(map.viewer, {\n  type: 'line',\n  color: '#fff',\n  onFinish: (res) =&gt; console.log(res.positions)  // [[lon,lat,h], ...]\n})\ndraw.start()    // 开始（左键加点，右键结束）\ndraw.stop()     // 停止\ndraw.clear()    // 清除绘制结果` },
        { type: 'h2', text: '构造参数 DrawOptions' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['viewer', '<code>Viewer</code>', '—', '第一个参数，Cesium viewer'],
            ['type', "<code>'point' | 'line' | 'polygon'</code>", '—', '绘制类型，必填'],
            ['color', '<code>string</code>', "<code>'#ffffff'</code>", '线/边颜色'],
            ['fillColor', '<code>string</code>', "<code>'rgba(255,255,255,0.3)'</code>", '面填充色'],
            ['onFinish', '<code>(res: { positions }) =&gt; void</code>', '—', '完成回调，positions 为经纬度+高度数组']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['start()', '开始绘制'],
            ['stop()', '停止绘制'],
            ['clear()', '清除绘制内容'],
            ['destroy()', '销毁']
        ] }
    ]
});

/* ============ MovePrimitive ============ */
P('moveprimitive', {
    title: 'MovePrimitive 拖拽 entity',
    desc: '鼠标左键拖拽移动 entity（可指定 entity，不指定则拖拽任意点中的 entity），拖拽过程回调经纬度+高度。',
    blocks: [
        { type: 'code', code: `const move = new MovePrimitive({\n  onMove: (coord) =&gt; console.log('移动中', coord),   // [lon, lat, h]\n  onEnd: (coord) =&gt; console.log('结束', coord)\n})\nmap.add(move)\n\nmove.enable()\nmove.disable()` },
        { type: 'h2', text: '构造参数 MovePrimitiveOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['entity', '<code>Entity</code>', '拖拽任意点中的', '指定可拖拽的 entity'],
            ['onMove', '<code>(coord: [lon, lat, h]) =&gt; void</code>', '空函数', '移动时回调'],
            ['onEnd', '<code>(coord: [lon, lat, h]) =&gt; void</code>', '空函数', '移动结束时回调']
        ] },
        { type: 'h2', text: '实例方法' },
        { type: 'table', headers: ['方法', '说明'], rows: [
            ['enable()', '开始监听拖拽'],
            ['disable()', '停止监听'],
            ['destroy()', '销毁']
        ] }
    ]
});

/* ============ KeyBoardEvent ============ */
P('keyboard', {
    title: 'KeyBoardEvent 键盘漫游',
    desc: '键盘控制相机前后左右上下移动，默认 W/A/S/D + 方向键（Q/E 升降）。',
    blocks: [
        { type: 'code', code: `const k = new KeyBoardEvent({ step: 50 })   // 步长 50 米\nmap.add(k)` },
        { type: 'h2', text: '构造参数 KeyBoardEventOption' },
        { type: 'table', headers: ['参数', '类型', '默认', '说明'], rows: [
            ['step', '<code>number</code>', '<code>10</code>', '移动步长（米）'],
            ['keys', '<code>{ forward?, backward?, left?, right?, up?, down? }</code>', 'W/A/S/D + 方向键', '自定义按键（string[]）'],
            ['enabled', '<code>boolean</code>', '<code>true</code>', '是否默认启用']
        ] }
    ]
});

/* ============ Utils ============ */
P('utils', {
    title: '工具函数',
    desc: '坐标转换、相机视角等工具函数，从 qing-cesium 直接导入。',
    blocks: [
        { type: 'code', code: `import {\n  cartesianToDegrees,  // Cartesian3 -&gt; [lon, lat, h]\n  degreesToCartesian,  // (lon, lat, h) -&gt; Cartesian3\n  getCameraView,       // (Camera) -&gt; { position, hpr }\n  flyTo,               // (viewer, position, hpr, duration) -&gt; Promise\n  radToDeg,            // 弧度 -&gt; 度\n  degToRad,            // 度 -&gt; 弧度\n  createHPR,           // (h, p, r) -&gt; HeadingPitchRoll\n  createUuid           // () -&gt; string\n} from 'qing-cesium'` },
        { type: 'h2', text: 'MovePrimitive / KeyBoardEvent 等工具类' },
        { type: 'p', html: '见左侧 <a href="#/apiDetail/moveprimitive">MovePrimitive</a> 与 <a href="#/apiDetail/keyboard">KeyBoardEvent</a> 页面。' }
    ]
});
