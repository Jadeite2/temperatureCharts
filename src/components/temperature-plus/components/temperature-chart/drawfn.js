import * as d3 from 'd3-6'
import { symbol } from 'd3-shape'
import {
  HEAD_HEIGHT,
  LINE_HEIGHT,
  TOP_KEYS,
  BOTTOM_KEYS,
  symbolArrowHeight,
  textLeftMargin
} from './config'
export const iconDrawObj = {
  // 绘制圆形图标
  getDrawRoundIcon: ({
    content,
    data,
    x,
    y,
    pathData,
    fill = 'blue',
    stroke = 'blue',
    r = 5
  }) => {
    // 增加icon  红色空心
    content
      .append('g')
      .attr('fill', fill)
      .attr('stroke', stroke)
      .attr('stroke-width', 0.7)
      .selectAll('circle')
      .data(data)
      .join('circle')
      .attr('transform', i => {
        const yVal = y(i) || 0
        if (!yVal) {
          return 'scale(0)'
        } else {
          return ''
        }
      })
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', i => {
          if (y(i)) {
            return r
          } else {
            return 0
          }
      })
  },
  getDrawRoundIcon2: ({
    content,
    data,
    x,
    y,
    pathData,
    fill = 'red',
    stroke = 'red',
    r = 4
  }) => {
    // 增加icon  红色空心
    content
      .append('g')
      .attr('fill', fill)
      .attr('stroke', stroke)
      .attr('stroke-width', 0.7)
      .selectAll('circle')
      .data(data)
      .enter()
      .append('circle')
      .attr('transform', i => {
        const yVal = y(i) || 0
        if (!yVal) {
          return 'scale(0)'
        } else {
          return ''
        }
      })
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', i => {
        return pathData[i].innertype ? 3 : 5
      })
  },
  // 绘制虚线和圆形图标
  getDrawRoundLineIcon: ({
    content,
    data,
    x,
    y,
    fill = 'red',
    stroke = 'red',
    r = 5
  }) => {
    // 增加icon  红色空心
    content
    .append('g')
    .attr('fill', 'none')
    .attr('stroke', stroke)
    .attr('stroke-width', 1)
      .selectAll('line')
      .data(data)
      .join('line')
      .attr('x1', () => {
        return 690
      })
      .attr('y1', y)
      .attr('x2', function() {
        return 730
      })
      .attr('y2', y)
      .style('stroke-dasharray', '5, 4')
    content
      .append('g')
      .attr('fill', fill)
      .attr('stroke', stroke)
      .attr('stroke-width', 1)
      .selectAll('circle')
      .data(data)
      .join('circle')
      .attr('transform', i => {
        const yVal = y(i) || 0
        if (!yVal) {
          return 'scale(0)'
        }
        return ''
      })
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', i => {
        if (y(i)) {
          return r
        }
        return 0
      })
  },
  // 绘制圆形点图标
  getDrawRoundDotIcon: ({
    content,
    data,
    x,
    y,
    fill = 'white',
    stroke = 'blue',
    deepFill = 'blue',
    r = 6
  }) => {
    content
      .append('g')
      .attr('fill', fill)
      .attr('stroke', stroke)
      .attr('stroke-width', 1)
      .selectAll('circle')
      .data(data)
      .join('circle')
      .attr('transform', i => {
        const yVal = y(i) || 0
        if (!yVal) {
          return 'scale(0)'
        }
        return ''
      })
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', r)
      .clone()
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', 1)
      .attr('fill', deepFill)
  },
  // 绘制圆x
  getDrawRoundXIcon: ({
    content,
    data,
    x,
    y,
    fill = 'white',
    stroke = 'blue',
    deepFill = 'blue',
    r = 5
  }) => {
    content
    .append('g')
    .attr('fill', 'none')
    .attr('stroke', stroke)
    .attr('stroke-width', 1)
      .selectAll('line')
      .data(data)
      .join('line')
      .attr('transform', i => {
        let yVal = y
        if (typeof y === 'function') {
          yVal = y(i) || 0
        }
        if (!yVal) {
          return 'scale(0)'
        }
        return ''
      })
      .attr('x1', function(d) {
        return x(d) - 4
      })
      .attr('y1', function(d) {
        return y(d) - 4
      })
      .attr('x2', function(d) {
        return x(d) + 4
      })
      .attr('y2', function(d) {
        return y(d) + 4
      })
      .clone()
      .attr('x1', function(d) {
        return x(d) + 4
      })
      .attr('y1', function(d) {
        return y(d) - 4
      })
      .attr('x2', function(d) {
        return x(d) - 4
      })
      .attr('y2', function(d) {
        return y(d) + 4
      })
      content
      .append('g')
      .attr('fill', 'none')
      .attr('stroke', stroke)
      .attr('stroke-width', 1)
      .selectAll('circle')
      .data(data)
    .join('circle')
    .attr('transform', i => {
      const yVal = y(i) || 0
      if (!yVal) {
        return 'scale(0)'
      }
      return ''
    })
    .attr('cx', x)
    .attr('cy', y)
    .attr('r', r)
  },
  // 绘制x
  getDrawXIcon: ({ content, data, x, y, fill = 'blue', stroke = 'blue' }) => {
    content
      .append('g')
      .attr('fill', fill)
      .attr('stroke', stroke)
      .attr('stroke-width', 1)
      .selectAll('line')
      .data(data)
      .join('line')
      .attr('transform', i => {
        let yVal = y
        if (typeof y === 'function') {
          yVal = y(i) || 0
        }
        if (!yVal) {
          return 'scale(0)'
        }
        return ''
      })
      .attr('x1', function(d) {
        return x(d) - 4
      })
      .attr('y1', function(d) {
        return y(d) - 4
      })
      .attr('x2', function(d) {
        return x(d) + 4
      })
      .attr('y2', function(d) {
        return y(d) + 4
      })
      .clone()
      .attr('x1', function(d) {
        return x(d) + 4
      })
      .attr('y1', function(d) {
        return y(d) - 4
      })
      .attr('x2', function(d) {
        return x(d) - 4
      })
      .attr('y2', function(d) {
        return y(d) + 4
      })
  },
  // 绘制三角形
  drawThreeIcon: ({
    content,
    data,
    x,
    y,
    fill = 'blue',
    stroke = 'blue',
    riangle = 48
  }) => {
    // 蓝色三角形
    content
      .append('g')
      .attr('class', 'ceshiname')
      .selectAll('g')
      .data(data)
      .join('g')
      .attr('transform', i => {
        const yVal = y(i) || 0
        if (!yVal) {
          return 'scale(0)'
        }
        return `translate(${x(i)},${yVal})`
      })
      .append('path')
      .call(path => {
        const symbolThree = symbol()
        const symbolIndex = 5
        symbolThree.type(d3.symbols[symbolIndex])
        path
          .attr('d', symbolThree.size(riangle))
          .attr('fill', fill)
          .attr('stroke', stroke)
        // .transition()
        // .duration(1500)
        // .attr('d', symbolThree.size(48))
      })
  }
}

