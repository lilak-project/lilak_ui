/**
 * Icons — every icon in the kit comes from Phosphor (@phosphor-icons/react),
 * routed through one semantic map so the whole system stays consistent and a
 * single swap changes an icon everywhere.
 *
 *   <Icon name="bell" />
 *   <Icon name="close" size={18} weight="bold" />
 *
 * Consumers using the kit from source need `@phosphor-icons/react` installed
 * (it's a kit dependency; Vite resolves it from the consumer's node_modules).
 */
import { forwardRef, createElement, useSyncExternalStore } from 'react'
import { ICON_TAGS } from './icon-tags.js'
import {
  IconBase,
  Bell, BellRinging, X, MagnifyingGlass, Hash, Terminal, Gear,
  Sun, Moon, CloudSun, CaretDown, CaretRight, CaretUp, CaretLeft,
  Plus, Trash, TrashSimple, Copy, ClipboardText, Warning, WarningCircle, Check, CheckFat, CheckCircle,
  Info, PaperPlaneTilt, Paperclip, ArrowsClockwise, User, SignOut, ArrowBendUpLeft,
  List, DotsThree, DotsThreeOutline, DotsSixVertical, SquaresFour, FolderPlus, Stack, PencilSimple, FloppyDisk, Funnel, Tag, Link, PushPin,
  Eye, EyeSlash, Question, Command,
  Flask, Notebook, Images, ChatsCircle, ChartBar, CalendarBlank, FolderOpen, House,
  Play, SlidersHorizontal, TreeStructure, MapTrifold, ChartLine,
  Users, Key, Table, Plug, Robot, Palette,
  DownloadSimple, UploadSimple, FileArrowDown,
  TestTube, Dna, Magnet, Gauge, Thermometer, Lightbulb, Wrench, Cpu, Wall,
  Hexagon, Shapes, Crosshair, Polygon, Pulse, Waveform, ChartLineUp, Circuitry, Graph,
  Camera, Image as ImageIcon,
  ToggleLeft, ToggleRight,
  Cheers, File as FileIcon, BeerStein,
  Star,
  AlignLeft, SquareHalf, RectangleDashed, ArrowClockwise, GearSix, Tabs, Rows,
  ArrowSquareOut, Note, NoteBlank, Stop, Repeat, Tray, TrayArrowDown, BoxArrowDown, EnvelopeSimple, ArrowBendDoubleUpLeft, ArrowBendUpRight,
  BookmarkSimple, CornersOut, CornersIn, LockSimple, LockSimpleOpen, ArrowsOutLineHorizontal, ArrowsInLineHorizontal,
  NumberFive, NumberSix, NumberSeven, NumberEight, NumberNine,
  TextB, TextItalic, TextUnderline, TextStrikethrough, Code, TextHOne, TextHTwo, TextHThree, ListBullets, ListNumbers, ListChecks,
  Quotes, TextOutdent, TextAlignCenter, LinkBreak, LinkSimpleHorizontal, ArrowDown, FilePlus, Percent, ArrowLineUp, ArrowLineDown, ArrowElbowDownLeft, Browser, ArrowUp, ArrowLeft, ArrowRight, Minus,
} from '@phosphor-icons/react'

const WEIGHTS = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone']

/**
 * customIcon — build a Phosphor-compatible icon from your own SVG paths.
 *
 * The result behaves EXACTLY like a built-in Phosphor icon: it accepts the same
 * props (`size`, `color`, `weight` ∈ thin|light|regular|bold|fill|duotone,
 * `mirrored`, `alt`, plus any svg props) and inherits IconContext defaults — so
 * `<Icon name="my-icon" weight="fill" size={20} color="…"/>` works identically.
 *
 *   const MyMark = customIcon({
 *     // paths drawn on a 256×256 grid (Phosphor's viewBox is 0 0 256 256)
 *     regular: <path d="M128 24 …" fill="none" stroke="currentColor" strokeWidth="16"/>,
 *     bold:    <path d="…" fill="none" stroke="currentColor" strokeWidth="24"/>,
 *     fill:    <path d="…"/>,                              // solid (uses currentColor)
 *     duotone: <><path d="…" opacity="0.2"/><path d="…"/></>,
 *   }, 'MyMark')
 *   ICONS['my-icon'] = MyMark        // register, then <Icon name="my-icon" …/>
 *
 * Provide as many weights as you have; any missing weight falls back to
 * `regular` (or the first one given), so it never renders blank.
 */
export function customIcon(weights, name = 'CustomIcon') {
  const map = weights instanceof Map ? new Map(weights) : new Map(Object.entries(weights))
  const fallback = map.get('regular') ?? [...map.values()][0] ?? null
  for (const w of WEIGHTS) if (!map.has(w)) map.set(w, fallback)
  const C = forwardRef((props, ref) => createElement(IconBase, { ref, ...props, weights: map }))
  C.displayName = name
  return C
}

