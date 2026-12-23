# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Arena Mobile is a React Native mobile application built with Expo for offline data collection on Android and iOS. It's a companion app to Open Foris Arena, enabling field data collection for forest inventories, surveys, and interviews with support for diverse data types (numbers, coordinates, images, videos, text) and customizable validation rules.

**Key Technologies:**
- React Native 0.88 with Expo 58
- TypeScript (migrated from JavaScript)
- Redux Toolkit for state management
- React Navigation for routing
- React Native Paper for UI components
- SQLite (expo-sqlite) for local data persistence
- Socket.io for real-time server communication
- @openforis/arena-core for shared business logic

## Development Commands

### Starting the App
```bash
# Start development server
yarn start

# Start with tunnel (for testing on external devices)
yarn start-tunnel

# Platform-specific starts (native builds)
yarn run:android
yarn run:ios
yarn web

# Regenerate native android project (config plugins, etc.)
yarn prebuild:android
```

### Code Quality
```bash
# Run linter with auto-fix (yarn lint:check to only report)
yarn lint

# Format with Prettier (yarn format:check to only report)
yarn format

# Type check TypeScript files
yarn test:types

# Run unit tests (Jest)
yarn test
```

### End-to-End Tests
```bash
# Run Maestro e2e test suite (requires a running/connected app)
yarn e2e:maestro

# Build a debug Android app and run the Maestro suite against it
yarn e2e:maestro:android
```

**Note:** Unit tests use Jest (`jest.config.js`, colocated `*.test.ts` files, e.g. in `src/utils/`, `src/hooks/`, `src/service/`). End-to-end tests use Maestro (`e2e/maestro/`). Manual testing on devices is still expected for UI/UX changes.

### Building & Deployment
```bash
# Build for development (internal distribution)
eas build --profile development --platform [android|ios]

# Build preview (internal distribution)
eas build --profile preview --platform [android|ios]

# Build for production
eas build --profile production --platform [android|ios]

# Submit to App Store (iOS only, requires AuthKey_4TQM7KV3QK.p8)
eas submit --platform ios --profile production
```

## Code Architecture

### Module Resolution
The project uses Babel module resolver with `src/` as the root. Import from top-level directories without relative paths:
```javascript
import { SurveyService } from "service"
import { useEffectiveTheme } from "hooks"
import { SurveySelectors } from "state"
```

### State Management (Redux)
Located in `src/state/`, organized by domain:
- **dataEntry**: Current record editing state, selected nodes, validation
- **survey**: Survey definitions, loaded surveys, current survey
- **settings**: App settings (GPS locking, screen orientation, language, etc.)
- **remoteConnection**: Server connection state, authentication
- **deviceInfo**: Battery state, disk storage, device information
- **screenOptions**: UI state for different screens
- **message/confirm/toast**: UI dialog state
- **jobMonitor**: Background job status (imports, exports, sync)

Each domain exports: `Actions`, `Reducer`, `Selectors`, and sometimes `State` utilities.

### Data Layer

**Database (src/db/):**
- `SQLiteClient.ts`: Custom wrapper around expo-sqlite with migration support
- `migrations/`: Sequential database schema migrations (version-controlled via PRAGMA user_version)
- Database is initialized in `AppInitializer` before app renders

**Repositories (src/service/repository/):**
- `recordRepository.ts`: CRUD operations for survey records (~630 lines, complex)
- `surveyRepository.ts`: Survey metadata storage/retrieval
- `surveyFSRepository.ts`: Survey file system operations
- `recordFileRepository.ts`: Record file attachments
- Repositories interact directly with SQLite, not abstracted ORMs

**Services (src/service/):**
- Business logic layer between components and repositories, grouped by domain in subfolders; `src/service/index.ts` re-exports the public services (`import { RecordService } from "service"`)
- `record/`: `recordService.ts` (record lifecycle, validation, updates; built on `recordLocalService.ts` and `recordSyncService.ts`), `recordRemoteService.ts` (server sync for records), `recordSyncStatus.ts`, `recordFileService.ts`
- `survey/`: `surveyService.ts` (survey import, export, demo survey loading), `demoSurvey/` (demo survey JSON and info), `areaOfInterestProvider.ts` and `preloadedMapLayerService.ts` (read survey files)
- `auth/`: `authService.ts` (login, authentication tokens), `externalLoginUtils.ts`, `SecureStoreService.ts` (secure storage of tokens, credentials and map layer API keys), `userService.ts`
- `remote/`: `remoteService.ts` (server REST calls), `remoteJobService.ts`, `webSocketService.ts`, `appCompatibilityService.ts` (minimum app version required by the server)
- `settings/`: `settingsService.ts` (app settings), `preferencesService.ts` (user preferences persistence)
- `app/`: `appService.ts` (full backup, logs export), `dataMigrationService.ts` (data migration after DB migrations)
- Feature folders: `api/`, `asyncStorage/`, `customMapLayers/`, `externalGps/`, `importedMaps/`, `mapApps/`, `offlineMaps/`, `positionTracking/`, `repository/`
- Jobs (`src/service/jobs/`, one `*Job.ts` per class, multi-file jobs in a subfolder): Background operations (records upload, imports, exports, backups); feature-specific jobs stay in their feature folder (e.g. `importedMaps/ImportedMapImportJob.ts`, `offlineMaps/OfflineMapAreaDownloadJob.ts`)