export function getG(svg, viewConfig) {
  return svg
    .append('g')
    .attr(
      'transform',
      `translate(${viewConfig.marginLeft},${viewConfig.marginTop +
        HEAD_HEIGHT})`
    )
}

// 设置数据
// allData 全部数据

export function getData(data) {
  // let rowsData = allData.rows
  let rowsData = []
  let _fake_data = JSON.parse(JSON.stringify(data))
  let infoData = JSON.parse(JSON.stringify(data)) // 个人信息
  let footerData = _fake_data.footerData
  const bodyData = [] // 口温
  const datasetAnus = [] // 腋温
  let datasetHeartRate = [] // 心率
  const anusData = [] // 肛温
  let earCool = [] // 额温
  let _datasetPulse = [] // 脉搏
  let dataCool = [] // 降温
  let dataHighCool = [] // 升温
  let datasetPain = [] // 呼吸数据
  let bPdata = [] // 血压
  let fluidIndata = [] // 入量
  let fluidOutdata = [] // 出量
  let defecateQtydata = [] // 大便次数
  let urineTimesdata = [] // 小便次数
  let urineOutdata = [] // 尿量
  let weightdata = [] // 体重
  let heightdata = [] // 身高
  let symbolGoUp = [] // 不升，拒测，或者外出
  let eventGoUp = [] // 事件文字列表（患者入院、转院、转科、出院、手术、分娩、介入、死亡等用红色字体记录在体温单的40～42℃横线之间的）
  let _datasetHeartRate = []
  let erWenData = [] // 耳温
  let _index = -1
  let _bodyDataLineData = []
  let _timeList = []
  _fake_data.sheetDetailList.map((item, index) => {
    item.vitalSignDetailList.map((val, index2) => {
      _index++
      datasetPain.push(val.breathe || '')
      // eventGoUp.push('皮试丨丨十五时三十三分' || '')
      eventGoUp.push(val.event || '')
      symbolGoUp.push(['外出', '拒测', '不升'].includes(val.temperatureStr) ? val.temperatureStr : '')
      // temperatureType温度类型: 1.耳温；2.额温；3.腋温；4.口温；5.肛温
      // temperatureChangeType: 升(降)温类型1:未填,2:升温,3:降温,4:不升
      earCool.push({ index: _index, date: item.date, value: val.temperatureType === '2' ? val.temperatureStr : '' })
      erWenData.push({ index: _index, date: item.date, value: val.temperatureType === '1' ? val.temperatureStr : '' })
      bodyData.push({ index: _index, date: item.date, value: val.temperatureType === '4' ? val.temperatureStr : '' })
      datasetAnus.push({ index: _index, date: item.date, value: val.temperatureType === '3' ? val.temperatureStr : '' })
      anusData.push({ index: _index, date: item.date, value: val.temperatureType === '5' ? val.temperatureStr : '' })
      if (val.temperatureChangeType === '3') {
        dataCool.push({ index: _index, date: item.date, value: val.temperatureStr || '', temperatureChange: val.temperatureChange || '' })
      }
      if (val.temperatureChangeType === '2') {
        dataHighCool.push({ index: _index, date: item.date, value: val.temperatureStr || '', temperatureChange: val.temperatureChange || '' })
      }
      _bodyDataLineData.push({ index: _index, date: item.date, value: val.temperatureStr * 1 || '' })
      _datasetPulse.push({ index: _index, date: item.date, value: val.pulse || '' }) // 脉搏
      _datasetHeartRate.push({ index: _index, date: item.date, value: val.heartRate || '' }) // 心率
      _timeList.push({ timeperiod: val.timeperiod || '', isNightTime: val.isNightTime || '' }) // isNightTime 是否夜间时间1:是0:否
    })
    bPdata.push(item.rjxy || '') // 日间血压
    bPdata.push(item.yjxy || '') // 夜间血压
    fluidIndata.push(item.fluidIn || '') // 入量
    fluidOutdata.push(item.fluidOut || '') // 出量
    defecateQtydata.push(item.defecateQty || '') // 大便次数
    urineTimesdata.push(item.urineTimes || '') // 小便次数
    urineOutdata.push(item.urineOut || '') // 尿量
    weightdata.push(item.weight || '') // 体重
    heightdata.push(item.height || '') // 身高
  })
  _datasetPulse.map((v, i) => {
    // 判断脉搏和心率是否有相交
    if (_datasetHeartRate.filter((v2, i2) => v2.value * 1 === v.value * 1 && i2 === i).length > 0) {
      v.innertype = 1
    }
     // 判断脉搏和体温是否有相交
    // if (_bodyDataLineData.filter((v2, i2) => v2.value * 20 === v.value && i2 === i).length > 0) {
    //   v.innertype = 2
    //   // 存储相交的体温数据做定位悬浮窗Y轴计算使用
    //   v.intersectTemperatureDATA = _bodyDataLineData.filter((v2, i2) => v2.value === v.value && i2 === i)[0]
    // }
    return v
  })
  console.log(_datasetPulse, '_datasetPulse')
  // const mergeTag = setMergeTag(_datasetPulse, _datasetHeartRate)
  // console.log(mergeTag, '【合并标记，标记内容】')
  let bodyDataLineData = [] // 口温线条
  // 模拟折断（数组嵌套多个数组）
  // brokenLineData.push(_earCool.slice(0, 10))
  // brokenLineData.push(_earCool.slice(15))
  let datasetPulse = [] // 脉搏
  datasetPulse.push(_datasetPulse)
  datasetHeartRate.push(_datasetHeartRate)
  bodyDataLineData.push(_bodyDataLineData) // 住院7天的温度折线
  rowsData = JSON.parse(JSON.stringify(_bodyDataLineData))
  const allTemperatureData = [bodyData, datasetAnus, anusData, earCool, datasetAnus] // 所有的温度记录
  const title = `${infoData.orgName}体温单`
  return {
    title,
    infoData,
    datasetHeartRate,
    bodyData,
    datasetAnus, // 腋温图标点位
    anusData, // 肛温
    earCool,
    erWenData,
    allTemperatureData,
    datasetPulse,
    // mergeTag,
    dataCool,
    _timeList,
    dataHighCool, // 升温
    bodyDataLineData, // 口温线条
    datasetPain, // 呼吸
    bPdata, // 血压
    fluidIndata, // 入量
    fluidOutdata, // 出量
    defecateQtydata, // 大便次数
    urineTimesdata, // 小便次数
    urineOutdata, // 尿量
    weightdata, // 体重
    heightdata, // 身高
    footerData, // 页脚
    symbolGoUp, // 不升拒测外出
    eventGoUp, // 事件
    rowsData
  }
}

