// GitHub Releases 接口封装:类型定义与最新 release 拉取
//
// 为什么不只用 api.github.com：
// 1) 未认证调用按 IP 限流（60 次/小时），公共站点很容易打满，返回 403；
// 2) 部分网络环境把 api.github.com 解析到 127.0.0.1（GitHub 加速器 / hosts 条目），
//    浏览器会以「访问 loopback 地址空间」为由直接拦截（Private Network Access），
//    请求连发出都做不到，属于前端无法绕过的失败。
// 因此这里按「官方接口 → ungh.cc 镜像」顺序取数，任一成功即可；全部失败返回 null。

export interface Asset {
  name: string
  browser_download_url: string
  size: number
}

export interface Release {
  tag_name: string
  name: string | null
  published_at: string
  body: string | null
  assets: Asset[]
}

interface UnghAsset {
  downloadUrl: string
  size: number
}

interface UnghRelease {
  tag: string
  name: string | null
  publishedAt: string
  markdown: string | null
  assets?: UnghAsset[]
}

/** 单次请求超时：接口被劫持或网络半通时不能无限等 */
const REQUEST_TIMEOUT_MS = 8000

async function getJson<T>(url: string): Promise<T | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    // 网络失败 / 被私有网络访问策略拦截 / 超时
    return null
  } finally {
    clearTimeout(timer)
  }
}

/** ungh.cc 的资产只有下载链接，文件名从 URL 末段还原 */
function assetNameFromUrl(url: string): string {
  try {
    return decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '')
  } catch {
    return url.split('/').pop() ?? ''
  }
}

function fromUngh(release: UnghRelease): Release {
  return {
    tag_name: release.tag,
    name: release.name ?? null,
    published_at: release.publishedAt,
    body: release.markdown ?? null,
    assets: (release.assets ?? []).map((asset) => ({
      name: assetNameFromUrl(asset.downloadUrl),
      browser_download_url: asset.downloadUrl,
      size: asset.size,
    })),
  }
}

/** 拉取最新 release;主接口与镜像都失败时返回 null */
export async function fetchLatestRelease(repoName: string): Promise<Release | null> {
  const official = await getJson<Release>(
    `https://api.github.com/repos/${repoName}/releases/latest`,
  )
  if (official?.tag_name) return official

  const mirrored = await getJson<{ release?: UnghRelease }>(
    `https://ungh.cc/repos/${repoName}/releases/latest`,
  )
  if (mirrored?.release?.tag) return fromUngh(mirrored.release)

  return null
}
