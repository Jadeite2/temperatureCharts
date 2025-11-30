// import dayjs from 'dayjs'
// 存放体温单的配置信息

export const timeNumber = [2, 6, 10, 14, 18, 22] // 时间展示
export const nightTime = [2, 18, 22] // 夜间红色高亮时间
export const leftTEXT = [
  ['(次/分),180', '160', '140', '120', '100', '80', '60', '40', '20'],
  ['(℃),42', '41', '40', '39', '38', '37', '36', '35', '34']
]
// 此处是显示数字的 要和leftTEXT保持一直
export const bodyTemperature = [34, 42]
export const starNumEnv = bodyTemperature[0] // 开始体温
export const endNumEnv = bodyTemperature[1] // 结束体温
export const heartRange = [20, 180]
export const INFO_KEYS = [[
  {
    name: '姓名',
    key: 'patientName'
  },
  {
    name: '年龄',
    key: 'age'
  },
  {
    name: '性别',
    key: 'sex'
  },
  {
    name: '床号',
    key: 'currentBed'
  }
  ],
  [
  {
    name: '科别',
    key: 'currentDept'
  },
  {
    name: '病区',
    key: 'currentWard'
  },
  {
    name: '入院日期',
    key: 'adminssTime'
  },
  {
    name: '住院号',
    key: 'registNo'
  }
  ]
]
export const TOP_KEYS = [
  {
    name: `日   期`,
    getValue: (i, renderData) => {
      const { sheetDetailList } = renderData.infoData
      return sheetDetailList[i].date || ''
    }
  },
  {
    name: '住院天数',
    getValue: (i, renderData) => {
      const { sheetDetailList } = renderData.infoData
      return sheetDetailList[i].registDays || ''
    }
  },
  {
    name: '手术后天数',
    getValue: (i, renderData) => {
      const { sheetDetailList } = renderData.infoData
      return sheetDetailList[i].oprnDays || ''
    }
  }
]
// 最底部的字段绘制
export const BOTTOM_KEYS = [
  {
    name: '入量(ml)',
    key: 'fluidIndata'
  },
  {
    name: '出量(ml)',
    key: 'fluidOutdata'
  },
  {
    name: '大便(次/日)',
    key: 'defecateQtydata'
  },
  {
    name: '小便(次/日)',
    key: 'urineTimesdata'
  },
  {
    name: '尿量(ml)',
    key: 'urineOutdata'
  },
  {
    name: '体重(kg)',
    key: 'weightdata'
  },
  {
    name: '身高(cm)',
    key: 'heightdata'
  }
]
export const HEAD_HEIGHT = 100 // 头部文字预留位置
export const LINE_HEIGHT = 20 // 一行的行高
export const textLeftMargin = 4 // 文字左边边距
export const TEXT_MARGIN_BOTTOM = 6 // 文字向上偏移量
export const symbolArrowHeight = 20
