# shadcn Design System

shadcn/ui の全コンポーネント (60個) を OKLCH ベースの色設計と vanilla-extract で組み直し、Figma 上に React と 1:1 対応するコンポーネントライブラリを構築したデザインシステム。

## Stack

### Core
- **React 19** + **TypeScript 6** + **Vite 8**
- **vanilla-extract** — 型付き CSS in TS。トークンとスタイルを全て静的に定義
- **Base UI** (`@base-ui/react`) — shadcn/ui v3 の primitive レイヤー
- **shadcn** CLI v4 — コンポーネント生成

### Tokens
- **OKLCH perceptual color** — 11 ヒュー × 11 ステップを `buildScale(hue, chromaScale)` で生成
- **2 layer architecture**: `palette` (primitives) → `tokens` (semantic) → Light / Dark テーマ
- **Geist** ファミリー（sans + mono）

### Components / Libraries
- `@base-ui/react` — primitives
- `cmdk` — Command palette
- `embla-carousel-react` — Carousel
- `input-otp` — Input OTP
- `react-day-picker` — Calendar
- `react-resizable-panels` — Resizable
- `recharts` — Chart
- `sonner` — Toast
- `vaul` — Drawer
- `lucide-react` — Icons
- `class-variance-authority` + `clsx` — variant 管理

### Dev / Doc
- **Storybook 10** + Vitest 4 + Playwright — コンポーネント開発・テスト
- **React Compiler** — `babel-plugin-react-compiler` で自動最適化
- **ESLint 10** + typescript-eslint — Lint

## Structure

```
src/
├── tokens/                 # デザイントークン定義
│   ├── _palette.ts         # OKLCH スケール生成ロジック
│   ├── primitives.css.ts   # Primitive 層 (--ds-palette-*)
│   ├── contract.css.ts     # Semantic 層の契約
│   ├── light.css.ts        # Light テーマ束縛
│   └── dark.css.ts         # Dark テーマ束縛
├── components/ui/          # 60 コンポーネント（各 index.tsx + index.css.ts + index.stories.tsx）
├── styles/                 # Reset / グローバル
├── *.mdx                   # Foundations docs (Colors, Typography, Spacing, Elevation, ...)
```

各コンポーネントは次の 3 ファイル構成：
- `index.tsx` — React 実装（Base UI primitive + class）
- `index.css.ts` — vanilla-extract recipe（variant スタイル）
- `index.stories.tsx` — Storybook stories（named exports）

## Figma との 1:1 対応

このリポジトリの React コンポーネント構造は、Figma ファイル「shadcnサンプル」と完全に 1:1 で対応するように設計されています。

### Figma 側の構成

- **4 Variable Collections** — Primitives (203) / Color Light·Dark (249) / Spacing & Layout (57) / Typography (31)
- **23 Styles** — Text Styles ×16 + Effect Styles ×7
- **全 60 コンポーネント** が Figma の Component / Component Set として定義済
- React の `children` は **Figma 公式 Slot (`createSlot`)** で表現
- React の subcomponent (例: `<CardHeader>`, `<CardTitle>` …) は対応する Figma component の instance として入れ子配置
- Figma 変数の WEB code syntax に `var(--ds-...)` 形式の CSS 変数名を保持しており、Dev Mode から実コードへの round-trip が成立

### 主な構造例

| React | Figma |
|---|---|
| `<Card><CardHeader/><CardContent/></Card>` | Card instance > Slot > [CardHeader, CardContent] instances |
| `<Select><SelectTrigger/><SelectContent><SelectItem/></SelectContent></Select>` | SelectTrigger + SelectContent (Slot · Items に SelectItem instance ×N) |
| `<Avatar><AvatarImage/><AvatarFallback/></Avatar>` | Avatar instance > Slot > AvatarImage / AvatarFallback instance |
| `<Tabs><TabsList><TabsTrigger/></TabsList><TabsContent/></Tabs>` | Tabs > Slot > TabsList + TabsContent |

各コンポーネントページには Storybook の named stories と一致する Examples が、実 instance の合成として配置されています。

## Run

```sh
npm run storybook       # Storybook 開発サーバー
npm run build-storybook # Storybook 静的ビルド
npm run lint            # ESLint
```