/** Semantic name → Phosphor component. Add aliases here, never hardcode an icon. */
export const ICONS = {
  bell: Bell, 'bell-active': BellRinging,
  close: X, x: X,
  // the rack title bar and editor strips (racklist bar.jsx, panes.jsx), by their Phosphor names
  'align-left': AlignLeft, 'square-half': SquareHalf, 'rectangle-dashed': RectangleDashed, 'arrow-clockwise': ArrowClockwise, 'eye-slash': EyeSlash, 'gear-six': GearSix, tabs: Tabs, rows: Rows,
  'bookmark-simple': BookmarkSimple, 'corners-out': CornersOut, 'corners-in': CornersIn, 'lock-simple': LockSimple, 'lock-simple-open': LockSimpleOpen,
  'arrows-out-line-horizontal': ArrowsOutLineHorizontal, 'arrows-in-line-horizontal': ArrowsInLineHorizontal,
  'arrow-square-out': ArrowSquareOut, 'download-simple': DownloadSimple, note: Note, 'note-blank': NoteBlank, stop: Stop, repeat: Repeat, tray: Tray, 'tray-arrow-down': TrayArrowDown, 'box-arrow-down': BoxArrowDown, 'envelope-simple': EnvelopeSimple,
  'arrow-bend-double-up-left': ArrowBendDoubleUpLeft, 'arrow-bend-up-right': ArrowBendUpRight,
  'arrow-line-up': ArrowLineUp, 'arrow-line-down': ArrowLineDown, 'arrow-elbow-down-left': ArrowElbowDownLeft, browser: Browser,
  search: MagnifyingGlass, tag: Hash, hash: Hash,
  command: Command, terminal: Terminal, system: Terminal,
  settings: Gear, gear: Gear,
  'toggle-left': ToggleLeft, 'toggle-right': ToggleRight,
  theme: Sun, sun: Sun, moon: Moon, contrast: CloudSun,
  'caret-down': CaretDown, 'caret-up': CaretUp, 'caret-left': CaretLeft, 'caret-right': CaretRight,
  'drag-handle': DotsSixVertical, 'dots-six-vertical': DotsSixVertical, 'dots-three-outline': DotsThreeOutline, 'squares-four': SquaresFour,
  'folder-plus': FolderPlus, stack: Stack, broadcast: Broadcast,
  plus: Plus, trash: Trash, 'trash-simple': TrashSimple, 'check-fat': CheckFat, edit: PencilSimple, save: FloppyDisk,
  copy: Copy, paste: ClipboardText,
  warning: Warning, 'warning-circle': WarningCircle, check: Check, 'check-circle': CheckCircle,
  info: Info, send: PaperPlaneTilt, attach: Paperclip, refresh: ArrowsClockwise,
  reply: ArrowBendUpLeft,
  user: User, users: Users, logout: SignOut, menu: List, more: DotsThree,
  key: Key, table: Table, plug: Plug, robot: Robot, palette: Palette,
  download: DownloadSimple, upload: UploadSimple, 'file-download': FileArrowDown,
  filter: Funnel, tagFill: Tag, link: Link, pin: PushPin, star: Star,
  eye: Eye, 'eye-off': EyeSlash, help: Question, 'question-mark': Question, question: Question,
  cheers: Cheers, file: FileIcon, 'beer-stein': BeerStein, megaphone: Megaphone, notice: Megaphone,
  // tab / nav glyphs
  flask: Flask, experiment: Flask, notebook: Notebook, logs: Notebook,
  images: Images, browse: Images, chats: ChatsCircle, community: ChatsCircle,
  chart: ChartBar, infography: ChartBar, calendar: CalendarBlank, schedule: CalendarBlank,
  folder: FolderOpen, home: House,
  camera: Camera, image: ImageIcon, photo: ImageIcon,
  // LILAK control tabs
  play: Play, run: Play, sliders: SlidersHorizontal, parameters: SlidersHorizontal,
  tree: TreeStructure, flow: TreeStructure, map: MapTrifold, mapping: MapTrifold,
  'chart-line': ChartLine,
  // project / experiment marks (distinct from the avatar icon set)
  'test-tube': TestTube, dna: Dna, magnet: Magnet,
  gauge: Gauge, thermometer: Thermometer, lightbulb: Lightbulb, wrench: Wrench,
  wall: Wall,
  // a text's marks (note's toolbox)
  'text-b': TextB, 'text-italic': TextItalic, 'text-underline': TextUnderline, 'text-strikethrough': TextStrikethrough, code: Code,
  'text-h-one': TextHOne, 'text-h-two': TextHTwo, 'text-h-three': TextHThree, 'list-bullets': ListBullets, 'list-numbers': ListNumbers,
  'list-checks': ListChecks, quotes: Quotes, 'text-outdent': TextOutdent, 'text-align-center': TextAlignCenter,
  'link-break': LinkBreak, 'link-simple-horizontal': LinkSimpleHorizontal, 'arrow-down': ArrowDown, 'arrow-up': ArrowUp, 'arrow-left': ArrowLeft, 'arrow-right': ArrowRight, minus: Minus, 'file-plus': FilePlus, percent: Percent,
  cpu: Cpu, hexagon: Hexagon, shapes: Shapes, crosshair: Crosshair, polygon: Polygon,
  pulse: Pulse, waveform: Waveform, 'chart-line-up': ChartLineUp, circuitry: Circuitry, graph: Graph,
}

/**
 * Project / experiment icons — a curated set kept SEPARATE from the avatar icon
 * set (AVATAR_ICONS), so an experiment's mark never looks like a user profile.
 * Pick one at random when creating a project; store it WITH the project's data.
 */
export const PROJECT_ICONS = [
  'test-tube', 'dna', 'magnet', 'gauge', 'thermometer', 'lightbulb',
  'wrench', 'cpu', 'hexagon', 'shapes', 'crosshair', 'polygon', 'pulse', 'waveform',
  'chart-line-up', 'circuitry', 'graph',
]
export const randomProjectIcon = () => PROJECT_ICONS[Math.floor(Math.random() * PROJECT_ICONS.length)]

