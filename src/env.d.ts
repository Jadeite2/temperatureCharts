/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
declare module './components/temperature-plus/components/temperature-chart/line' {
  export function init(data: any, individualRestriction: boolean, innerPageId: string): void
}
declare module './components/temperature-plus/components/temperature-chart/datas' {
  const data: any
  export default data
}