export function drawTopMask(svg, viewConfig) {
  // ===================== //
  // 遮罩层挡住超出的折线     //
  // =====================//
  svg
    .append('g')
    .attr(
      'transform',
      `translate(${viewConfig.marginLeft},${HEAD_HEIGHT - LINE_HEIGHT})`
    )
    .append('rect')
    .attr('class', 'mask-rect')
    .attr('x', 0)
    .attr('y', -100)
    .attr('width', viewConfig.contentWidth)
    // 2.5是上下的一个区域    1 是原来有 2的宽度
    .attr('height', LINE_HEIGHT * (TOP_KEYS.length + 7.5 + 1) - 1)
    .attr('stroke', viewConfig.stroke)
    .attr('fill', '#fff')
    .attr('style', 'stroke-width: 0')

  drawTopVerticalLine(svg, viewConfig)
}

export function drawTopVerticalLine(svg, viewConfig) {
  // 补上下竖线
  let start = viewConfig.step
  const lineG = getG(svg, viewConfig)
    .append('g')
    .attr('class', 'maskline-top')
  while (start < viewConfig.contentWidth) {
    lineG
      .append('line')
      .attr('fill', 'stroke')
      .attr('x1', start)
      .attr('y1', 0)
      .attr('y2', start === 120 ? (TOP_KEYS.length + 1) * LINE_HEIGHT : (TOP_KEYS.length) * LINE_HEIGHT)
      .attr('x2', start)
      .attr('stroke', start > viewConfig.step ? '#000' : viewConfig.stroke)
      .attr('stroke-width', 2)
    start = start + viewConfig.step
  }
}