// ── Extended picker set ───────────────────────────────────────────────────────
// A larger curated slice of Phosphor for the icon PICKER (not "all ~1500" — that
// would bloat the bundle). Each is added to the ICONS map under its kebab name, so
// a service can store any of these and the kit renders it (incl. duotone).
import {
  AppWindow, Archive, Atom, ArrowCounterClockwise, BookOpen, Broadcast, Bug, ChatCircle, Circle, Cookie, Crop,
  Crown, Cube, Envelope, EnvelopeOpen, Eraser, File, FileText, Fingerprint, Ghost, GithubLogo, LinkSimple, Lock, Megaphone,
  Microphone, NumberFour, NumberOne, NumberThree, NumberTwo, NumberZero, PencilLine, Presentation, Printer,
  Radio, Spinner, Toolbox, Tree,
} from '@phosphor-icons/react'

// Named somewhere in the code, so in the bundle; the others wait in LATER.
const _EXTRA = {
  AppWindow, Archive, Atom, ArrowCounterClockwise, BookOpen, Broadcast, Bug, ChatCircle, Circle, Cookie, Crop,
  Crown, Cube, Envelope, EnvelopeOpen, Eraser, Eye, File, FileText, Fingerprint, Ghost, GithubLogo, LinkSimple, Lock,
  Megaphone, Microphone, Moon, NumberFour, NumberOne, NumberThree, NumberTwo, NumberZero, PencilLine, Play,
  Presentation, Printer, Radio, Robot, Spinner, Star, Toolbox, Tree,
}
// Only ever picked by a person (the icon picker, a service's own icon, a profile): these weigh more than
// all the rest of a rack service, so they are a file of their own (icons-more.js, the same names), fetched
// the first time one is drawn. Name one in code and it still works; move it up to have it at once.
const LATER = `
  Acorn Airplane Alarm Alien AndroidLogo Aperture ArrowFatRight ArrowSquareRight ArrowsLeftRight DotsNine
  ListChecks PlugCharging WaveSine ClockCounterClockwise Baby Backpack Bag Balloon Bank Barcode Bathtub Bed
  Bicycle Binary Binoculars Bird Boat Bomb Bone Book Books BowlFood BracketsAngle Brain Bridge Briefcase Broom
  Buildings Bus Butterfly Cactus Cake Calculator Campfire Car Cardholder Carrot CastleTurret Cat ChartPie
  ChartScatter Clipboard Clock Cloud Club Code Coffee Coins Compass Confetti CreditCard Database Desktop
  Detective Diamond Disc DiscordLogo Dog Door Drop Ear Egg Factory Faders Feather FinnTheHuman Fire FirstAid
  Fish Flag Flashlight FlowerLotus FlyingSaucer ForkKnife GameController Gavel Gift GitBranch Globe
  GraduationCap Guitar Hammer Hand HandPalm Handbag HandsClapping Handshake HardDrive Headphones Heart
  Heartbeat Horse Hourglass IceCream IntersectSquare Keyboard Ladder Lamp Laptop Leaf LegoSmiley Lifebuoy
  Lightning LinuxLogo MagicWand Mailbox MapPin Martini MaskHappy Medal Money Monitor Mountains
  MusicNote Newspaper Notepad NuclearPlant PaintBrush PaintBucket Parachute Path Pause PawPrint Pen Percent
  Person PersonArmsSpread Phone PiggyBank Pill Pizza Planet Plant Popcorn Prohibit PuzzlePiece QrCode Rabbit
  Radioactive Rainbow Receipt Recycle RedditLogo Rocket RocketLaunch Ruler Scales Scissors Scroll Shield
  ShieldCheck ShootingStar ShoppingCart ShoppingCartSimple Shrimp Shuffle SignIn Siren Skull Smiley SmileyWink Snowflake Spade
  Sparkle SpeakerHigh Spiral Sunglasses Swap Sword Syringe Taxi ThumbsDown ThumbsUp Ticket Timer Toilet Tooth
  Tornado Train Trophy Truck Umbrella UsersThree VideoCamera Wallet Watch WifiHigh Wind Wine Yarn
`.trim().split(/\s+/)

let _more = null, _asked = null
const _wait = new Set()
const NOTHING = new Map()
function _askMore() {
  _asked ||= import('./icons-more.js')
    .then((m) => { _more = m; _wait.forEach((f) => f()) })
    .catch(() => { _asked = null })       // offline, or a build since replaced: the next one drawn asks again
}
/** Ask for icons-more.js now: a page that will surely draw one (the portal's service cards). */
export const moreIcons = () => { if (!_more) _askMore() }
/** An icon of icons-more.js by its Phosphor name: an empty box of its size until the file is here. */
export function laterIcon(k) {
  const C = forwardRef((props, ref) => {
    const I = useSyncExternalStore((f) => { _wait.add(f); if (!_more) _askMore(); return () => _wait.delete(f) }, () => _more?.[k], () => undefined)
    return I ? createElement(I, { ref, ...props }) : createElement(IconBase, { ref, ...props, weights: NOTHING })
  })
  C.displayName = `${k}Icon`
  return C
}
export const _kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').toLowerCase()
for (const [k, C] of [...Object.entries(_EXTRA), ...LATER.map((k) => [k, laterIcon(k)])]) { const n = _kebab(k); if (!ICONS[n]) ICONS[n] = C }

