const times = ['02:00:00', '06:00:00', '10:00:00', '14:00:00', '18:00:00', '22:00:00']

function makeVital(dayIndex: number, date: string) {
  return times.map((t, i) => {
    const tp = ['1', '2', '3', '4', '5'][i % 5]
    const tempVal = ['36.5', '36.8', '37', '37.5', '38'][i % 5]
    const pulseVal = ['65', '70', '75', '80', '85', '90'][i % 6]
    const heartVal = ['68', '72', '76', '82', '86', '92'][i % 6]
    const breatheVal = ['18', '18', '20', '20', '22', '22'][i % 6]
    const isNight = t === '22:00:00' || t === '02:00:00' ? '1' : '0'
    const timeperiod = t.replace(':00:00', '')
    const changeType = i === 3 ? '3' : i === 4 ? '2' : '1'
    const changeVal = i === 3 ? '36.0' : i === 4 ? '38.5' : ''
    return {
      breathe: breatheVal,
      event: dayIndex === 0 && i === 2 ? '入院' : '',
      temperatureStr: tempVal,
      temperatureType: tp,
      temperatureChangeType: changeType,
      temperatureChange: changeVal,
      pulse: pulseVal,
      heartRate: heartVal,
      timeperiod,
      isNightTime: isNight
    }
  })
}

const sheetDetailList = [
  '2022-03-25',
  '2022-03-26',
  '2022-03-27',
  '2022-03-28',
  '2022-03-29',
  '2022-03-30',
  '2022-03-31'
].map((date, idx) => ({
  date,
  vitalSignDetailList: makeVital(idx, date),
  rjxy: '120/80',
  yjxy: '110/70',
  fluidIn: '1500',
  fluidOut: '1200',
  defecateQty: '1',
  urineTimes: '5',
  urineOut: '1200',
  weight: (65 + idx).toString(),
  height: '170'
}))

const mockSheet = {
  orgName: '示例医院',
  footerData: '第1周',
  sheetDetailList
}

export default mockSheet

