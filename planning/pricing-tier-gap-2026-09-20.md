# 定价档位缺口 — 2026-09-20

## 事实

首笔付费委托成交于 2026-09-12，档位为 **$149（L2 咨询）**。

该档位来自 redesigned 之前的阶梯（见 `pricing-redesign-2026-07-24.md`、`pricing-audit-2026-07-25-conflicts-and-resolution.md`）。
现行线上档位为 **$199 / $499 / $649 + $450 升级**，四个 PayPal item id 为
`acceptance-check` / `full-journey` / `full-journey-upgrade` / `mdt-review`，
分布在 `pricing.html`、`ar-pricing.html`、`id-pricing.html`、`ru-pricing.html`、`mdt-review.html`。

**结论：$149 档位在线上已无入口。** 现存的 $149 字样只出现在
`medical-imaging.njk` 的「Specialist Second Opinion」产品上，与本档位无关。

## 决定（2026-09-20）

1. **不恢复 $149 入口。** 该档位不再对新客户开放。
2. **在途委托按原价走完。** 首笔委托继续按 $149 执行，不中途调价。这符合既有原则：
   完成中的单子按原价走，哪怕亏。
3. **不主动提供升级路径。** 若该客户自行询问更高档位的服务，再按 $499 档位单独处理为一次性报价。

## 后续动价前的检查项

调整任何公开价格前，先确认没有在途委托仍锚定旧价。隐藏成本的下调不受此限制。

## 未决

- 是否需要为 $149–$199 之间的价格敏感客群设计一档引流产品？暂不处理。