// The full pool the icon PICKER offers (curated project marks + the extended set).
export const PICKER_ICONS = Array.from(new Set([...PROJECT_ICONS, ...Object.keys(_EXTRA).map(_kebab), ...LATER.map(_kebab), 'jungwoo', 'soomi', 'tony'])).sort()

/**
 * searchIcons — filter a list of icon names by a query, the way phosphoricons.com
 * does: match the name OR any of the icon's own tags (ICON_TAGS, baked from
 * Phosphor's catalog), so "nut" finds `acorn` and "nasa" finds `rocket`.
 *
 *   searchIcons('nut')                  → ['acorn', …]
 *   searchIcons(q, PROJECT_ICONS)       → search just the project marks
 *
 * An empty query returns the pool unchanged. Every term must match (AND), so
 * "smiley wink" narrows rather than widens.
 */
export function searchIcons(query, pool = PICKER_ICONS) {
  const terms = String(query || '').toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return pool
  return pool.filter((name) => {
    const hay = name + ' ' + (ICON_TAGS[name] || []).join(' ')
    return terms.every((t) => hay.includes(t))
  })
}

/**
 * strokeIcon — like customIcon, but for LINE-ART (stroke) marks. Phosphor's
 * IconBase only sets the svg `fill`, so a stroke icon wouldn't follow the
 * `color` prop; this sets CSS `color` instead so `stroke="currentColor"` (and
 * `fill="currentColor"` for solid bits) track size/color/weight identically.
 *
 *   const Mark = strokeIcon((sw) => (
 *     <g fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
 *       <path d="…"/>                                    // paths on a 256×256 grid
 *       <circle cx="…" cy="…" r="…" fill="currentColor" stroke="none"/>
 *     </g>
 *   ), 'Mark')
 *
 * `render(strokeWidth)` is called with the weight's stroke width (thin…bold).
 */
const STROKE_BY_WEIGHT = { thin: 8, light: 12, regular: 16, bold: 22, fill: 16, duotone: 16 }
export function strokeIcon(render, name = 'StrokeIcon') {
  const C = forwardRef(function StrokeIcon(
    { size = 16, color = 'currentColor', weight = 'regular', mirrored = false, alt, style, ...rest }, ref) {
    return createElement('svg', {
      ref, xmlns: 'http://www.w3.org/2000/svg',
      width: size, height: size, viewBox: '0 0 256 256', fill: 'none',
      style: { color, ...style },
      transform: mirrored ? 'scale(-1, 1)' : undefined, ...rest,
    },
      alt && createElement('title', null, alt),
      render(STROKE_BY_WEIGHT[weight] ?? 16, weight),
    )
  })
  C.displayName = name
  return C
}

/**
 * fillIcon — build an icon from FILLED paths with a custom viewBox (for logos /
 * brand marks that aren't on Phosphor's 256 grid). Paths use
 * `fill="currentColor"`; the component sets CSS `color` so the `color` prop and
 * inherited text color both apply. Aspect ratio is preserved (letterboxed in the
 * square `size` box). `weight` is accepted but has no effect (single design).
 */
export function fillIcon(viewBox, content, name = 'FillIcon') {
  const C = forwardRef(function FillIcon(
    { size = 16, color = 'currentColor', weight, mirrored = false, alt, style, ...rest }, ref) {
    return createElement('svg', {
      ref, xmlns: 'http://www.w3.org/2000/svg',
      width: size, height: size, viewBox, fill: 'currentColor',
      style: { color, ...style },
      transform: mirrored ? 'scale(-1, 1)' : undefined, ...rest,
    }, alt && createElement('title', null, alt), content)
  })
  C.displayName = name
  return C
}

