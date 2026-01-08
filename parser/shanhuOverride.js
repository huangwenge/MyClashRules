// DNS配置
const dnsConfig = {
  "enable": true,
  "listen": "0.0.0.0:1053",
  "ipv6": false,
  "respect-rules": true,
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "28.0.0.1/8",
  "fake-ip-filter-mode": "blacklist",
  "fake-ip-filter": [
    "*",
    "+.lan",
    "+.local",
    "rule-set:private_domain",
    "rule-set:cn_domain",
    "+.msftconnecttest.com",
    "+.msftncsi.com",
    "time.*.com",
    "+.market.xiaomi.com"
  ],
  "default-nameserver": ["223.5.5.5"],
  "proxy-server-nameserver": ["8.8.8.8"],
  "nameserver": ["223.5.5.5", "119.29.29.29"]
}

// 规则集通用配置
const ruleProviderCommon = {
  "type": "http",
  "interval": 86400
}

// 域名规则集通用配置
const ruleProviderDomain = {
  ...ruleProviderCommon,
  "behavior": "domain",
  "format": "mrs"
}

// IP规则集通用配置
const ruleProviderIP = {
  ...ruleProviderCommon,
  "behavior": "ipcidr",
  "format": "mrs"
}

// 经典规则集通用配置
const ruleProviderClass = {
  ...ruleProviderCommon,
  "behavior": "classical",
  "format": "text"
}

// 规则集配置
const ruleProviders = {
  "private_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/private.mrs"
  },
  "proxylite": {
    ...ruleProviderClass,
    "url": "https://raw.githubusercontent.com/qichiyuhub/rule/refs/heads/main/proxy.list"
  },
  "ai": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs"
  },
  "youtube_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/youtube.mrs"
  },
  "google_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google.mrs"
  },
  "github_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/github.mrs"
  },
  "telegram_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/telegram.mrs"
  },
  "netflix_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/netflix.mrs"
  },
  "paypal_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/paypal.mrs"
  },
  "onedrive_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/onedrive.mrs"
  },
  "microsoft_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft.mrs"
  },
  "apple_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple.mrs"
  },
  "speedtest_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/ookla-speedtest.mrs"
  },
  "tiktok_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tiktok.mrs"
  },
  "geolocation-!cn": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/geolocation-!cn.mrs"
  },
  "cn_domain": {
    ...ruleProviderDomain,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
  },
  "private_ip": {
    ...ruleProviderIP,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/private.mrs"
  },
  "cn_ip": {
    ...ruleProviderIP,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs"
  },
  "google_ip": {
    ...ruleProviderIP,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/google.mrs"
  },
  "telegram_ip": {
    ...ruleProviderIP,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/telegram.mrs"
  },
  "netflix_ip": {
    ...ruleProviderIP,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/netflix.mrs"
  },
  "apple_ip": {
    ...ruleProviderIP,
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/apple.mrs"
  }
}

// 规则
const rules = [
  "RULE-SET,private_ip,直连,no-resolve",
  "RULE-SET,private_domain,直连",
  "DOMAIN-SUFFIX,qichiyu.com,🚀 默认代理",
  "RULE-SET,proxylite,🚀 默认代理",
  "RULE-SET,ai,🤖 ChatGPT",
  "RULE-SET,github_domain,👨🏿‍💻 GitHub",
  "RULE-SET,youtube_domain,📹 YouTube",
  "RULE-SET,google_domain,🍀 Google",
  "RULE-SET,onedrive_domain,🐬 OneDrive",
  "RULE-SET,microsoft_domain,🪟 Microsoft",
  "RULE-SET,apple_domain,直连",
  "RULE-SET,tiktok_domain,🎵 TikTok",
  "RULE-SET,telegram_domain,📲 Telegram",
  "RULE-SET,netflix_domain,🎥 NETFLIX",
  "RULE-SET,paypal_domain,💶 PayPal",
  "RULE-SET,apple_ip,直连",
  "RULE-SET,google_ip,🍀 Google",
  "RULE-SET,netflix_ip,🎥 NETFLIX",
  "RULE-SET,telegram_ip,📲 Telegram",
  "RULE-SET,geolocation-!cn,🚀 默认代理",
  "RULE-SET,cn_domain,直连",
  "RULE-SET,cn_ip,直连",
  "MATCH,🐟 漏网之鱼"
]

// 代理组通用配置
const groupBaseOption = {
  "interval": 300,
  "timeout": 3000,
  "url": "https://www.google.com/generate_204",
  "lazy": true,
  "max-failed-times": 3,
  "hidden": false
}

// 程序入口
function main(config) {
  const proxyCount = config?.proxies?.length ?? 0
  const proxyProviderCount =
    typeof config?.["proxy-providers"] === "object" ? Object.keys(config["proxy-providers"]).length : 0
  if (proxyCount === 0 && proxyProviderCount === 0) {
    throw new Error("配置文件中未找到任何代理")
  }

  // 覆盖原配置中DNS配置
  config["dns"] = dnsConfig

  // 添加直连代理节点
  if (!config.proxies) {
    config.proxies = []
  }
  config.proxies.unshift({
    "name": "直连",
    "type": "direct"
  })

  // 覆盖原配置中的代理组
  config["proxy-groups"] = [
    {
      ...groupBaseOption,
      "name": "🚀 默认代理",
      "type": "select",
      "proxies": ["直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "📹 YouTube",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🍀 Google",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🤖 ChatGPT",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "👨🏿‍💻 GitHub",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🐬 OneDrive",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🪟 Microsoft",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🎵 TikTok",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "📲 Telegram",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🎥 NETFLIX",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "💶 PayPal",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    },
    {
      ...groupBaseOption,
      "name": "🐟 漏网之鱼",
      "type": "select",
      "proxies": ["🚀 默认代理", "直连"],
      "include-all": true
    }
  ]

  // 覆盖原配置中的规则
  config["rule-providers"] = ruleProviders
  config["rules"] = rules

  // 返回修改后的配置
  return config
}
