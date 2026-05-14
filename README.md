# sysdig-snyk-sca-demo

Sysdig × Snyk SCA Enrichment 検証用のサンプルアプリ。

意図的に脆弱な dependency を `package.json` に含めて、Runtime Vulnerability Findings 上で Snyk の Source Code / Repository 情報が enrich されるかを確認する。

## 含まれる脆弱性 (一例)

| Package | Version | 既知 CVE 例 |
|---|---|---|
| lodash | 4.17.4 | CVE-2019-10744 (Prototype Pollution) |
| minimist | 1.2.0 | CVE-2020-7598, CVE-2021-44906 |
| axios | 0.21.0 | CVE-2020-28168 (SSRF) |
| node-fetch | 2.6.0 | CVE-2022-0235 |
| ws | 7.4.0 | CVE-2021-32640 |
| moment | 2.29.1 | CVE-2022-31129 (ReDoS) |
| qs | 6.5.2 | CVE-2022-24999 |
| express | 4.17.1 | 多数 |

## 検証シナリオ

`org.opencontainers.image.source` OCI label を image に埋めて GKE 上で稼働させ、Sysdig Runtime Vulnerability Findings → Snyk enrichment を確認する。

詳細は親ディレクトリの検証シナリオドキュメントを参照。
