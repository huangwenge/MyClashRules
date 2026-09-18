# nameserver-policy 两处调整

仅改 `nameserver-policy`，不动 `fake-ip-filter` / `direct-nameserver` / 公司内网 DNS。

## 1. 拆出 fakeipfilter_domain

`fakeipfilter_domain` 含 STUN/Xbox 等境外域，和 `cn_domain` 绑在一起会被 AliDNS 抢答。

仍留在 `fake-ip-filter` 里发真 IP；解析回落到 `nameserver`（8.8.8.8 等走默认代理）。

## 2. 国内 DNS 去重

`tls://223.5.5.5` 与 `https://223.5.5.5/dns-query` 同 IP，并发浪费。换成 DNSPod：`https://120.53.53.53/dns-query`。

## 改动

`config.yaml` 与 `config-public.yaml` 同步：

```yaml
"rule-set:private_domain,cn_domain,apple-cn,microsoft@cn,category-games@cn":
  - https://223.5.5.5/dns-query
  - https://223.6.6.6/dns-query
  - https://120.53.53.53/dns-query
```

公司域 `+.51.nb,... → 10.0.x` 不变。
