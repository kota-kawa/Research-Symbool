# Symbool — pure symbolic decision laboratory (v0.1.0)

**Symbolic Intelligence, Boolean Decisions.**

Symbool = Symbolic + Boolean. Research repository: `Research-Symbool`.

LLM・NN・Embedding・AI API を実行時に一切使わない、英語の制限付き自然言語を対象とした二値判断研究プロトタイプ。Unknown・矛盾・デフォルト推論を明示する。汎用自然言語理解が達成されたという主張ではない。

## 日本語UI
画面表示・操作・評価指標は日本語化済み。英語入力の判断エンジン、形式的な意味表現、ルールID、JSON/CSVの出力形式は変更していない。

## 起動
- `standalone.html` をブラウザで開く。HTML/CSS/Vanilla JS の全コードを内包し、ネットワーク不要。HTML プレビューがスクリプトを禁止するアプリではローカルブラウザを使う。
- 分割ソースの `index.html` も使用可能。ビルドは `node scripts/build.cjs`。実行時外部依存なし。
- Node.js 22 で確認済み。`node --test tests/engine.test.cjs`。
- `node scripts/evaluate.cjs --development` / `node scripts/evaluate.cjs` で再現評価。`node scripts/evaluate.cjs --external path/to/data.jsonl` で外部データを読み込む。JSON配列も対応。外部評価は開発用環境で行わず、凍結版を評価者に渡すこと。
- `python scripts/browser_smoke.py` は開発時のみの任意テスト。Playwright と Chromium が必要。実行環境では file:// のポリシー制限があり、同じ HTML をオフライン Chromium に注入して確認。

## 独立したエンジン
```js
const { judge } = require('./js/engine.js');
console.log(judge('All zorks are wugs. Ada is a zork.', 'Is Ada a wug?'));
```
`answer` は true / false / null。`status` は resolved / default / unknown / conflict / limit。`force:true` で null を明示的にフォールバック（既定 No）、`fallback:true` で Yes にする。元の status は維持する。`defaults:false` で語用論的仮定を無効にする。`confidence` は常に null。`reasoning` は出典・親ノードを持つ導出グラフ、`analysis` は構文解析結果、`search` は選択ルールと計算ステップ。

## ファイル
- `knowledge/base.js`: 概念階層、同義語、順序関係・排他規則
- `js/parser.js`: 決定論的英語文法・構造化
- `js/engine.js`: 符号付き Horn 規則、探索、量的演算、デフォルト、証明
- `js/evaluation.js`: 10方式の比較、指標、外部データ変換
- `benchmarks/cases.js`: 合成開発/検証セット、デモ
- `benchmarks/stress.json`: 改良後の追加40問（同一エージェントによる非独立の探索的評価）
- `experiments/`: 実測結果、初版結果、テスト、ブラウザ確認画像
- `docs/`: 技術仕様、研究計画、失敗分析、出典

## 重要な限界
361個の規則（358個のデータ規則、2個の手続き的数量規則、1個のデフォルト規則）、278階層エッジ、278概念。大量の独立した自然言語現象ではなく、階層に対応した規則を展開した数。1000/10000/100000ルールの評価は未実施。公開ベンチマークの取得はネットワーク制限で失敗。厳密な盲検最終評価は実施していない。合成検証データは開発とテンプレートを共有し、180件が完全一致するため、独立評価とは扱えない。異なる文体40問も同一作者であり、性能の推定値ではない。研究計画と未達項目は `docs/research.md`。

## GitHub移行時の実験ログについて
元の大容量実験ログ4件と画像2件は初回の転送制約により未登録です。元ファイルのハッシュ、実測の集計、再生成手順は [experiments/README.md](experiments/README.md) を参照してください。元のZIPには全ファイルが含まれています。
