// 站点级常量：站名、仓库、外链
export const SITE = {
  name: '不高山上',
  nameEn: 'Bugaoshan',
  tagline: '川大学生专属校园助手',
  license: 'AGPL-3.0',
  org: 'The-Brotherhood-of-SCU',
  repo: 'https://github.com/The-Brotherhood-of-SCU/Bugaoshan',
  docs: 'https://bugaoshan-docs.scubro.dev/',
  repoName: 'The-Brotherhood-of-SCU/Bugaoshan',
  releases: 'https://github.com/The-Brotherhood-of-SCU/Bugaoshan/releases/latest',
  appStore: 'https://apps.apple.com/cn/app/%E4%B8%8D%E9%AB%98%E5%B1%B1%E4%B8%8A/id6813305962',
  fDroid: 'https://f-droid.org/packages/io.github.the_brotherhood_of_scu.bugaoshan',
  sidestore: 'https://scubro.dev/Bugaoshan-sidestore/',
  // macOS 的签名、公证 DMG 由个人仓库独立分发（主仓库不产出 macOS 制品）
  macosReleases: 'https://github.com/wjlfish/Bugaoshan-macos/releases',
  harmonyTest: 'https://appgallery.huawei.com/apptest/4R0ngHwSmNP',
  // GitHub 下载加速镜像(gh-proxy)前缀:完整 GitHub 下载链接直接拼在其后
  mirrorPrefix: 'https://v4.gh-proxy.org/',
  // 官方 QQ 群号（取自 App 的 EULA：1102483776）。仅展示群号，不跳转。
  groupNumber: '1102483776',
  // QQ 群二维码内容（一键加群链接）
  groupUrl: 'https://qm.qq.com/q/aTufDyVwnS',
  contributing:
    'https://github.com/The-Brotherhood-of-SCU/Bugaoshan/blob/main/CONTRIBUTING.md',
  licenseUrl:
    'https://github.com/The-Brotherhood-of-SCU/Bugaoshan/blob/main/LICENSE',
  appstream: 'io.github.the_brotherhood_of_scu.bugaoshan',
} as const
