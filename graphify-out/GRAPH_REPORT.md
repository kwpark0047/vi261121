# Graph Report - vi261121  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 528 nodes · 1307 edges · 18 communities (16 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `310f0439`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.tsx
- vibeatlas.ts
- server.ts
- AppLanguage
- urlSync.ts
- ProjectDetailModal.tsx
- ProjectGrowthChart.tsx
- package.json
- GitHubStarsPage.tsx
- voiceSearch.ts
- HomePage.tsx
- compilerOptions
- dependencies
- ci.yml
- vite.config.ts
- scripts
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `AppLanguage` - 36 edges
2. `CatalogProject` - 30 edges
3. `App()` - 30 edges
4. `handleFirestoreError()` - 20 edges
5. `GitHubStarsPage()` - 17 edges
6. `compilerOptions` - 16 edges
7. `lucide-react` - 15 edges
8. `react` - 15 edges
9. `readJsonBody()` - 14 edges
10. `UI_STRINGS` - 14 edges

## Surprising Connections (you probably didn't know these)
- `TranslateDescriptionsRequest` --references--> `AppLanguage`  [EXTRACTED]
  api/github/translate-descriptions.ts → src/types/vibeatlas.ts
- `LeaderboardCacheEntry` --references--> `GitHubRankedRepo`  [EXTRACTED]
  api/github/top-starred.ts → src/types/vibeatlas.ts
- `VoiceSearchButtonProps` --references--> `AppLanguage`  [EXTRACTED]
  src/components/VoiceSearchButton.tsx → src/types/vibeatlas.ts
- `UseVoiceSearchOptions` --references--> `AppLanguage`  [EXTRACTED]
  src/hooks/useVoiceSearch.ts → src/types/vibeatlas.ts
- `GitHubTopStarredResponse` --references--> `GitHubRankedRepo`  [EXTRACTED]
  api/github/top-starred.ts → src/types/vibeatlas.ts

## Import Cycles
- None detected.

## Communities (18 total, 2 thin omitted)

### Community 0 - "App.tsx"
Cohesion: 0.07
Nodes (52): firebase, lucide-react, react, AdminDashboardPage, App(), DiscoverPage, GitHubStarsPage, HomePage (+44 more)

### Community 1 - "vibeatlas.ts"
Cohesion: 0.07
Nodes (53): zod, ProjectCardProps, FIELD_ELEMENT_IDS, FIELD_KEY_TO_ERROR_KEY, submitProjectFormSchema, SubmitProjectPage(), handleClearDraft(), handleFetchGitHub() (+45 more)

### Community 2 - "server.ts"
Cohesion: 0.06
Nodes (51): handler(), handler(), asRecord(), GitHubTopStarredResponse, handler(), handleTopStarred(), leaderboardCache, LeaderboardCacheEntry (+43 more)

### Community 3 - "AppLanguage"
Cohesion: 0.08
Nodes (34): DiscoverPageProps, GitHubStarsPageProps, HomePageProps, MakerDashboardPage(), MakerDashboardPageProps, MakerTab, formatStamp(), KIND_ICON (+26 more)

### Community 4 - "urlSync.ts"
Cohesion: 0.07
Nodes (18): ContextFirestore, [host, portRaw], port, rulesSource, blueprint, rulesSource, DEFAULT_SEARCH_FILTERS, parseUrlState() (+10 more)

### Community 5 - "ProjectDetailModal.tsx"
Cohesion: 0.13
Nodes (21): DiscoverPage(), HomePage(), ProjectCard(), GrowthChart, ProjectDetailModal(), computeFreshnessState(), computeRelevanceScore(), detectMissingFields() (+13 more)

### Community 6 - "ProjectGrowthChart.tsx"
Cohesion: 0.11
Nodes (22): ChartSeriesTab, ChartTooltip(), CustomTooltipPayloadItem, CustomTooltipProps, ProjectGrowthChart(), ProjectGrowthChartProps, buildFallbackSignals(), buildHistoricalGrowthSeries() (+14 more)

### Community 7 - "package.json"
Cohesion: 0.10
Nodes (27): devDependencies, autoprefixer@^10.4.21, esbuild@^0.25.0, @firebase/rules-unit-testing@^6.0.0, firebase-tools@^15.37.0, tailwindcss@^4.3.3, tsx@^4.21.0, @types/express@^4.17.21 (+19 more)

### Community 8 - "GitHubStarsPage.tsx"
Cohesion: 0.14
Nodes (19): GitHubStarsPage(), VoiceSearchButton(), computeLeaderboardSummary(), extractLeaderboardLanguages(), filterGitHubRankedRepos(), findCatalogProjectByRepo(), isRecord(), LeaderboardSummary (+11 more)

### Community 9 - "voiceSearch.ts"
Cohesion: 0.15
Nodes (21): getErrorMessage(), VoiceSearchButtonProps, VoiceSearchFeedback(), VoiceSearchFeedbackProps, useVoiceSearch(), UseVoiceSearchOptions, extractTranscriptFromSpeechEvent(), getSpeechRecognitionConstructor() (+13 more)

### Community 10 - "HomePage.tsx"
Cohesion: 0.13
Nodes (18): GET(), HEAD(), PROMOTION_COPY, SpotlightTab, CURATED_SEED_PROJECTS, HERO_IMAGE_PATH, KOREAN_MAKERS_IMAGE, MCP_SHOWCASE_IMAGE (+10 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules, jsx, lib, module (+9 more)

### Community 12 - "dependencies"
Cohesion: 0.14
Nodes (13): dependencies, eslint@^10.15.0, firebase@^13.4.0, @firebase/eslint-plugin-security-rules@^0.0.2, lucide-react@^0.546.0, react@^19.0.1, react-dom@^19.0.1, recharts@^3.11.0 (+5 more)

### Community 13 - "ci.yml"
Cohesion: 0.17
Nodes (11): runs-on, steps, jobs, check, name, on, pull_request, push (+3 more)

### Community 14 - "vite.config.ts"
Cohesion: 0.17
Nodes (7): @tailwindcss/vite@^4.3.3, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, @tailwindcss/vite, vite, @vitejs/plugin-react, rootDir

### Community 15 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, clean, dev, lint, preview, rules:emulator, start (+2 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `firebase` connect `App.tsx` to `vibeatlas.ts`, `AppLanguage`, `urlSync.ts`, `ProjectDetailModal.tsx`, `package.json`, `HomePage.tsx`, `dependencies`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0676056338028169 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App.tsx` to `vibeatlas.ts`, `AppLanguage`, `ProjectDetailModal.tsx`, `ProjectGrowthChart.tsx`, `package.json`, `GitHubStarsPage.tsx`, `voiceSearch.ts`, `HomePage.tsx`, `dependencies`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `vibeatlas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07042253521126761 - nodes in this community are weakly interconnected._
- **Why does `AppLanguage` connect `AppLanguage` to `App.tsx`, `vibeatlas.ts`, `server.ts`, `ProjectDetailModal.tsx`, `ProjectGrowthChart.tsx`, `GitHubStarsPage.tsx`, `voiceSearch.ts`, `HomePage.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05563093622795115 - nodes in this community are weakly interconnected._
- **Should `AppLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.08233117483811286 - nodes in this community are weakly interconnected._