### Navigation (src/navigation/)
Single `AppStack` component using React Navigation Native Stack. Screen definitions in `src/screens/screens.ts` with keys in `src/screens/screenKeys.ts`.

### Screens (src/screens/)
Major screens:
- **HomeScreen**: Survey selection, remote connection
- **SurveysListLocalScreen** / **SurveysListRemoteScreen**: Local and remote survey management (shared pieces in `SurveysList/`)
- **RecordsListScreen**: Record browsing, filtering, sync status
- **RecordEditorScreen**: Complex multi-page form editor (see below)
- **RecordValidationReportScreen**: Validation errors display
- **SettingsScreen**: App configuration
- **AboutScreen**: Version info, licenses

### Record Editor Architecture
`src/screens/RecordEditorScreen/` is the most complex screen:

- **RecordEditorScreen.tsx**: Main container coordinating all subcomponents
- **RecordPageForm**: Renders a single page of form fields
- **NodeComponentSwitch**: Maps node types to specific input components
  - `nodeTypes/`: Individual input components (NodeTextComponent, NodeCodeComponent, NodeCoordinateComponent, NodeImageOrVideoComponent, NodeTaxonComponent, NodeDateComponent, NodeFileComponent, etc.)
- **NodeMultipleEntityComponent**: Table view for repeating entities
- **RecordNodesCarousel**: Horizontal swipe navigation between nodes
- **PagesNavigationTree**: Hierarchical page navigation drawer
- **PageNodesList**: List view of nodes in current page
- **BottomNavigationBar**: Quick navigation between entity pages
- **Breadcrumbs**: Hierarchical location indicator
- **RecordEditorDrawer**: Side drawer with validation and navigation

**Key State Hook:** `useNodeComponentLocalState.ts` - manages local editing state for node components

### Components (src/components/)
Reusable UI components wrapping React Native Paper and custom implementations:
- Basic: `View`, `VView`, `HView`, `Text`, `TextInput`, `Button`
- Forms: `FormItem`, `DateTimePicker`, `Dropdown`, `Checkbox`, `Switch`, `RadioButton`, `Slider`
- Complex: `DataVisualizer`, `SelectableList`, `Modal`, `ImagePreviewDialog`
- All components support theming (light/dark mode)

### Localization (src/localization/)
- i18next with react-i18next
- Supported languages: en, es, fr, pt, ru, am, fa, de, fi, id, sv, sr
- Translation files in `src/localization/{lang}/`
- RTL support via `useTextDirection` hook

### Theme (src/theme/)
- `OFLightTheme.ts` and `OFDarkTheme.ts` extend React Native Paper themes
- `useEffectiveTheme` hook in `src/hooks/` selects theme based on settings
- User can choose system, light, or dark mode in settings

### Utilities (src/utils/)
Common utilities including:
- `SystemUtils`: Platform-specific operations (full screen, keep awake, file cleanup)
- `Environment`: Platform detection (isAndroid, isIOS, isWeb)
- `BaseStyles`: Shared style constants
- `Permissions.ts`: Permission handling for camera, location, media library

## App Initialization Flow

1. **App.tsx**: Redux store setup, theme provider, error boundary
2. **AppInitializer**: Sequential initialization (see `src/AppInitializer/AppInitializer.tsx`):
   - Fetch device info (battery, storage)
   - Load settings from secure storage
   - Apply settings (full screen, GPS lock, keep awake)
   - Initialize SQLite database
   - Run database migrations if needed
   - Migrate data (if DB schema changed)
   - Load surveys (import demo if none exist)
   - Set current survey from preferences
   - Attempt auto-login to remote server
3. **AppStack**: Navigation stack renders once initialization completes

## Database Migrations

- Migrations are in `src/db/migrations/`
- Each migration is a function: `async (client) => { ... }`
- Migrations are run sequentially, version tracked via `PRAGMA user_version`
- **IMPORTANT**: Never modify existing migrations. Always add new ones at the end.
- After DB migrations, `DataMigrationService.migrateData()` runs to transform data

