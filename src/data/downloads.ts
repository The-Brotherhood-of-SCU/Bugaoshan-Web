import { SITE } from './site'

export type Status = 'released' | 'beta' | 'adapting' | 'group'

export interface PlatformItem {
  id: 'android' | 'windows' | 'ios' | 'macos' | 'harmonyos' | 'linux'
  name: string
  subName: string
  icon: string
  status: Status
  note: string
  specs: string[]
  // released: 跳转链接；group: QQ群号
  href?: string
  hrefSecondary?: string
  groupNumber?: string
  hasQr?: boolean
}

export const platforms: PlatformItem[] = [
  {
    id: 'android',
    name: 'Android',
    subName: '安卓客户端',
    icon: 'android',
    status: 'released',
    note: '支持 Android 8.0 及以上版本，支持一键课表小组件与校园网无感认证。',
    specs: ['ARM64 / 通用 APK', '自动更新', 'F-Droid', '桌面小组件'],
    href: SITE.releases,
    hrefSecondary: SITE.fDroid,
    hasQr: true,
  },
  {
    id: 'windows',
    name: 'Windows',
    subName: '桌面客户端',
    icon: 'windows',
    status: 'released',
    note: '支持 64 位 Windows 10 及以上系统，便携免安装，解压即用。',
    specs: ['x64 架构', '便携 ZIP 包', '原生桌面体验'],
    href: SITE.releases,
  },
  {
    id: 'ios',
    name: 'iOS / iPadOS',
    subName: '苹果客户端 · App Store',
    icon: 'apple',
    status: 'released',
    note: '已正式上架苹果 App Store，支持灵动岛与实时活动，适配 iPhone 与 iPad。',
    specs: ['App Store 官方版', '实时活动 / 灵动岛', '支持 iOS 16.1+'],
    href: SITE.appStore,
    hrefSecondary: SITE.sidestore,
    hasQr: true,
  },
  {
    id: 'macos',
    name: 'macOS',
    subName: '苹果桌面客户端 · App Store / DMG',
    icon: 'apple',
    status: 'released',
    note: '支持 macOS 13 及以上系统，Apple Silicon 与 Intel 通用；课表小组件需 macOS 14。',
    specs: ['App Store 官方版', 'Apple Silicon + Intel', '签名公证 DMG'],
    href: SITE.appStore,
    hrefSecondary: SITE.macosReleases,
  },
  {
    id: 'harmonyos',
    name: 'HarmonyOS',
    subName: '鸿蒙客户端',
    icon: 'harmonyos',
    status: 'beta',
    note: '面向 HarmonyOS NEXT 纯血鸿蒙适配中，处于邀测阶段，欢迎加群了解进度。',
    specs: ['NEXT 架构适配', 'AppGallery 邀测', '功能同步中'],
    href: SITE.harmonyTest,
    groupNumber: SITE.groupNumber,
  },
  {
    id: 'linux',
    name: 'Linux',
    subName: '桌面客户端',
    icon: 'linux',
    status: 'released',
    note: '支持主流 Linux 桌面发行版，提供 x64 归档包，也可从源码构建。',
    specs: ['x64 架构', 'linux_x64.tar.gz', '开源透明'],
    href: SITE.releases,
  },
]