// ── LILAK brand mark — exact vector from the user's lilak.svg ───────────────
// viewBox cropped to the artwork's bounding box (trims the empty top/bottom
// margin); a thin stroke on the filled shapes thickens the lines slightly.
// viewBox = the artwork's fill bounding box (124 138 772 582) padded 12px on every
// side: the shapes below are stroked (strokeWidth 16 → an 8px halo beyond the fill),
// and the tight bbox clipped that halo — most visibly the outer arc's left/right.
const LilakMark = fillIcon('112 126 796 606', (
  <g stroke="currentColor" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round">
    <path fill="currentColor" d="M875.866821,495.848602 C881.774231,491.423553 886.408447,491.151642 890.626770,494.723877 C894.929016,498.367249 895.664734,503.677307 892.378113,509.681366 C868.406311,553.473206 837.095642,591.218567 798.493408,622.849670 C752.824646,660.270935 701.054749,685.817749 644.255981,701.441040 C613.844238,709.806213 582.953247,715.101135 551.455261,717.523621 C504.455688,721.138306 458.347290,716.933594 413.103088,703.808594 C361.869781,688.946167 316.389191,663.447571 276.466583,628.210205 C224.279419,582.147705 187.666412,525.416260 162.779770,460.723206 C146.422836,418.203156 136.581345,374.143646 130.522507,329.112518 C127.300751,305.167419 125.282471,281.157379 124.527382,256.999451 C124.162804,245.335205 124.003860,233.686432 124.107811,222.027054 C124.132980,219.203354 124.297516,216.346649 124.770653,213.568619 C125.636612,208.484055 129.907089,205.054016 135.003891,205.025406 C139.888443,204.997986 144.250519,208.686508 145.118729,213.728226 C145.370621,215.190933 145.315338,216.718674 145.291809,218.214874 C144.838028,247.047119 145.318771,275.858368 148.408630,304.548187 C155.389923,369.370422 169.974335,432.141815 198.994171,491.020081 C230.254929,554.444946 274.162933,606.739380 334.150238,644.845276 C374.949768,670.762573 419.388702,686.958435 467.274048,693.703735 C486.438416,696.403320 505.716949,698.085449 525.027710,697.518677 C617.001465,694.819397 701.646729,669.660217 775.723938,613.618225 C816.806396,582.537903 849.844666,544.322144 873.989868,498.634613 C874.453979,497.756439 875.068909,496.957977 875.866821,495.848602 z" />
    <path fill="currentColor" d="M272.181732,388.835876 C274.503937,415.504486 282.826416,439.119965 304.419403,455.546997 C328.505737,473.870819 355.873108,475.211578 383.276672,465.253265 C427.070282,449.338989 455.246399,417.326019 471.534790,374.322174 C478.375366,356.261963 482.272339,337.514832 481.584290,318.144562 C480.827454,296.838379 475.570618,276.704163 463.983948,258.489746 C446.688782,231.301514 415.686432,222.761230 386.159882,236.999573 C370.450348,244.575104 358.059570,255.897507 348.005127,269.967133 C343.527679,276.232605 338.337738,277.870056 333.243164,274.594574 C327.977142,271.208862 326.867950,264.362701 331.118011,258.302490 C348.525665,233.480637 370.973297,215.675232 401.573761,210.657959 C432.926819,205.517273 458.445862,216.573868 477.405121,241.664032 C498.089294,269.036865 504.683960,300.745239 501.725159,334.264648 C498.212067,374.063293 483.064453,409.443695 456.663483,439.515717 C432.879944,466.606445 403.771332,485.227386 367.511505,490.609375 C321.085693,497.500214 276.502289,475.580994 258.869293,425.756348 C245.910995,389.140717 249.609375,353.374084 264.757507,318.254913 C272.225586,300.941071 282.226166,285.332214 295.516663,271.880005 C298.189850,269.174255 301.090607,266.973389 305.048004,267.161987 C309.415131,267.370148 312.567871,269.602692 314.317657,273.676056 C316.210663,278.082886 315.025360,281.908051 311.775513,285.074402 C290.968994,305.346405 279.687622,330.538757 273.786530,358.495697 C271.707367,368.346100 271.683411,378.347504 272.181732,388.835876 z" />
    <path fill="currentColor" d="M742.061279,263.075134 C772.682373,228.089233 803.074097,193.372711 833.468689,158.658661 C837.528076,154.022339 841.562927,149.363647 845.678711,144.777771 C850.947510,138.907135 856.834167,138.197357 861.771790,142.742386 C866.524780,147.117508 866.446594,153.655853 861.429016,159.148254 C826.039856,197.886475 791.960754,237.776077 757.574402,277.394531 C753.788574,281.756409 749.525757,285.796417 746.242859,291.508026 C752.587036,296.646729 758.829285,301.810883 765.184082,306.832489 C802.447266,336.277832 838.868164,366.712341 873.746338,398.968170 C877.071106,402.042999 879.695374,405.412506 878.841919,410.233826 C877.359802,418.606903 867.848511,421.958679 861.035767,416.403168 C856.783142,412.935333 852.850220,409.069977 848.833618,405.319031 C813.853577,372.652374 776.414856,342.910767 739.090027,313.033234 C735.189270,309.910767 731.270447,306.810333 727.401306,303.649109 C720.150269,297.724762 719.239685,289.866241 725.200439,282.656555 C730.612610,276.110352 736.278625,269.774078 742.061279,263.075134 z" />
    <path fill="currentColor" d="M599.857544,288.071594 C605.148926,270.004395 612.368103,253.247513 622.582336,237.859482 C623.867004,235.924133 625.187988,233.951828 626.813293,232.315643 C631.094421,228.005920 637.011963,227.684860 641.226990,231.313538 C645.490051,234.983582 646.269592,240.856033 642.600220,245.683105 C627.819336,265.127533 620.846375,287.758026 615.728271,311.127319 C614.855347,315.112854 613.671936,319.203491 614.566406,323.940521 C617.861328,321.977875 620.865906,320.010223 624.028137,318.341309 C630.747620,314.795135 637.880249,312.252136 645.554138,313.205017 C662.611694,315.323090 672.977661,326.482025 673.987122,345.120605 C675.278687,368.966217 668.063416,390.229340 651.201965,407.501312 C637.091553,421.955414 617.505493,420.200531 605.534180,403.866638 C598.666443,394.496185 595.621399,383.594635 593.708069,372.363617 C588.862244,343.919373 592.179077,316.032684 599.857544,288.071594 M640.310852,334.106171 C636.443359,334.741730 633.086975,336.462524 629.937561,338.753357 C625.148438,342.236847 621.071960,346.400665 618.346252,351.636353 C616.826843,354.554993 612.916016,355.933197 613.090515,359.809052 C613.559998,370.239227 615.558167,380.356354 620.921936,389.420074 C625.947876,397.912811 632.361694,398.251617 638.913513,390.663666 C646.652222,381.701019 650.279358,370.866272 652.687378,359.515869 C653.982483,353.411530 654.390259,347.319092 652.378052,341.282532 C650.474487,335.571716 647.343323,333.566437 640.310852,334.106171 z" />
    <path fill="currentColor" d="M679.727905,500.742981 C682.257507,497.619385 684.402405,494.622131 686.902954,491.958832 C691.128784,487.458008 697.332947,486.959564 701.766846,490.493011 C705.839844,493.738831 707.088989,500.677277 703.662964,504.959869 C680.925171,533.382812 654.780334,557.441711 618.845642,567.990112 C596.094360,574.668640 573.371765,574.620422 551.614990,564.042908 C529.340698,553.213806 518.974915,533.571350 513.765442,510.558136 C509.598969,492.152527 510.294495,473.511871 511.913605,454.894836 C512.527222,447.839325 517.818176,443.133728 523.651917,443.870392 C529.775879,444.643616 533.016907,449.744812 532.566162,457.224396 C531.574890,473.673431 530.667175,490.122345 534.321228,506.429901 C536.200073,514.814819 539.205750,522.730530 543.923889,529.872009 C552.521790,542.886108 565.182434,549.163269 580.350159,550.722290 C605.961365,553.354797 628.107239,544.357483 648.522949,529.914124 C660.146423,521.690918 670.292725,511.848083 679.727905,500.742981 z" />
    <path fill="currentColor" d="M368.187317,380.901367 C348.535461,364.880280 352.983368,335.536377 374.636200,325.095490 C386.879456,319.191833 401.478943,321.636719 411.127838,331.072662 C421.599640,341.313293 424.260681,355.293152 418.274323,368.616791 C412.863495,380.659424 399.664551,388.447662 386.433777,387.694489 C379.716553,387.312103 373.800262,385.114746 368.187317,380.901367 z" />
    <path fill="currentColor" d="M398.779541,558.937256 C398.102356,547.174011 397.452728,535.887634 396.777191,524.602905 C396.582214,521.345642 397.087097,518.283936 399.139587,515.643921 C403.840637,509.597198 413.136719,510.552887 416.541595,517.515076 C417.325256,519.117554 417.832336,520.993164 417.928955,522.772278 C418.776520,538.380249 419.563141,553.992126 420.229065,569.608826 C420.445831,574.691589 418.477203,578.764893 413.438873,580.686279 C407.000275,583.141724 400.425842,578.893005 399.728973,571.852051 C399.319580,567.716064 399.101410,563.561157 398.779541,558.937256 z" />
  </g>
), 'LilakMark')

