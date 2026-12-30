# 実験データの保存状況

2026-12-27 の研究プロトタイプで取得した実測値です。ここにある集計は元の実験ログから転記したもので、再計測した値ではありません。独立した盲検評価ではありません。

- `stress.json`: 40問の追加評価の全結果
- `browser-smoke.json`: オフラインブラウザ確認結果
- `unit-tests.txt`: 元の自動テスト結果

以下の大容量ログ・画像は、GitHubへの初回移行時の転送制約により未登録です。元の Research-Symbool.zip に含まれています。現在版の開発・検証結果はルートから `node scripts/evaluate.cjs --development` と `node scripts/evaluate.cjs` で再生成可能です（処理時間等は環境に依存）。v0のログは再生成値で置き換えないでください。画像は `python scripts/browser_smoke.py` で再撮影できます。

| 元ファイル | バイト数 | SHA-256 |
|---|---:|---|
| development-v0.json | 11547627 | 7b3cd9ea4d8befd57dbb56cfcbe9b510029d8f4e7554ede4bf06d552d5ed521e |
| validation-v0.json | 11538377 | 1a7787a892a30801a1e843ab38baee513a67859814f34848495a06a528fed26a |
| development.json | 11319611 | 19cc48aa4c35f6d4f018e638760126409dd1e36cb1400e605eabacf7cff9e369 |
| validation.json | 11309343 | 6d0eb1d35bd6f8e69d92791ab98b132d7b035f4c130c152a195d920fd7f6eb6c |
| browser-playground.png | 110264 | 8c4772e13a0e5e707040e5ae85032ffc6834d4d44504b5e51e819c9880a122c0 |
| browser-dashboard.png | 262089 | 012465da8a4f9fd50717fed1c209400c5f401035b322a705e1db0d2260e02076 |

## 元の合成検証結果（各1440件、うち二値1050件）

| 方式 | v0 3値正答率 | 改良版3値正答率 | v0強制二値正答率 | 改良版強制二値正答率 |
|---|---:|---:|---:|---:|
| random | 36.53% | 36.53% | 50.10% | 50.10% |
| majority | 54.17% | 54.17% | 74.29% | 74.29% |
| keyword | 27.08% | 27.08% | 37.14% | 37.14% |
| dictionary | 47.92% | 56.25% | 45.71% | 57.14% |
| semantic | 47.92% | 56.25% | 45.71% | 57.14% |
| logic | 58.33% | 70.83% | 57.14% | 74.29% |
| no-alias | 79.17% | 91.67% | 71.43% | 88.57% |
| no-numeric | 75.00% | 87.50% | 71.43% | 88.57% |
| no-defaults | 79.17% | 91.67% | 77.14% | 94.29% |
| full | 83.33% | 95.83% | 77.14% | 94.29% |

環境: Node.js v22.16.0, linux x64, AMD EPYC 9V74 80-Core Processor. 改良版 full の検証処理時間 P50 0.051218 ms, P95 0.898094 ms, P99 1.721244 ms。合成開発データでも同じ正答率・被覆率だが、テンプレートを共有するため独立評価ではない。詳細な制約は [研究計画](../docs/research.md) を参照。