## Working with Records

Records are hierarchical:
- **Survey**: Top-level definition with node definitions
- **Record**: Instance of a survey (e.g., a single plot measurement)
- **Node**: Individual data point within a record (entity or attribute)
- **Entities**: Containers for other nodes (single or multiple)
- **Attributes**: Leaf nodes holding actual data (text, number, code, coordinate, file, taxon, date, time, etc.)

Node definitions come from `@openforis/arena-core` package. The mobile app interprets these definitions to render forms and validate data.

## Remote Sync

- Server connection managed in `src/state/remoteConnection/`
- Socket.io for real-time updates
- REST API calls via axios in `src/service/api/`
- Authentication tokens stored in expo-secure-store
- Records can be downloaded from server, edited offline, and uploaded
- Conflict resolution strategies: overwrite local, overwrite remote, create new

## Permissions

Key permissions (configured in `app.config.ts`):
- **Camera**: For image/video file attributes
- **Location**: For coordinate attributes with GPS
- **Media Library**: For selecting images from gallery
- **ACCESS_MEDIA_LOCATION** (Android): To preserve GPS location data in images

All permission checks are in `src/utils/Permissions.ts`.

## File Handling

- Files (images, videos, audio, documents) stored in device file system
- File metadata stored in SQLite with references to file paths
- Large files compressed/resized before storage
- Image EXIF data (including GPS location) extracted with `@lodev09/react-native-exify`
- File exports compressed as ZIP archives

## Linting & Code Style

- ESLint configured in `eslint.config.mjs` (typescript-eslint, react, react-hooks, including the React Compiler rules)
- Prettier for formatting with default options (`.prettierrc` not present); `.prettierignore` excludes build output and docs
- Always run `yarn lint` before committing

## Common Patterns

### Accessing Redux State
```typescript
import { useSelector } from "react-redux"
import { SurveySelectors } from "state"

const currentSurvey = useSelector(SurveySelectors.selectCurrentSurvey)
```

### Dispatching Actions
```typescript
import { SurveyActions, useAppDispatch } from "state"

const dispatch = useAppDispatch()
dispatch(SurveyActions.fetchAndSetCurrentSurvey({ surveyId }))
```

### Using Services
```typescript
import { RecordService } from "service"

const records = await RecordService.fetchRecords({ surveyId })
```

### Translations
```typescript
import { Text } from "components"

// Using textKey prop (preferred)
<Text textKey="app:welcomeMessage" />

// Using i18next directly
import { useTranslation } from "react-i18next"
const { t } = useTranslation()
const message = t("app:welcomeMessage")
```

## Important Notes

- **TypeScript Migration**: This project has been migrated to TypeScript. All source files in `src/` use `.ts` or `.tsx` extensions. TypeScript config is in `tsconfig.json` with strict mode enabled.
- **Expo Managed Workflow**: Uses Expo's managed workflow. Config plugins in `app.config.ts` and custom plugins in `plugins/` directory.
- **Yarn Berry**: Uses Yarn 4.18.1 (configured in `packageManager` field)
- **Development Mode**: `__DEV__` global checks for development-only code
- **Platform-Specific Code**: Use `Environment.isAndroid`, `Environment.isIOS`, or `Platform.select()`
- **Offline-First**: App must work completely offline. Server sync is optional.

## Conventions

- **Code comments**: keep them short; add one only when necessary (one line stating the non-obvious reason). Put longer rationale in the PR description or in `docs/` (index in `docs/README.md`; implementation plans in `docs/plans/`).
- **UUIDs**: type every field, parameter, return value, map key or collection item holding a UUID with `ArenaUuid` from `@openforis/arena-core` (an alias of `string`), e.g. `recordUuid: ArenaUuid`, `Record<ArenaUuid, number>`, `Set<ArenaUuid>`.
- **Git branches**: when creating new branches, use meaningful and short names.
- **User manual**: `docs/user-manual/arena-mobile-user-manual.docx` (edited with Word or LibreOffice); for user-facing changes, list in the PR description the manual sections to update (labels as in `src/localization/en`). The .pdf is generated by the User manual workflow, `yarn docs:manual` builds it locally (see `docs/user-manual/README.md`).
- **No Claude attribution**: never add a `Co-Authored-By: Claude` trailer, a "Generated with Claude Code" line, a `Claude-Session` line or a session link to commits, pull requests, PR/issue comments, reviews or code comments.
- **Pull requests**: assign every PR you open to the GitHub user you are working for, then watch it (subscribe to its activity) and fix CI failures and review findings until it is green.