// Tag it under both names so <Icon name="lilak"/> and <Icon name="라일락"/> work.
ICONS.lilak = LilakMark
ICONS['라일락'] = LilakMark

/** Phosphor's "cards" with an × in the front card: close every tab (the rack title bar
 *  and an editor column's strip). The cards' outline is Phosphor's own; the × is drawn
 *  at its stroke weight (16) in the front card's middle. */
const CardsX = customIcon({
  regular: <>
    <path d="M184,72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V88A16,16,0,0,0,184,72Zm0,128H40V88H184V200ZM232,56V176a8,8,0,0,1-16,0V56H64a8,8,0,0,1,0-16H216A16,16,0,0,1,232,56Z" />
    <path d="M88,120l48,48M136,120,88,168" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" />
  </>,
}, 'CardsX')
ICONS['cards-x'] = CardsX

/** Phosphor's "tabs", drawn half again as tall (its own is a flat strip that reads poorly at
 *  bar size) at its stroke weight, 16: the rack title bar's "every tab" button. `tabs-x`: the
 *  same with an × in the front tab — close every open tab. */
const TALL_TABS = 'M8,200H248M18,200,42,56h76l24,144M156,56h14l24,144M204,56h14l24,144'
const TabsTall = customIcon({
  regular: <path d={TALL_TABS} fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />,
}, 'TabsTall')
const TabsX = customIcon({
  regular: <path d={`${TALL_TABS}M62,110l36,36M98,110l-36,36`} fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />,
}, 'TabsX')
ICONS['tabs-tall'] = TabsTall
/** Phosphor's "file" with its "clock-counter-clockwise" in front, the file's lines cut short round
 *  the clock: the rack title bar's "open the tab closed last". */
ICONS['file-clock'] = customIcon({
  regular: <>
    <path d="M66,204H16V12H120l56,56H120V12" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
    <path transform="translate(57 59) scale(.82)" stroke="currentColor" strokeWidth="4" d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" />
  </>,
}, 'FileClock')
ICONS['tabs-x'] = TabsX
/** Going out and keeping nothing: Phosphor's "file-x", its × half as large again so it reads at a button's size. */
ICONS['file-discard'] = customIcon({
  regular: <>
    <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" />
    <path d="M92,120l72,72M164,120l-72,72" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
  </>,
}, 'FileDiscard')
/** A HWPX file, as Phosphor's "file-html" says HTML, out of its own letters at its size and weight: the sheet and
 *  the H are file-html's, the W its M turned over, the P file-jpg's and the X file-jsx's, brought to its height. */