export function drawBottomMask(svg, viewConfig) {
  const g = getG(svg, viewConfig)
  // 遮罩层挡住超出的折线
  g.append('rect')
    .attr('class', 'mask-rect')
    .attr('x', 0)
    .attr('y', viewConfig.bottomKeysPosStart + viewConfig.micoStep * 2 + 1)
    .attr('width', viewConfig.contentWidth)
    .attr('height', LINE_HEIGHT * (BOTTOM_KEYS.length + 5))
    .attr('stroke', viewConfig.stroke)
    .attr('fill', '#fff')
    .attr('style', 'stroke-width: 0')
  drawBottomMaskLine(svg, viewConfig)
}

function drawBottomMaskLine(svg, viewConfig) {
  // 补上下竖线
  let start = viewConfig.step
  const lineG = getG(svg, viewConfig)
    .append('g')
    .attr('class', 'maskline')
  while (start < viewConfig.contentWidth) {
    lineG
      .append('line')
      .attr('fill', 'stroke')
      .attr('x1', start)
      .attr('y1', viewConfig.bottomKeysPosStart)
      .attr('y2', viewConfig.tableHeight)
      .attr('x2', start)
      .attr('stroke', start > viewConfig.step ? '#000' : viewConfig.stroke)
      .attr('style', start === 120 ? 'stroke-width: 2' : 'stroke-width: 1')
    start = start + viewConfig.step
  }
}

