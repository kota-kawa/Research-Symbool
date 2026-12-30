# 研究計画・実測結果（2026-12-27）

## 先行研究と設計根拠
- Clark et al., Transformers as Soft Reasoners over Language, IJCAI 2020. https://ijcai.org/proceedings/2020/537 — 自然言語規則による推論。RuleTakerの生成器自体は形式推論器も使用するため、記号推論が新規という主張はできない。 https://github.com/allenai/ruletaker
- Tafjord et al., ProofWriter (2021). https://arxiv.org/abs/2012.13048 — 判断だけでなく証明・推論結果の評価に有用。
- Han et al., FOLIO. https://github.com/Yale-LILY/FOLIO — 自然言語とFOLの対応、専門家作成の論理推論データ。CC BY-SA 4.0、train/validation 公開。未公開テストは取得していない。
- MacCartney & Manning, Natural Logic for Textual Inference. https://nlp.stanford.edu/~wcmac/papers/natlog-wtep07.pdf — 語彙含意と構文に基づく自然論理。今回は完全実装ではなく明示否定と構造化を採用。
- WordNet. https://wordnet.princeton.edu/license-and-commercial-use — 語彙・意味階層の候補。ライセンスの通知保持等が必要。本成果物はWordNetを取り込まず、独自の小規模知識を使用。
- BoolQ. https://github.com/google-research-datasets/boolean-questions — 自然なYes/No、CC BY-SA 3.0。公開train/devと隠しテストを区別。
- PrOntoQA. https://github.com/asaparov/prontoqa — 推論深度と未知概念の制御、Apache-2.0リポジトリ。データ再配布条件は実データ導入前に確認する。
- StrategyQA. https://github.com/eladsegal/strategyqa — 暗黙推論が必要な二値質問。データ利用規約を別途確認する。
- Jev official docs. https://docs.typesafe.ai/models — 型付き決定の商用APIで、同一のモデル版に固定して比較する必要がある。独立評価の候補: https://arxiv.org/abs/2609.37647 および https://github.com/wondertwins/jev-benchmark 。Jevを呼び出しておらず、同じ問題集合の測定値もないため、性能比較は未実施。
- SNLI/MNLI は3値NLI（entailment/contradiction/neutral）、SST-2は感情分類であり真偽判断とは異なる。タスク変換、ラベル対応、ライセンス・利用規約の確認は未完了。ProofWriter/RuleTaker のデータライセンスは実取得前に要再確認。リポジトリのコードライセンスをデータに流用しない。

## 実験
実行済み: 自作合成開発1440件、合成検証1440件、後から作成した異なる表現40件。合成セットは24のパターン×60件。同じ生成テンプレートを共有し、180件はcontext/questionが完全一致する。性能の独立評価と見なさない。40件のストレスセットも同じエージェントによる作成で、盲検ではない。原因カテゴリを示す探索的試験。独立評価担当は用意できなかった。

初版→改良版: 83.33%→95.83%（合成3値正答率）、77.14%→94.29%（二値強制、Unknown→No）。改善は選言の限定処理、序列表現、動詞語彙、報告話法除外、copula am の追加など。全ケースを保持した。初版と改良版の全行を保存（`development-v0.json`、`validation-v0.json`、`development.json`、`validation.json`）。

改良版合成検証: 三値 accuracy 95.83%、1050二値事例の強制 accuracy 94.29%、coverage 94.29%、selective accuracy 100%、Unknown 31.25%（1440件全体、正解Unknownも含む）、F1 96%、balanced accuracy 96.15%。同義語言い換え一致率100%は60対の限定的テスト。正解二値のうち未確定が60件。全失敗は因果表現。Node 22 / AMD EPYC 9V74、中央値0.051 ms、P95 0.898 ms、P99 1.721 ms。計測は単発環境、ブラウザ・モバイル一般に外挿しない。heap/RSS は評価処理を含むプロセス全体の終了時点でありエンジン単独の最大メモリではない。初期化とデータサイズはJSON記録を参照。

40件ストレス: 3値62.5%、二値強制84.375%、二値coverage53.125%、selective100%、全Unknown57.5%。15件すべてUnknownのため不正解。例: 合計予算、延期、暗黙の能力・許可、一般常識、因果関係、空間包含の推移、異なる選言表現、複雑な否定。小規模・同一作者・ラベルに解釈の仮定があるため、実社会の性能推定ではない。`experiments/stress.json` に全件。

## 比較とアブレーション
`experiments/validation.json` に全10方式・行別出力。dictionary は同義語正規化・推論・知識なしの直接構造照合、semantic は同義語ありの直接構造照合（このデータでは同率）。logic は文脈内Horn推論のみ、full は知識/数量/デフォルトあり。ランダムは固定seed、多数派は開発データの二値多数クラス。キーワードは質問語の包含と否定語の単純判定。多数派基準は binary accuracy 74.29%。比較方式も研究用の簡易ベースラインであり、既存最高性能手法との比較ではない。

スケーリングは同一知識の先頭0/25/100/250/358データ規則を使用、手続き/デフォルトと文脈規則は残る。3値accuracy 83.33/91.67/91.67/91.67/95.83%。順序・カテゴリが交絡し、一般的な規模効果ではない。1000以上の独立ルールは未作成。水増ししない。

## 次の厳密な評価計画
1. 公開データの原本・コミット/データハッシュ・ライセンスを取得。ネットワーク制限で今回は取得不可。JSONL を標準スキーマへ変換。RuleTaker/ProofWriter はCWA/OWAのラベル定義を分離、FOLIOは3値を保持、BoolQは二値。SNLI/MNLIのneutralをFalse扱いしない。SST-2は別タスク。数値ラベルは曖昧なためアダプターで明示的に変換する。
2. 実装担当にはtrain/devのみ配布。テンプレート、出典、概念、表現の重複検査で分離。最終セットは独立した評価者が管理し、実装担当には個別誤答・正解を開示しない。現在のデータはその条件を満たさない。
3. 凍結したソースのハッシュ、データハッシュ、CPU、Node/ブラウザ版、乱数seed、設定、開発時間、LLMの開発時トークンコストを記録。最終評価は一度だけ。結果の不確実性はテンプレート単位のブートストラップで評価。
4. 意味解析の正確性と、正解論理式を入力した場合の推論正確性を分離。ルール数、概念数、知識量、被覆率、開発費用の因果関係を検証する。ルール選択順をランダム化してカテゴリを統制する。
5. Jev 等は同一データ・同一ラベル・同一入出力で公開結果がある場合のみ比較。API往復時間とローカル計算時間は分ける。今回の実行中はAIモデルを呼び出さない。

## 研究上の結論（暫定）
制限付き英語では構造化・明示知識・論理が役立ち、CPUのみで高速に判断できた。自由な自然言語での汎用性は未証明。最も大きなボトルネックは、語彙と構文から適切な意味表現への変換および常識知識の不足。現時点でJevや従来の優れた記号推論を上回ったとは言えない。