ICONS['file-hwpx'] = customIcon({
  regular: <>
    <path d="M216,120V88a8,8,0,0,0-2.34-5.66l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40v80a8,8,0,0,0,16,0V40h88V88a8,8,0,0,0,8,8h48v24a8,8,0,0,0,16,0ZM160,51.31,188.69,80H160ZM68,160v48a8,8,0,0,1-16,0V192H32v16a8,8,0,0,1-16,0V160a8,8,0,0,1,16,0v16H52V160a8,8,0,0,1,16,0Z" />
    <path transform="matrix(1 0 0 -1 -56 368)" d="M196,160v48a8,8,0,0,1-16,0V184l-9.6,12.8a8,8,0,0,1-12.8,0L148,184v24a8,8,0,0,1-16,0V160a8,8,0,0,1,14.4-4.8L164,178.67l17.6-23.47A8,8,0,0,1,196,160Z" />
    <path d="M172,152H156a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0v-8h8a24,24,0,0,0,0-48Zm0,32h-8V168h8a8,8,0,0,1,0,16Z" />
    <path d="M212,160l32,48M244,160l-32,48" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" />
  </>,
}, 'FileHwpx')

/** jungwoo's own face, on Phosphor's grid: clear glasses and a three-strand fringe in the line weights, dark
 *  sunglasses in fill. Drawn by hand (no Phosphor original); pickable, but never dealt to anybody (Avatar.jsx). */
const JW_HAIR = 'M46,122C22,104 18,66 48,48C68,20 118,10 146,28C190,24 230,54 228,88C227,104 222,114 212,122'
const JW_FRINGE = 'L202,120V78C199,90 191,99 178,103C180,90 176,78 167,67C160,86 147,100 129,106C132,93 128,81 119,71C111,89 97,100 79,106C82,94 78,86 71,80C67,87 61,93 54,97V121Z'
const JW_FRINGE_FILL = 'H194V92C193,100 191,106 187,110C189,100 187,90 181,82C176,96 168,107 156,112C158,101 156,91 150,83C145,99 135,110 121,115C124,104 123,94 117,86C110,102 97,113 81,118C85,109 85,101 82,93C77,105 70,113 62,117V122Z'
ICONS.jungwoo = strokeIcon((w, weight) => {
  const fill = weight === 'fill', solid = { fill: 'currentColor', strokeWidth: 4 }
  return (
    <g transform="rotate(-8 128 128)" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      {fill && <path d={JW_HAIR + JW_FRINGE_FILL} fill="currentColor" stroke="none" />}
      {weight === 'duotone' && <path d={JW_HAIR + JW_FRINGE} fill="currentColor" stroke="none" opacity="0.2" />}
      <path d={fill ? JW_HAIR : JW_HAIR + JW_FRINGE} />
      <path d="M54,118v26c0,46 32,80 74,80s74,-34 74,-80v-26" />
      <path d="M54,136c-22,-6 -22,28 2,26M202,136c22,-6 22,28 -2,26" fill={w > 12 ? 'currentColor' : 'none'} />
      {fill ? <>
        <path d="M56,138H200" strokeWidth="10" />
        <path d="M90,128h12a19,19,0,0,1,19,19v4a19,19,0,0,1,-19,19h-12a19,19,0,0,1,-19,-19v-4a19,19,0,0,1,19,-19ZM154,128h12a19,19,0,0,1,19,19v4a19,19,0,0,1,-19,19h-12a19,19,0,0,1,-19,-19v-4a19,19,0,0,1,19,-19Z" {...solid} />
      </> : <path d="M90,128h10a18,18,0,0,1,18,18v4a18,18,0,0,1,-18,18h-10a18,18,0,0,1,-18,-18v-4a18,18,0,0,1,18,-18ZM156,128h10a18,18,0,0,1,18,18v4a18,18,0,0,1,-18,18h-10a18,18,0,0,1,-18,-18v-4a18,18,0,0,1,18,-18ZM56,139L72,143M118,143q10,-6 20,0M184,143L200,139" strokeWidth={Math.min(w, 12)} />}
      <path d="M98,184C116,190 140,190 158,184C156,210 100,210 98,184Z" {...(w > 8 ? solid : { strokeWidth: 6 })} />
    </g>
  )
}, 'Jungwoo')
ICONS.jungwoo.face = true
/** tony: parted hair swept both ways, round glasses, a smile that shows the teeth. Drawn by hand like jungwoo. */
const TONY_HAIR = 'M48,134C24,106 24,58 62,36C84,22 106,26 116,44C138,14 190,20 212,52C230,80 226,110 208,134L202,130C202,112 196,100 184,94C156,92 130,82 116,62C108,84 92,98 70,104C60,110 54,118 54,130Z'
ICONS.tony = strokeIcon((w, weight) => (
  <g transform="rotate(5 128 128)" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    {weight === 'duotone' && <path d={TONY_HAIR} fill="currentColor" stroke="none" opacity="0.2" />}
    <path d={TONY_HAIR} fill={weight === 'fill' ? 'currentColor' : 'none'} />
    <path d="M54,126v18c0,46 32,82 74,82s74,-36 74,-82v-18" />
    <path d="M54,138c-22,-6 -22,28 2,26M202,138c22,-6 22,28 -2,26" fill={w > 12 ? 'currentColor' : 'none'} />
    <path d="M73,144a23,23,0,1,0,46,0a23,23,0,1,0,-46,0ZM137,144a23,23,0,1,0,46,0a23,23,0,1,0,-46,0ZM119,141q9.0,-7 18,0M56,137L73,141M200,137L183,141" strokeWidth={Math.min(w, 10)} />
    <path d="M98,184C116,190 140,190 158,184C156,212 100,212 98,184Z" strokeWidth={Math.min(w, 9)} />
  </g>
), 'Tony')
ICONS.tony.face = true
/** soomi: a blunt bob with a two-strand fringe, squarish glasses, a small smile. The face is one line from fringe to
 *  fringe; in fill it starts inside the solid hair, so no round end shows. Drawn by hand like jungwoo. */