// 绘制特殊事件文字
export function drawSpecialText(svg, viewConfig, textData) {
  const g = getG(svg, viewConfig)
  g.append('g')
    .selectAll('text')
    .data(textData)
    .join('text')
    .attr('style', 'font-size:14px; fill: red;')
    .attr('class', 'mytext')
    .html((d, i) => {
      const texts = (d?.value || '').split('')
      return texts
        .map((text, i) => {
          return `<tspan dx="${
            i === 1 ? -14 : i === 0 ? 0 : Number(text) ? -8 : -14
          }" dy="${20}">${text}</tspan>`
        })
        .join('')
    })
    .attr(
      'x',
      (d, i) => viewConfig.step + i * viewConfig.micoStep + textLeftMargin
    )
    .attr('y', () => {
      return viewConfig.topKeysPos - textLeftMargin
    })
}

// 绘制特殊事件文字底部
export function drawBottomSpecialText(svg, viewConfig, textData) {
  const g = getG(svg, viewConfig)
  console.log(viewConfig)
  g.append('g')
    .selectAll('text')
    .data(textData)
    .join('text')
    .attr('style', 'font-size:14px; fill: #333;')
    .attr('class', 'mytext')
    .html((d, i) => {
      // 拆分文字成数组使其能做循环后上下排列
      const texts = (d?.value || '').split('')
      return texts
        .map((text, i) => {
          return `<tspan dx="${
            i === 1 ? -14 : i === 0 ? 0 : Number(text) ? -8 : -14
          }" dy="${20}">${text}</tspan>`
        })
        .join('')
    })
    .attr(
      'x',
      (d, i) => viewConfig.step + i * viewConfig.micoStep + textLeftMargin
    )
    .attr('y', d => {
      const texts = (d?.value || '').split('')
      return viewConfig.bottomKeysPosStart - texts.length * LINE_HEIGHT - 66
    })
}
// 绘制特殊事件文字底部
export function drawTopEventSpecialText(svg, viewConfig, textData) {
  const g = getG(svg, viewConfig)
  g.append('g')
    .selectAll('text')
    .data(textData)
    .join('text')
    .attr('style', 'font-size:14px; fill: red;')
    .attr('class', 'mytext')
    .html((d, i) => {
      // 拆分文字成数组使其能做循环后上下排列
      // 英文字符会造成偏移所以要替换成汉字字符
      const texts = d ? (d || '').replace(/(\|\|)/g, '丨丨').split('') : (d || '').split('')
      return texts.map((text, i) => {
          return `<tspan dx="${
            i === 0 ? 0 : -14
          }" dy="${20}">${text}</tspan>`
        }).join('')
    })
    .attr(
      'x',
      (d, i) => viewConfig.step + i * viewConfig.micoStep + textLeftMargin
    )
    .attr('y', 100 - 6)
}
export function drawBottomAndTopSpecialText(svg, viewConfig, textData) {
  const g = getG(svg, viewConfig)
  g.append('g')
    .selectAll('text')
    .data(textData)
    .join('text')
    .attr('style', 'font-size:14px; fill: #333;')
    .attr('class', 'mytext')
    .html((d, i) => {
      // 拆分文字成数组使其能做循环后上下排列
      const texts = (d || '').split('')
      return texts
        .map((text, i) => {
          return `<tspan dx="${
            i === 1 ? -14 : i === 0 ? 0 : Number(text) ? -8 : -14
          }" dy="${20}">${text}</tspan>`
        })
        .join('')
    })
    .attr(
      'x',
      (d, i) => viewConfig.step + i * viewConfig.micoStep + textLeftMargin
    )
    .attr('y', d => {
      const texts = (d).split('')
      let _addTop = d === '不升' ? 0 : 100 // 不升需要在35度线以下
      return viewConfig.bottomKeysPosStart - texts.length * LINE_HEIGHT - 66 + _addTop
    })
}