const SOOMI_HAIR = 'M78.25,199L36,205Q25,206 26,195C29,166 25,136 28,108C34,52 74,20 128,20S222,52 228,108C231,136 227,166 230,195Q231,206 220,205L177.75,199C189.5,187 196,170 196,150V110C186,103 177,90 172,74C169,90 160,101 148,108C149,96 144,86 135,77C130,93 120,104 107,110C108,99 103,90 95,83C88,97 77,107 60,110V150C60,170 66.5,187 78.25,199Z'
ICONS.soomi = strokeIcon((w, weight) => (
  <g fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    {weight === 'duotone' && <path d={SOOMI_HAIR} fill="currentColor" stroke="none" opacity="0.2" />}
    <path d={SOOMI_HAIR} {...(weight === 'fill' && { fill: 'currentColor', strokeWidth: 6 })} />
    <path d={weight === 'fill' ? 'M196,90V150C196,190 170,218 128,218S60,190 60,150V90' : 'M196,110V150C196,190 170,218 128,218S60,190 60,150V110'} />
    <path d="M116,187q12,10 24,0M89,127h18a14,14,0,0,1,14,14v12a14,14,0,0,1,-14,14h-18a14,14,0,0,1,-14,-14v-12a14,14,0,0,1,14,-14ZM149,127h18a14,14,0,0,1,14,14v12a14,14,0,0,1,-14,14h-18a14,14,0,0,1,-14,-14v-12a14,14,0,0,1,14,-14ZM121,143q7,-5 14,0M61,141L75,143M195,141L181,143" strokeWidth={Math.min(w, 10)} />
  </g>
), 'Soomi')
ICONS.soomi.face = true

/** `txt:AB` → the text a letter icon shows (A–Z, 0–9, 1–4 of them), else "". */
export const iconText = (name) => (typeof name === 'string' && name.startsWith('txt:')
  ? name.slice(4).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) : '')

// IBM Plex Sans 700 (the kit's own sans, so every device draws the same), per 1000 em,
// measured in a browser: cap height, and each capital's advance (digits are all 600).
const CAP = 0.698
const ADV = { A: 685, B: 667, C: 651, D: 697, E: 607, F: 585, G: 719, H: 724, I: 432, J: 559, K: 696, L: 530, M: 819,
  N: 724, O: 714, P: 656, Q: 714, R: 674, S: 624, T: 584, U: 694, V: 650, W: 973, X: 673, Y: 649, Z: 607 }
const width = (t) => [...t].reduce((n, ch) => n + (ADV[ch] || 600), 0) / 1000   // in em
// 4 letters sit as 2×2 in a smaller box than 1–3 do, so the block keeps a margin.
const BOX4 = 78, GAP4 = 8

/**
 * A letter icon in a size×size box.
 * 1–3 letters: one row in the font's own proportions, as wide as the box, centred
 * vertically (capped so a lone narrow letter is no taller than the box).
 * 4: 2×2, each row stretched to a BOX4-wide block centred in the box.
 */
function TextIcon({ text, size, color, style, ...rest }) {
  const font = { fontWeight: 700, fontFamily: "'IBM Plex Sans', var(--font-sans, sans-serif)" }
  let rows
  if (text.length === 4) {
    const h = (BOX4 - GAP4) / 2, x = (100 - BOX4) / 2
    rows = [text.slice(0, 2), text.slice(2)].map((r, i) => ({ r, x, w: BOX4, y: x + h * (i + 1) + GAP4 * i, fs: h / CAP }))
  } else {
    const fs = Math.min(100 / width(text), 100 / CAP)
    const w = fs * width(text)
    rows = [{ r: text, x: (100 - w) / 2, w, y: 50 + (fs * CAP) / 2, fs }]
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill={color} aria-label={text} role="img"
      style={{ flex: 'none', ...style }} {...rest}>
      {rows.map(({ r, x, w, y, fs }, i) => (
        // textLength pins the width even if another font stands in for Plex.
        <text key={i} x={x} y={y} textLength={w} lengthAdjust="spacingAndGlyphs" fontSize={fs} {...font}>{r}</text>
      ))}
    </svg>
  )
}

/** `box:7` → a page number (a webpages page's card, whose plate is the square around it): Phosphor's
 *  bold number-*, drawn a little closer; from 10 up, which Phosphor does not have, letter-icon digits. */
export const iconBox = (name) => (typeof name === 'string' && name.startsWith('box:')
  ? name.slice(4).replace(/[^0-9]/g, '').slice(0, 3) : '')
const NUMBERS = [NumberZero, NumberOne, NumberTwo, NumberThree, NumberFour, NumberFive, NumberSix, NumberSeven, NumberEight, NumberNine]

export default function Icon({ name, size = 16, weight = 'regular', color = 'currentColor', ...rest }) {
  const box = iconBox(name)
  const One = box.length === 1 && NUMBERS[box]
  if (One) return <One size={size} weight="bold" color={color} viewBox="28 28 200 200" {...rest} />
  if (box) return <TextIcon text={box} size={size} color={color} {...rest} />
  const text = iconText(name)
  if (text) return <TextIcon text={text} size={size} color={color} {...rest} />
  const C = ICONS[name] || X
  return <C size={size} weight={weight} color={color} {...rest} />
}