// 绘制箭头
export function initArrow(svg) {
  const arrowMarkerRed = svg
    .append('defs')
    .append('marker')
    .attr('id', 'redArrow')
    .attr('markerUnits', 'strokeWidth')
    .attr('markerWidth', '12')
    .attr('markerHeight', '12')
    .attr('viewBox', '0 0 12 12')
    .attr('refX', '6')
    .attr('refY', '6')
    .attr('orient', 'auto')
  const arrowPath = 'M2,2 L10,6 L2,10 L6,6 L2,2'
  arrowMarkerRed
    .append('path')
    .attr('d', arrowPath)
    .attr('fill', 'red')
  const arrowMarkerBlue = svg
    .append('defs')
    .append('marker')
    .attr('id', 'blueArrow')
    .attr('markerUnits', 'strokeWidth')
    .attr('markerWidth', '12')
    .attr('markerHeight', '12')
    .attr('viewBox', '0 0 12 12')
    .attr('refX', '6')
    .attr('refY', '6')
    .attr('orient', 'auto')
  arrowMarkerBlue
    .append('path')
    .attr('d', arrowPath)
    .attr('fill', 'blue')
}

export function lineArrow({ svg, viewConfig, scale, data } = {}) {
  const g = getG(svg, viewConfig)
  const vaildData = data.filter(item => item)
  // 绘制直线
  g.selectAll('line')
    .data(vaildData)
    .join('line')
    .attr('x1', (d, i) => {
      return scale(d.index) + +viewConfig.X_OFFSET
    })
    .attr('y1', (d, i) => {
      if (d.ismax) {
        // 顶部箭头
        return viewConfig.topKeysPos + symbolArrowHeight * 1.5
      } else {
        // 底部箭头
        return viewConfig.bottomKeysPosStart - symbolArrowHeight * 1.5
      }
    })
    .attr('x2', (d, i) => {
      return scale(d.index) + +viewConfig.X_OFFSET
    })
    .attr('y2', (d, i) => {
      if (d.ismax) {
        // 顶部箭头
        return viewConfig.topKeysPos + symbolArrowHeight / 2
      } else {
        // 底部箭头
        return viewConfig.bottomKeysPosStart - symbolArrowHeight / 2
      }
    })
    .attr('stroke', d => {
      return d.ismax ? 'red' : 'blue'
    })
    .attr('stroke-width', 2)
    .attr('marker-end', (d, i) => {
      return d.ismax ? 'url(#redArrow)' : 'url(#blueArrow)'
    })
  g.selectAll('text')
    .data(vaildData)
    .join('text')
    .attr('class', 'desctextname')
    .html((item, i) => {
      const value = `${item.sourceValue}`.split('')
      const dotIndex = value.indexOf('.')
      return value
        .map((d, index) => {
          let y
          let multiple = index
          let addition = 0 // dot height
          if (item.ismax) {
            if (index >= dotIndex) {
              addition = 8
              multiple = index - 1
            }
            y =
              viewConfig.topKeysPos +
              symbolArrowHeight * 1.5 +
              (2 + multiple * 1.5) * viewConfig.X_OFFSET +
              addition
          } else {
            if (index >= dotIndex) {
              addition = 9
              multiple = index - 1
            }
            y =
              viewConfig.bottomKeysPosStart -
              (2 + (value.length - multiple) * 1.5) * viewConfig.X_OFFSET +
              addition
          }
          return `
              <tspan rotate="90" x="${scale(item.index) +
                viewConfig.X_OFFSET -
                4}"
              y="${y}">${d}</tspan>`
        })
        .join('')
    })
    .attr('x', (item, i) => {
      return scale(item.index) + viewConfig.X_OFFSET - 4
    })
    .attr('y', item => {
      if (item.ismax) {
        return (
          viewConfig.topKeysPos + symbolArrowHeight * 1.5 + LINE_HEIGHT / 2
        )
      } else {
        return (
          viewConfig.bottomKeysPosStart -
          symbolArrowHeight / 2 -
          LINE_HEIGHT / 2
        )
      }
    })
    .attr('style', item => {
      return `font-size:14px;fill:${
        item.ismax ? 'red' : 'blue'
      };font-weight: bold;`
    })
}
