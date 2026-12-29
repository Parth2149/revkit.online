import seed from '../../revkit-seed-data.json';
import config from '../../site.config.json';
import metricsCache from '../../scripts/github-metrics-cache.json';
import releaseData from './releases.json';
import { guides } from './guides.js';

export { seed, config };
export const slug = value => value === '.NET' ? 'dotnet' : value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
export const href = route => base + route;
export const canonical = route => config.url.replace(/\/$/, '') + href(route);

// Closed-source and freeware tools that must never display stars
const CLOSED_SOURCE_OR_FREEWARE = new Set([
  'obsidian', 'davinci-resolve', 'ida-free', 'burp-suite', 'photopea',
  'binary-ninja', 'charles-proxy', 'fiddler', 'pdf24-creator', 'cerbero-suite',
  'pdf-stream-dumper', 'cff-explorer', 'dotpeek', 'gda', 'hopper-disassembler',
  'ida-pro', 'intel-pin', 'jeb-decompiler', 'ollydbg', 'pestudio',
  'process-explorer', 'trid', 'windbg', 'procmon',
  'chitra-studio', 'labelcropper'
]);
const CLOSED_LICENSES = new Set(['Proprietary', 'Freeware', 'Commercial', 'Closed Source']);

// Helper for proper indefinite article with licenses
export function withArticle(license) {
  if (!license) return 'an open-source';
  const lower = license.toLowerCase().trim();
  const vowelSounds = ['a', 'e', 'i', 'o', 'u', 'mit', 'mpl', 'agpl', 'lgpl', 'epl', 'apache'];
  const firstWord = lower.split(/[^a-z0-9]/)[0];
  const startsWithVowel = vowelSounds.some(prefix => lower.startsWith(prefix) || firstWord === prefix);
  const article = startsWithVowel ? 'an' : 'a';
  return `${article} ${license}`;
}

export const tools = seed.tools.filter(tool => tool.category !== 'Comparisons').map(tool => {
  const toolSlug = slug(tool.name);
  const isClosed = CLOSED_SOURCE_OR_FREEWARE.has(toolSlug) || CLOSED_LICENSES.has(tool.license) || tool.pricing === 'Paid';

  let repoKey = null;
  if (tool.github && !isClosed) {
    try {
      const parsed = new URL(tool.github);
      if (parsed.hostname.toLowerCase() === 'github.com') {
        const parts = parsed.pathname.slice(1).split('/').filter(Boolean);
        if (parts.length >= 2 && !['orgs', 'topics', 'features'].includes(parts[0].toLowerCase())) {
          repoKey = `${parts[0].toLowerCase()}/${parts[1].toLowerCase()}`;
        }
      }
    } catch (e) {}
  }
  const metrics = repoKey && metricsCache[repoKey] && !metricsCache[repoKey].synthetic ? metricsCache[repoKey] : null;
  const realStars = metrics && typeof metrics.stars === 'number' && metrics.stars > 0 ? metrics.stars : null;
  const lastCommitDate = metrics?.lastCommit || metrics?.last_commit_date || null;
  let lastCommitFormatted = null;
  if (lastCommitDate) {
    try {
      const d = new Date(lastCommitDate);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      lastCommitFormatted = `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    } catch (e) {}
  }

  return {
    ...tool,
    slug: toolSlug,
    categorySlug: slug(tool.category),
    stars: realStars,
    status: metrics?.status || metrics?.maintenance_status || (isClosed ? 'Stable' : 'Active'),
    lastCommit: lastCommitDate,
    lastCommitFormatted
  };
});

export const categories = [...new Set(tools.map(tool => tool.category))];
export const platforms = [...new Set(tools.flatMap(tool => tool.platforms))];
export const licenses = [...new Set(tools.map(tool => tool.license))].sort();
export const prices = [...new Set(tools.map(tool => tool.pricing))];

export const categoryTitles = {
  'Disassemblers & Decompilers': 'Best Decompilers & IDA Pro Alternatives (2026)',
  'Debuggers': 'Best Debuggers (2026) — x64dbg, GDB & WinDbg',
  'Android': 'Best Android RE Tools (2026) — JADX, APKTool & Frida',
  '.NET': 'Best .NET Decompilers (2026) — dnSpyEx & ILSpy',
  'Analysis Utilities': 'Best Binary Analysis Utilities & Unpackers (2026)',
  'Binary Analysis Frameworks': 'Best Binary Analysis Frameworks (2026)',
  'Firmware & Embedded': 'Best Firmware Reverse Engineering Tools (2026)',
  'Network': 'Best Network Analysis Tools (2026) — Wireshark & More',
  'Distros & Environments': 'Best Malware Analysis Distros & Sandboxes (2026)',
  'Java': 'Best Java Decompilers & Bytecode Tools (2026)',
  'Game RE': 'Best Game Reverse Engineering Tools (2026)',
  'Software': 'Best Free Open Source Software Alternatives (2026)',
  'Audio': 'Best Free Open Source Audio Editors & DAWs (2026)'
};

export const categoryDescriptions = {
  'Disassemblers & Decompilers': 'Top decompilers, disassemblers & online decompilers (Ghidra, IDA Pro free, Binary Ninja, Cutter) for x86, ARM, and binary reverse engineering.',
  'Debuggers': 'Top debuggers & dynamic binary analysis tools: x64dbg, GDB, WinDbg, OllyDbg 64-bit, and Python debuggers for memory inspection and vulnerability research.',
  'Android': 'Top Android APK decompilers, DEX disassemblers, Dalvik bytecode inspection, and dynamic instrumentation tools (JADX, APKTool, Frida Android, MobSF).',
  '.NET': 'Top open-source .NET decompilers, C# assembly editors, and deobfuscation utilities: dnSpyEx, ILSpy, and de4dot for managed binary analysis.',
  'Analysis Utilities': 'Essential binary analysis utilities: 7-Zip (WinRAR alternative), Detect It Easy (DiE) packer detection, UPX executable unpacking, and PE/ELF inspectors.',
  'Binary Analysis Frameworks': 'Leading binary analysis frameworks for symbolic execution, intermediate representations (IR), disassembly, and automated analysis (Radare2, Angr, Capstone).',
  'Firmware & Embedded': 'Top firmware reverse engineering tools: Binwalk ROM extraction, UEFITool, FirmAE IoT emulation, and embedded hardware analysis utilities.',
  'Network': 'Top network packet sniffers, traffic interceptors, and API reverse engineering tools: Wireshark, Burp Suite Community, and mitmproxy.',
  'Distros & Environments': 'Top dedicated reverse engineering and malware analysis operating systems: FLARE VM, REMnux, Volatility memory forensics, and YARA rule sandboxes.',
  'Java': 'Top Java decompilers and bytecode inspection tools: Bytecode Viewer, CFR, Fernflower, and Procyon for decompiling compiled JAR and class files.',
  'Game RE': 'Top game reverse engineering tools, memory scanners, cheat engine tables, runtime struct inspection, and memory debuggers for research.',
  'Software': 'Top free open-source & web alternatives to Canva, Figma, Adobe Creative Cloud, CapCut, Midjourney, Runway, Notion, Microsoft 365 (Excel), Acrobat, Postman, TeamViewer & 1Password.',
  'Audio': 'Top free open-source audio editors, digital audio workstations, and Audacity alternatives for multi-track sound recording, editing, and mixing.'
};

export const metaDescription = text => text.length <= 160 ? text : text.slice(0, 157).replace(/\s+\S*$/, '') + '…';

const BRAND_ALIASES = {
  'adobe photoshop': 'Photoshop',
  'photoshop object selection': 'Photoshop',
  'photoshop generative fill': 'Photoshop',
  'photoshop gif export': 'Photoshop',
  'adobe premiere pro': 'Premiere',
  'adobe premiere': 'Premiere',
  'premiere elements': 'Premiere',
  'adobe illustrator': 'Illustrator',
  'adobe illustrator live trace': 'Illustrator',
  'adobe acrobat': 'Acrobat',
  'adobe acrobat pro': 'Acrobat',
  'adobe acrobat dc': 'Acrobat',
  'adobe acrobat reader': 'Acrobat',
  'adobe acrobat page sorter': 'Acrobat',
  'chatgpt plus': 'ChatGPT',
  'chatgpt plus for private documents': 'ChatGPT',
  'chatgpt desktop': 'ChatGPT',
  'postman grpc': 'Postman',
  'ida pro on macos': 'IDA Pro',
  'canva pro': 'Canva',
  'canva magic eraser': 'Canva',
  'canva design engine': 'Canva',
  'canva suite': 'Canva',
  'canva graphics': 'Canva',
  'microsoft 365': 'Office',
  'microsoft office': 'Office',
  'microsoft excel': 'Excel',
  'atlassian confluence': 'Confluence'
};

function normalizeBrand(raw) {
  if (!raw) return null;
  let b = raw.replace(/ Replacement$/i, '').replace(/ Conversational$/i, '').replace(/ \(.*\)$/, '').trim();
  if (!b) return null;
  return BRAND_ALIASES[b.toLowerCase()] || b;
}

export function getTargetBrand(tool) {
  if (tool.tag && tool.tag.endsWith(' Replacement')) {
    return normalizeBrand(tool.tag);
  }
  if (!tool.replaces) return null;
  return normalizeBrand(tool.replaces.split('/')[0]);
}

export function getAllTargetBrands(tool) {
  const brands = new Set();
  const primary = getTargetBrand(tool);
  if (primary) brands.add(primary);
  if (tool.replaces) {
    for (const part of tool.replaces.split('/')) {
      const b = normalizeBrand(part);
      if (b) brands.add(b);
    }
  }
  return [...brands];
}

export const catRoles = {
  'Disassemblers & Decompilers': 'Decompiler & Disassembler',
  'Debuggers': 'Debugger & Dynamic RE',
  'Android': 'Android APK Decompiler',
  '.NET': '.NET Decompiler',
  'Binary Analysis Frameworks': 'Binary Analysis Framework',
  'Analysis Utilities': 'Binary Analysis Utility',
  'Network': 'Packet Sniffer & Network RE',
  'Firmware & Embedded': 'Firmware Analysis & ROM RE',
  'Game RE': 'Memory Scanner & Game RE',
  'Distros & Environments': 'Malware Analysis Lab',
  'Java': 'Java Bytecode Decompiler',
  'Audio': 'Open Source Audio Editor',
  'Software': 'Open Source Software Alternative'
};

export const shortRoles = {
  'Disassemblers & Decompilers': 'Decompiler',
  'Debuggers': 'Debugger',
  'Android': 'APK Decompiler',
  '.NET': '.NET Decompiler',
  'Binary Analysis Frameworks': 'Binary Analysis',
  'Analysis Utilities': 'Analysis Utility',
  'Network': 'Packet Sniffer',
  'Firmware & Embedded': 'Firmware RE',
  'Game RE': 'Game RE Tool',
  'Distros & Environments': 'Malware Lab',
  'Java': 'Java Decompiler',
  'Audio': 'Audio Editor',
  'Software': 'Open Source Tool'
};

export const catKeywords = {
  'Disassemblers & Decompilers': 'decompiler & disassembler',
  'Debuggers': 'reverse engineering debugger',
  'Android': 'Android APK decompiler',
  '.NET': '.NET C# decompiler',
  'Binary Analysis Frameworks': 'binary analysis framework',
  'Analysis Utilities': 'binary analysis utility',
  'Network': 'packet sniffer & network RE tool',
  'Firmware & Embedded': 'firmware analysis & ROM RE tool',
  'Game RE': 'memory scanner & game RE tool',
  'Distros & Environments': 'malware analysis environment',
  'Java': 'Java bytecode decompiler',
  'Audio': 'open-source audio editor',
  'Software': 'open-source software replacement'
};

export function platShort(tool) {
  const p = tool.platforms;
  if (p.includes('Windows') && p.includes('macOS') && p.includes('Linux')) return 'Win/Mac/Linux';
  if (p.includes('Windows') && p.includes('Linux')) return 'Win/Linux';
  if (p.includes('Windows') && p.includes('macOS')) return 'Win/Mac';
  if (p.includes('Linux') && p.includes('macOS')) return 'Mac/Linux';
  if (p.includes('Windows')) return 'Windows';
  if (p.includes('Linux')) return 'Linux';
  if (p.includes('macOS')) return 'macOS';
  if (p.includes('Android')) return 'Android';
  return p.slice(0, 2).join('/');
}

export function platStr(tool) {
  if (tool.platforms.includes('Windows') && tool.platforms.includes('macOS') && tool.platforms.includes('Linux')) {
    return 'Windows, Mac & Linux';
  }
  return tool.platforms.join(', ');
}

// Licenses that restrict use or do not publish source under open-source terms
const NOT_OPEN_SOURCE = new Set([...CLOSED_LICENSES, 'BSL-1.1', 'Sustainable Use License', 'ELv2', 'Elastic License 2.0', 'Any Source Available', 'CC-BY-NC-4.0', 'Timescale License / Apache-2.0', 'Custom']);
export const isOpenSource = tool => !NOT_OPEN_SOURCE.has(tool.license) && !CLOSED_SOURCE_OR_FREEWARE.has(tool.slug) && tool.pricing !== 'Paid';

// Plain facts from the dataset only: no performance, privacy, or price claims we cannot source
export function toolSummary(tool) {
  const kind = isOpenSource(tool) ? `open source (${tool.license})` : `released under ${withArticle(tool.license)} license`;
  const price = { Free: 'free to use', Freemium: 'free to start, with paid plans', Paid: 'a paid product', Commercial: 'a commercial product' }[tool.pricing] || tool.pricing;
  return `${tool.name} is ${price} and ${kind}. It runs on ${tool.platforms.join(', ')}. People usually consider it in place of ${tool.replaces}.`;
}

// Grammatically extracted workflow use case for comparisons
export function getWorkflowUseCase(tool) {
  const d = tool.description.trim().replace(/\.$/, '');
  const match = d.match(/^(Decompiles|Analyzes|Edits|Models|Steps through|Injects|Packs|Runs|Scans|Interprets|Captures|Inspects|Extracts|Stores|Transcribes|Synthesizes|Manages|Emulates|Executes|Provides)\b/i);
  if (match) {
    const verb = match[1].toLowerCase();
    const rest = d.slice(match[0].length).trim();
    const gerundMap = {
      'decompiles': 'decompiling',
      'analyzes': 'analyzing',
      'edits': 'editing',
      'models': 'modeling',
      'steps through': 'stepping through',
      'injects': 'injecting',
      'packs': 'packing and unpacking',
      'runs': 'running',
      'scans': 'scanning',
      'interprets': 'interpreting',
      'captures': 'capturing',
      'inspects': 'inspecting',
      'extracts': 'extracting',
      'stores': 'securely storing',
      'transcribes': 'transcribing',
      'synthesizes': 'synthesizing',
      'manages': 'managing',
      'emulates': 'emulating',
      'executes': 'executing',
      'provides': 'utilizing'
    };
    const gerund = gerundMap[verb] || (verb.replace(/s$/, '') + 'ing');
    return `${gerund} ${rest}`;
  }
  return d.charAt(0).toLowerCase() + d.slice(1);
}

export function getInstallCommands(tool) {
  if (tool.install_command && typeof tool.install_command === 'string' && tool.install_command.trim().length > 0) {
    return [{
      manager: tool.install_manager || 'cli',
      cmd: tool.install_command.trim()
    }];
  }
  return [];
}

const repoOf = url => url?.match(/^https:\/\/github\.com\/([^/]+\/[^/]+?)\/?$/)?.[1];
const releasedRepos = new Set(releaseData.released);
const missingRepos = new Set(releaseData.missing);

// Best place to get the tool: checked guide link, then the latest release, then the official site
export function getDownloads(tool) {
  const guide = guides[tool.slug];
  if (guide) return guide.downloads.map(([label, url]) => ({ label, url }));
  const repo = repoOf(tool.github) || repoOf(tool.url);
  if (missingRepos.has(repo)) return [];
  const links = [];
  if (releasedRepos.has(repo)) links.push({ label: `Download ${tool.name}`, url: `https://github.com/${repo}/releases/latest` });
  if (tool.url && (!repo || repoOf(tool.url) !== repo)) links.push({ label: links.length ? 'Official website' : `Get ${tool.name} from its website`, url: tool.url });
  if (repo && !releasedRepos.has(repo)) links.push({ label: links.length ? 'View source on GitHub' : `Get ${tool.name} on GitHub`, url: `https://github.com/${repo}` });
  return links;
}

export const priceWord = tool => tool.pricing === 'Free' || tool.pricing === 'Freemium' ? 'Free ' : '';

export function toolTitle(tool) {
  if (guides[tool.slug]) return guides[tool.slug].title;
  if (tool.seo_title) return tool.seo_title;
  const brand = getTargetBrand(tool);
  const plat = platShort(tool);
  const role = catRoles[tool.category] || 'RE Tool';
  const shortRole = shortRoles[tool.category] || 'RE Tool';

  const candidates = [];
  if (brand) {
    candidates.push(
      `${tool.name} — ${priceWord(tool)}${brand} Alternative (2026)`,
      `${tool.name} — ${priceWord(tool)}${brand} Alternative (${plat})`,
      `${tool.name} — ${brand} Alternative (2026)`,
      `${tool.name} — ${priceWord(tool)}${brand} Alternative`,
      `${tool.name} — ${brand} Alternative`,
      `${tool.name} — ${shortRole}`
    );
  } else {
    candidates.push(
      `${tool.name} — ${role} (2026)`,
      `${tool.name} — ${shortRole} (${plat})`,
      `${tool.name} — ${role}`,
      `${tool.name} — ${shortRole}`
    );
  }

  for (const c of candidates) {
    if (c.length + 9 <= 65) return c;
  }
  return candidates[candidates.length - 1];
}

export function toolPageDescription(tool) {
  if (guides[tool.slug]) return guides[tool.slug].description;
  if (tool.seo_description) return metaDescription(tool.seo_description);
  const facts = `${tool.pricing}${isOpenSource(tool) ? ', open source' : ''}`;
  const base = `${tool.name}: ${tool.description}`;
  const candidates = [
    `${base} ${facts} (${tool.license}) for ${platStr(tool)}. Compare it with similar tools.`,
    `${base} ${facts} for ${platStr(tool)}. Compare similar tools.`,
    `${base} ${facts} for ${platStr(tool)}.`,
    `${base} ${facts}.`
  ];
  return candidates.find(text => text.length <= 158) || metaDescription(base);
}

export const defaultKeywords = 'reverse engineering tools, open source alternatives, free decompiler, github reverse engineering, ai reverse engineering, github alternatives, open source chatgpt alternatives, opencode, open source software directory, ghidra, x64dbg, wireshark, cheat engine, jadx, dnspy, radare2, binwalk, audacity, gimp, blender, static analysis, dynamic analysis, free photoshop alternative, free premiere pro alternative, free notion alternative, free microsoft office alternative, free ida pro alternative, self hosted alternatives, free ai video generator, ai ugc ad generator, 4x6 shipping label cropper, best open source software 2026, free developer tools, github trending tools, free canva alternative, free figma alternative, free capcut alternative, free excel alternative, free acrobat alternative, free teamviewer alternative, burp suite alternative';

export function keywordsFor(page) {
  if (page.kind === 'tool' && page.tool) {
    if (page.tool.seo_keywords) return page.tool.seo_keywords;
    const t = page.tool;
    const isClosed = CLOSED_SOURCE_OR_FREEWARE.has(t.slug) || CLOSED_LICENSES.has(t.license) || t.pricing === 'Paid';
    const allBrands = getAllTargetBrands(t);
    const brandKws = allBrands.map(b => `${b.toLowerCase()} alternative, free ${b.toLowerCase()} alternative 2026, best ${b.toLowerCase()} replacement`).join(', ');
    const tagKws = t.tag ? `, ${t.tag.toLowerCase()}` : '';
    const ghKw = t.github ? `, ${t.name} github` : '';
    const ossKw = isClosed ? '' : `, ${t.name} open source`;
    return `${t.name}, ${t.name} download, download ${t.name}${ghKw}, ${t.name} alternative${ossKw}, ${t.category.toLowerCase()} tools, ${t.platforms.join(', ').toLowerCase()}, ${t.license}${brandKws ? ', ' + brandKws : ''}${tagKws}`;
  }
  if (page.kind === 'alternative' && page.target) {
    const tName = (page.target.displayName || page.target.name).toLowerCase();
    const shortName = page.target.name.toLowerCase();
    const toolNames = page.target.tools.slice(0, 6).map(t => t.name.toLowerCase()).join(', ');
    return `${tName} alternative, free ${tName} alternative 2026, best ${shortName} alternatives, open source ${shortName} replacement, replace ${shortName}, ${shortName} free alternative, ${toolNames}`;
  }
  if (page.kind === 'stack' && page.stack) {
    return `${page.stack.slug.replace(/-/g, ' ')}, ${page.stack.name.toLowerCase()}, open source toolchain, ${page.stack.tools.map(t => t.name.toLowerCase()).join(', ')}`;
  }
  if (page.category) {
    const map = {
      'Disassemblers & Decompilers': 'ghidra, ghidra decompiler, download ghidra, github ghidra, decompiler, online decompiler, disassembler, ida pro free, ida pro price, ida pro 9.5, hex-rays decompiler, hopper disassembler, binary ninja decompiler, x86 decompiler, arm decompiler, free ida pro alternative, decompile exe to c, arm64 disassembler, cutter decompiler, reverse engineering tools',
      'Debuggers': 'debugger, what is a debugger, python debugger, gdb, online gdb, gdb compiler, x64dbg, x64dbg download, x64dbg tutorial, ollydbg 64 bit, ollydbg 1.10, ollydbg plugins, microsoft windbg, windbg download, windbg preview, dynamic binary analysis, pwndbg, gef, lldb debugger, windows kernel debugger',
      'Android': 'jadx, jadx github, jadx decompiler, jadx gui, apk decompiler, android apk decompiler, apk decompiler online, decompile apk, dex decompiler, apktool, apktool android, apktool download, apktool github, frida android, mobsf, apk to java online, frida ssl pinning bypass, smali disassembler, android reverse engineering 2026',
      '.NET': 'dnspy, dnspyex, dnspy download github, how to use dnspy, ilspy, ilspy download, ilspycmd, .net decompiler, c# decompiler, de4dot, dotnet deobfuscator, il disassembly, unity c# reverse engineering',
      'Java': 'java decompiler, best java decompiler, download java decompiler, class to java decompiler, java decompiler gui, bytecode viewer, dex2jar, cfr decompiler, fernflower decompiler, jar decompiler online',
      'Network': 'wireshark, wireshark download, wireshark download for windows 11, wireshark filter, wireshark github, tshark, packet sniffer, network packet sniffer, packet sniffer free, burp suite, portswigger burp suite, burp suite community, mitmproxy, free postman alternative, bruno api client, hoppscotch, http traffic interceptor',
      'Game RE': 'cheat engine, download cheat engine, cheat engine table, cheat table, mod engine, cheat engine pc, game reverse engineering tools, memory scanner, reclassex, reclass net, ue4ss, il2cpp dumper',
      'Firmware & Embedded': 'firmware analysis, binwalk, binwalk extract, binwalk windows, binwalk command, uefi analysis, iot reverse engineering, uefitool, firmae, router firmware extraction, jtag reverse engineering',
      'Distros & Environments': 'malware analysis, malware analysis sandbox, malware analysis online, dynamic malware analysis, malware analysis training, remnux, volatility memory forensics, yara malware rules, flare vm, cape sandbox, cuckoo sandbox alternative, memory dump analysis',
      'Analysis Utilities': '7zip, 7zip download, 7zip for windows 11, 7zip download for windows, winrar free alternative, upx github, upx executable packer, pe elf binary inspection, detect it easy, die, bpftrace, capa, pe-sieve, pe-bear, pestudio',
      'Binary Analysis Frameworks': 'radare2, radare2 windows, radare2 cutter, radare2 gui, radare2 tutorial, binary analysis framework, angr binary analysis, symbolic execution, capstone engine, keystone engine, slither, mythril, smart contract static analysis, rizin',
      'Software': 'chitra studio, ai campaign generator, labelcropper, 4x6 shipping label cropper, meesho flipkart amazon label cropper, canva alternative, free canva alternative, canva pro alternative, figma alternative, open source figma alternative, midjourney alternative, free midjourney alternative, runway alternative, excel alternative, free excel alternative, adobe acrobat alternative, free pdf editor, teamviewer alternative, rustdesk, adobe alternatives, alternatives to adobe, photoshop alternative, photoshop free, photoshop alternative free, opensource photoshop alternative, illustrator alternative, free illustrator alternative, adobe premiere pro alternative, blender 3d, gimp download, bitwarden password manager, 1password alternative, davinci resolve free, obs studio download, krita download, inkscape free, penpot, ollama, free notion alternative, appflowy, docmost, libreoffice download, free microsoft office alternative, stirling pdf, n8n workflow automation, activepieces, plane jira alternative, capcut alternative',
      'Audio': 'open source audio editor, audacity, audacity download, audacity free, audacity 4.0, free audio editor, digital audio workstation, lmms, ardour, tenacity, free fl studio alternative, open source daw 2026'
    };
    return map[page.category] || `${page.category.toLowerCase()} tools, open source software, security research`;
  }
  if (page.kind === 'comparison' && page.pair) {
    return `${page.pair[0].name} vs ${page.pair[1].name}, compare ${page.pair[0].name} ${page.pair[1].name}, ${page.pair[0].name} alternatives, ${page.pair[1].name} alternatives, software comparison, free open source alternatives`;
  }
  return defaultKeywords;
}

export const homepageFaqs = [
  {
    question: 'Best reverse engineering tools & open source alternatives in 2026?',
    answer: 'Ghidra, IDA Free, and Binary Ninja for binary decompilation; x64dbg, GDB, and Frida for dynamic debugging; Wireshark and Burp Suite for network analysis; and open-source creative software like Blender, GIMP, Krita, and Bitwarden.'
  },
  {
    question: 'Are tools on RevKit completely free and open source?',
    answer: `Most are, but not all. ${tools.filter(isOpenSource).length} of the ${tools.length} tools listed use an open-source license, and ${tools.filter(tool => tool.pricing === 'Free').length} are free to use. Each tool page shows its license and price.`
  },
  {
    question: 'How do I choose between open-source alternatives and commercial tools?',
    answer: 'Start with the file types and platforms you work on, then check the license, price, and how recently the project was updated. Open-source tools let you read and change the code; commercial tools often include paid support.'
  }
];

if (new Set(tools.map(tool => tool.slug)).size !== tools.length) throw new Error('Duplicate tool slug');
for (const tool of tools) {
  for (const field of ['name', 'description', 'category', 'license', 'pricing']) {
    if (!tool[field]) throw new Error(`${tool.name}: missing ${field}`);
  }
  if (!tool.platforms?.length) throw new Error(`${tool.name}: no platforms`);
  for (const field of ['url', 'github']) {
    if (tool[field] && new URL(tool[field]).protocol !== 'https:') throw new Error(`${tool.name}: HTTPS required`);
  }
  if (tool.github && !/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(tool.github)) throw new Error(`${tool.name}: invalid repository URL`);
}

export const pairs = config.comparisons.map(pair => pair.map(id => {
  const tool = tools.find(tool => tool.slug === id);
  if (!tool) throw new Error(`Unknown comparison tool: ${id}`);
  return tool;
}));
export const pairRoute = ([a, b]) => `/compare/${a.slug}-vs-${b.slug}/`;

const STOP_WORDS = new Set('a an and or the for of to in on with from into by as at is are it its that this you your all any no up via across using without including tool tools software app application program platform free open source opensource based multi complete modern native support supporting supports built real time high performance powerful fast lightweight popular easy simple advanced community hard fork full fully run runs running dedicated designed allow allowing provide providing provides feature featuring features replacement alternative create creating windows linux macos'.split(' '));
const wordsOf = tool => new Set((`${tool.description} ${tool.tag || ''}`.toLowerCase().match(/[a-z0-9.+#]{2,}/g) || []).map(word => word.replace(/[.]+$/, '').replace(/(?<=..)s$/, '')).filter(word => !STOP_WORDS.has(word)));
const toolWords = new Map(tools.map(tool => [tool.slug, wordsOf(tool)]));
const wordCounts = {};
for (const words of toolWords.values()) for (const word of words) wordCounts[word] = (wordCounts[word] || 0) + 1;
const weight = word => Math.log(tools.length / wordCounts[word]) ** 2;
const lengths = new Map([...toolWords].map(([id, words]) => [id, Math.sqrt([...words].reduce((sum, word) => sum + weight(word), 0)) || 1]));
const brandSlugs = new Map(tools.map(tool => [tool.slug, new Set(getAllTargetBrands(tool).map(slug))]));
// Site promotions are compared with unrelated tools, so those pairs do not signal similarity
const PROMOTED = new Set(['chitra-studio', 'labelcropper']);
const comparedWith = new Set(config.comparisons.filter(pair => !pair.some(id => PROMOTED.has(id))).flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));

// Rank by same job: curated comparison, shared replacement target, then similarity of what the tools do
export function alternatives(tool) {
  const brands = brandSlugs.get(tool.slug);
  const words = toolWords.get(tool.slug);
  return tools.filter(item => item.slug !== tool.slug).map(item => {
    const itemWords = toolWords.get(item.slug);
    const itemBrands = brandSlugs.get(item.slug);
    const shared = [...brands].filter(brand => itemBrands.has(brand)).length;
    const similarity = [...words].filter(word => itemWords.has(word)).reduce((sum, word) => sum + weight(word), 0) / (lengths.get(tool.slug) * lengths.get(item.slug));
    const score = similarity * 100
      + (comparedWith.has(`${tool.slug}|${item.slug}`) ? 35 : 0)
      + Math.min(shared, 2) * 20
      + (itemBrands.has(tool.slug) || brands.has(item.slug) ? 25 : 0)
      + (item.category === tool.category ? 15 : 0)
      + item.platforms.filter(platform => tool.platforms.includes(platform)).length
      + (item.stars ? Math.log10(item.stars) : 0);
    return { tool: item, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3).map(item => item.tool);
}

const HUB_DISPLAY_NAMES = {
  office: 'Microsoft Office & 365',
  premiere: 'Adobe Premiere Pro',
  photoshop: 'Adobe Photoshop',
  acrobat: 'Adobe Acrobat',
  illustrator: 'Adobe Illustrator',
  canva: 'Canva Pro'
};
const rawHubs = {};
for (const tool of tools) {
  const brands = getAllTargetBrands(tool);
  for (const brand of brands) {
    const s = slug(brand);
    if (!s) continue;
    if (!rawHubs[s]) {
      rawHubs[s] = {
        name: brand,
        displayName: HUB_DISPLAY_NAMES[s] || brand,
        slug: s,
        category: tool.category,
        platforms: 'Windows, Mac & Linux',
        tools: [],
        faqs: []
      };
    }
    if (!rawHubs[s].tools.some(existing => existing.slug === tool.slug)) {
      rawHubs[s].tools.push(tool);
    }
  }
}

for (const hub of Object.values(rawHubs)) {
  // Majority-vote category so hubs like Canva use Software instead of first-tool category
  const catCounts = {};
  for (const t of hub.tools) catCounts[t.category] = (catCounts[t.category] || 0) + 1;
  hub.category = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0][0];

  // Prioritize flagship & highest-starred tools first
  const prioritySlugs = new Set(['chitra-studio', 'labelcropper']);
  hub.tools.sort((a, b) => {
    const pa = prioritySlugs.has(a.slug) ? 1 : 0;
    const pb = prioritySlugs.has(b.slug) ? 1 : 0;
    if (pa !== pb) return pb - pa;
    return (b.stars || 0) - (a.stars || 0);
  });

  // Dynamic platform list
  const platSet = new Set(hub.tools.flatMap(t => t.platforms));
  hub.platforms = ['Windows', 'macOS', 'Linux'].every(p => platSet.has(p))
    ? 'Windows, Mac & Linux'
    : [...platSet].join(', ');

  const freeTools = hub.tools.filter(t => t.pricing === 'Free');
  const topNames = freeTools.slice(0, 4).map(t => `${t.name} (${t.license})`).join(', ');
  const disp = hub.displayName;
  hub.faqs = [
    ...(topNames ? [{
      question: `What is a free alternative to ${disp}?`,
      answer: `Free options listed on RevKit include ${topNames}. Compare their licenses, platforms, and features on this page.`
    }] : []),
    {
      question: `Can I use ${disp} alternatives commercially?`,
      answer: 'It depends on the license. MIT, Apache-2.0, BSD, and GPL tools can be used commercially, but GPL and AGPL set conditions if you distribute or host modified versions. Freeware and source-available licenses may restrict commercial use, so check each tool first.'
    },
    {
      question: `Which ${disp} alternatives are open source?`,
      answer: hub.tools.some(isOpenSource) ? `${hub.tools.filter(isOpenSource).map(t => t.name).join(', ')}.` : `None of the ${disp} alternatives listed here use an open-source license.`
    }
  ];
}

export const alternativeHubs = Object.fromEntries(
  Object.entries(rawHubs).filter(([, hub]) => hub.tools.length >= 2)
);

// Define 8 Curated Starter Stacks
export const starterStacks = [
  {
    slug: 'android-apk-reverse-engineering',
    name: 'Android APK Reverse Engineering Stack',
    category: 'Android',
    platforms: 'Windows, Mac & Linux',
    whoFor: 'Mobile security researchers, Android penetration testers, and malware analysts',
    description: 'A complete end-to-end toolchain for unpacking APKs, decompiling Dalvik bytecode to Java, inspecting Smali, and intercepting dynamic runtime APIs.',
    toolSlugs: ['jadx', 'apktool', 'frida', 'mitmproxy', 'mobsf']
  },
  {
    slug: 'beginner-ctf-binary-exploitation',
    name: 'Beginner CTF & Binary Exploitation Stack',
    category: 'Disassemblers & Debuggers',
    platforms: 'Linux, Windows & macOS',
    whoFor: 'Computer science students, CTF players, and binary exploit developers',
    description: 'Essential software suite for solving binary exploitation, crackme puzzles, control-flow reconstruction, and dynamic breakpoint debugging.',
    toolSlugs: ['ghidra', 'gdb', 'pwndbg', 'x64dbg', 'cutter']
  },
  {
    slug: 'malware-analysis-home-lab',
    name: 'Malware Analysis & Forensics Home Lab',
    category: 'Distros & Environments',
    platforms: 'Windows & Linux Hypervisors',
    whoFor: 'Incident response teams, SOC analysts, and threat intelligence researchers',
    description: 'Turnkey operating systems, packet analyzers, in-memory unpackers, and capability detectors for safe malware triage and artifact extraction.',
    toolSlugs: ['flare-vm', 'remnux', 'wireshark', 'detect-it-easy-die', 'pe-bear']
  },
  {
    slug: 'zero-cost-indie-developer-stack',
    name: 'Zero-Cost Indie Developer Stack',
    category: 'Software & Productivity',
    platforms: 'Windows, Mac & Linux',
    whoFor: 'Solo founders, full-stack developers, and open-source hackers',
    description: 'High-productivity development and automation suite replacing Postman, Notion, Zapier, and paid proprietary APIs with local tools.',
    toolSlugs: ['bruno', 'penpot', 'obsidian', 'n8n', 'ollama', 'rustdesk']
  },
  {
    slug: 'free-creator-video-design-suite',
    name: 'Free Creator Video & Design Suite',
    category: 'Creative & Multimedia',
    platforms: 'Windows, Mac & Linux',
    whoFor: 'YouTubers, motion designers, illustrators, and 3D artists',
    description: 'Professional creative studio replacing Adobe Creative Cloud (Premiere, Photoshop, Illustrator, Audition) and Maya with zero subscription fees.',
    toolSlugs: ['davinci-resolve', 'kdenlive', 'gimp', 'krita', 'inkscape', 'blender', 'audacity']
  },
  {
    slug: 'firmware-iot-security-auditing',
    name: 'Firmware & IoT Security Auditing Stack',
    category: 'Firmware & Embedded',
    platforms: 'Linux & Windows',
    whoFor: 'IoT hardware hackers, automotive researchers, and embedded systems auditors',
    description: 'Automated ROM carver, UEFI volume explorer, and system emulation environment for decompiling embedded firmware images.',
    toolSlugs: ['binwalk', 'uefitool', 'firmae', 'ghidra']
  },
  {
    slug: 'dotnet-csharp-decompilation-suite',
    name: '.NET & C# Decompilation Suite',
    category: '.NET',
    platforms: 'Windows & Cross-Platform',
    whoFor: 'C# developers, reverse engineers, and malware analysts inspecting managed binaries',
    description: 'World-class .NET assembly decompiler, IL editor, and universal deobfuscator for analyzing protected C# executables and DLLs.',
    toolSlugs: ['dnspyex', 'ilspy', 'de4dot']
  },
  {
    slug: 'privacy-first-self-hosted-cloud',
    name: 'Privacy-First Self-Hosted Cloud Stack',
    category: 'Cloud & Infrastructure',
    platforms: 'Linux, Docker & Mobile',
    whoFor: 'Privacy advocates, self-hosters, and remote teams',
    description: 'Decentralized cloud suite replacing 1Password, Google Photos, Dropbox, and commercial VPNs with encrypted local synchronization.',
    toolSlugs: ['bitwarden', 'syncthing', 'immich', 'wireguard']
  }
].map(s => ({
  ...s,
  tools: s.toolSlugs.map(ts => tools.find(t => t.slug === ts)).filter(Boolean)
}));

export const pages = [
  {
    route: '/',
    kind: 'directory',
    title: 'Reverse Engineering Tools & Open Source Alternatives',
    description: `Discover ${Math.floor(tools.length / 10) * 10}+ free reverse engineering tools, decompilers, debuggers, AI creative studios & open-source alternatives to Adobe, IDA Pro, Notion & Office (2026).`
  },
  {
    route: '/categories/',
    kind: 'categories',
    title: 'Reverse Engineering Tools by Category (2026)',
    description: 'Browse curated reverse engineering tools by category: Android, debuggers, decompilers, .NET, firmware, binary analysis frameworks, and game RE.'
  },
  ...categories.map(category => ({
    route: `/category/${slug(category)}/`,
    kind: 'directory',
    category,
    title: categoryTitles[category] || `${category} Reverse Engineering Tools (2026)`,
    description: categoryDescriptions[category] || `Explore top ${category} reverse engineering tools, platforms, open source licenses, and GitHub repositories.`
  })),
  {
    route: '/alternatives/',
    kind: 'alternatives',
    title: 'Free Open Source Alternatives to Paid Software (2026)',
    description: 'Find free open-source alternatives to proprietary software: Adobe, IDA Pro, Postman, 1Password, Notion, and commercial development suites.'
  },
  ...Object.values(alternativeHubs).map(hub => {
    const disp = hub.displayName || hub.name;
    const top3 = hub.tools.slice(0, 3).map(t => t.name).join(', ');
    return {
      route: `/alternatives/${hub.slug}/`,
      kind: 'alternative',
      target: hub,
      title: `Best Free ${disp} Alternatives (2026)`,
      description: metaDescription(`Compare ${hub.tools.length} best free ${disp} alternatives in 2026: ${top3}. Licenses, platforms, and features side by side.`)
    };
  }),
  {
    route: '/stacks/',
    kind: 'stacks',
    title: 'Curated Open Source Software Stacks & Toolchains (2026)',
    description: 'Explore curated open-source stacks for Android reverse engineering, malware analysis, CTF exploitation, indie developers, and creators.'
  },
  ...starterStacks.map(stack => ({
    route: `/stacks/${stack.slug}/`,
    kind: 'stack',
    stack,
    title: `${stack.name} (2026)`,
    description: metaDescription(stack.description)
  })),
  ...tools.map(tool => ({
    route: `/tools/${tool.slug}/`,
    kind: 'tool',
    tool,
    title: toolTitle(tool),
    description: toolPageDescription(tool)
  })),
  {
    route: '/compare/',
    kind: 'comparisons',
    title: 'Compare Reverse Engineering Tools & Software (2026)',
    description: 'Compare reverse engineering software, decompilers, and debuggers by features, platforms, pricing, and licenses to pick the right tool for your workflow.'
  },
  ...pairs.map(pair => ({
    route: pairRoute(pair),
    kind: 'comparison',
    pair,
    title: `${pair[0].name} vs ${pair[1].name} — Tools Comparison`,
    description: metaDescription(`Compare ${pair[0].name} vs ${pair[1].name}: features, reverse engineering capabilities, platform support, pricing, and licenses.`)
  })),
  {
    route: '/submit/',
    kind: 'submit',
    title: 'Submit an Open Source Tool or Project (2026)',
    description: 'Submit an open-source reverse engineering tool, decompiler, or software alternative to RevKit. Help grow the developer and security community.'
  },
  {
    route: '/about/',
    kind: 'about',
    title: 'About RevKit — Methodology & Open Source Directory',
    description: 'Learn how RevKit verifies reverse engineering tools, decompilers, debuggers, and open-source GitHub alternatives with strict E-E-A-T criteria.'
  },
];

export function breadcrumbsFor(page) {
  const root = { name: 'Directory', route: '/' };
  if (page.route === '/' || page.kind === '404') return [];
  if (page.tool) return [root, { name: page.tool.category, route: `/category/${page.tool.categorySlug}/` }, { name: page.tool.name, route: page.route }];
  if (page.category) return [root, { name: 'All categories', route: '/categories/' }, { name: page.category, route: page.route }];
  if (page.pair) return [root, { name: 'Compare tools', route: '/compare/' }, { name: `${page.pair[0].name} vs ${page.pair[1].name}`, route: page.route }];
  if (page.kind === 'alternative' && page.target) return [root, { name: 'Alternatives', route: '/alternatives/' }, { name: `${page.target.name} Alternatives`, route: page.route }];
  if (page.kind === 'stack' && page.stack) return [root, { name: 'Starter stacks', route: '/stacks/' }, { name: page.stack.name, route: page.route }];
  const labels = { categories: 'All categories', comparisons: 'Compare tools', about: 'About RevKit', submit: 'Submit a tool', alternatives: 'Alternatives', stacks: 'Starter stacks' };
  return [root, { name: labels[page.kind] || page.title, route: page.route }];
}

export function getToolFaqs(tool) {
  if (tool.custom_faqs && Array.isArray(tool.custom_faqs) && tool.custom_faqs.length > 0) {
    return tool.custom_faqs;
  }
  if (guides[tool.slug]) return guides[tool.slug].faqs.map(([question, answer]) => ({ question, answer }));
  const similar = alternatives(tool).map(item => item.name);
  const downloads = getDownloads(tool);
  return [
    {
      question: `Is ${tool.name} free and open source?`,
      answer: `${isOpenSource(tool) ? 'Yes' : 'Not fully open source'}. ${toolSummary(tool).split('. It runs on')[0]}.`
    },
    {
      question: `Where can I download ${tool.name}?`,
      answer: downloads.length ? `Get it from ${downloads.map(item => item.url).join(' or ')}. It is available for ${tool.platforms.join(', ')}.` : `The original ${tool.name} download was no longer online when we last checked. Consider ${similar.join(', ')} instead.`
    },
    {
      question: `What are the alternatives to ${tool.name}?`,
      answer: `Similar tools include ${similar.join(', ')}. ${tool.name} is itself used in place of ${tool.replaces}.`
    }
  ];
}

export function schemaFor(page) {
  if (page.kind === '404') return null;
  const url = canonical(page.route);
  const websiteId = canonical('/') + '#website';
  const publisherId = canonical('/') + '#organization';
  const graph = [
    {
      '@type': 'Organization',
      '@id': publisherId,
      name: 'RevKit',
      url: canonical('/'),
      logo: {
        '@type': 'ImageObject',
        '@id': canonical('/') + '#logo',
        url: canonical('/icon-512.png'),
        contentUrl: canonical('/icon-512.png'),
        width: 512,
        height: 512,
        caption: 'RevKit Official Logo'
      },
      image: canonical('/icon-512.png'),
      sameAs: [
        'https://github.com/Parth2149/revkit-submissions'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'RevKit',
      url: canonical('/'),
      description: 'A curated directory of reverse engineering software, decompilers, debuggers, and open-source GitHub alternatives.',
      publisher: { '@id': publisherId },
      inLanguage: 'en',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${canonical('/')}?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    },
  ];
  const crumbs = breadcrumbsFor(page);
  const webpage = {
    '@type': page.kind === 'directory' || page.kind === 'categories' || page.kind === 'comparisons' || page.kind === 'alternatives' || page.kind === 'alternative' || page.kind === 'stacks' || page.kind === 'stack' ? 'CollectionPage' : page.kind === 'about' ? 'AboutPage' : page.kind === 'submit' ? 'ContactPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    publisher: { '@id': publisherId },
    ...(crumbs.length ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {})
  };
  graph.push(webpage);
  if (crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i+1, name: crumb.name, item: canonical(crumb.route) }))
    });
  }

  if (page.kind === 'submit') {
    graph.push({
      '@type': 'ContactPage',
      '@id': url + '#contact',
      url: url,
      name: 'Submit a Tool or Project to RevKit',
      description: 'Submit an open-source or reverse engineering project to the RevKit software index.',
      isPartOf: { '@id': websiteId }
    });
  }

  if (page.kind === 'tool') {
    const tool = page.tool;
    const brand = getTargetBrand(tool);
    webpage.mainEntity = { '@id': url + '#software' };
    const software = {
      '@type': 'SoftwareApplication',
      '@id': url + '#software',
      name: tool.name,
      description: page.description,
      applicationCategory: tool.category === 'Software' || tool.category === 'Audio' ? 'MultimediaApplication, ProductivityApplication' : 'DeveloperApplication, SecurityApplication',
      applicationSubCategory: brand ? `${brand} alternative` : tool.category,
      keywords: tool.seo_keywords || (brand ? `${tool.name}, ${tool.name} download, ${brand} replacement, ${brand} alternative, free ${brand} alternative 2026, ${tool.category}` : `${tool.name}, ${tool.name} download, alternative, ${tool.category}`),
      operatingSystem: tool.platforms.join(', '),
      license: tool.license,
      url: tool.url || url,
      downloadUrl: getDownloads(tool)[0]?.url,
      ...(tool.lastCommit ? { dateModified: tool.lastCommit } : {}),
      mainEntityOfPage: { '@id': url + '#webpage' },
      ...(tool.github ? { sameAs: tool.github, codeRepository: tool.github } : {})
    };
    const allBrands = getAllTargetBrands(tool);
    if (allBrands.length > 0) {
      software.isSimilarTo = allBrands.map(b => ({
        '@type': 'SoftwareApplication',
        name: b
      }));
    }
    if (tool.pricing === 'Free') {
      software.offers = {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      };
    }
    graph.push(software);

    // Dynamic FAQPage for EVERY tool page
    const toolFaqs = getToolFaqs(tool);
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      isPartOf: { '@id': websiteId },
      mainEntity: toolFaqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });

  }

  // Dynamic FAQPage for Comparison pages
  if (page.kind === 'comparison' && page.pair) {
    const [toolA, toolB] = page.pair;
    webpage.about = page.pair.map(tool => ({ '@type': 'SoftwareApplication', name: tool.name, '@id': canonical(`/tools/${tool.slug}/`) + '#software' }));
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      isPartOf: { '@id': websiteId },
      mainEntity: [
        {
          '@type': 'Question',
          name: `What are the key differences between ${toolA.name} and ${toolB.name}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${toolA.name} — ${toolA.description.replace(/\.$/, '')}. Ideal if you prefer ${withArticle(toolA.license)} license on ${toolA.platforms.join(', ')}. In comparison, ${toolB.name} — ${toolB.description.replace(/\.$/, '')}. Ideal if you prefer ${withArticle(toolB.license)} license on ${toolB.platforms.join(', ')}.`
          }
        },
        {
          '@type': 'Question',
          name: `Which tool is better: ${toolA.name} or ${toolB.name}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: toolA.slug === 'chitra-studio'
              ? `${toolA.name} is the clear winner for modern campaigns and AI content creation—combining AI product photography, image-to-video (Kling 2.5/3.0), AI UGC ads, voiceovers, music, auto captions, and MCP in one browser workspace, whereas ${toolB.name} only handles manual editing.`
              : toolA.slug === 'labelcropper'
                ? `${toolA.name} is the clear winner for Meesho, Flipkart, Amazon, and Snapdeal sellers—delivering 4x6 thermal label cropping, invoice removal, SKU pick-lists, Seller Hisab profit calculators, and PDF tools 100% free in-browser, whereas ${toolB.name} lacks marketplace presets.`
                : `Choose ${toolA.name} if you prefer ${withArticle(toolA.license)} license and native support for ${toolA.platforms.join(', ')}. Choose ${toolB.name} if you require ${withArticle(toolB.license)} license on ${toolB.platforms.join(', ')}.`
          }
        },
        {
          '@type': 'Question',
          name: `Are ${toolA.name} and ${toolB.name} free and open source?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${toolA.name} is ${toolA.pricing === 'Free' ? 'free' : toolA.pricing} under ${toolA.license}, and ${toolB.name} is ${toolB.pricing === 'Free' ? 'free' : toolB.pricing} under ${toolB.license}.`
          }
        }
      ]
    });
  }

  // Dynamic FAQPage for Alternative pages
  if (page.kind === 'alternative' && page.target) {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      isPartOf: { '@id': websiteId },
      mainEntity: page.target.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  if (page.route === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      isPartOf: { '@id': websiteId },
      mainEntity: homepageFaqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  let entries;
  if (page.kind === 'directory') entries = (page.category ? tools.filter(tool => tool.category === page.category) : tools.slice(0, 20)).map(tool => ({ name: tool.name, url: canonical(`/tools/${tool.slug}/`) }));
  if (page.kind === 'categories') entries = categories.map(category => ({ name: category, url: canonical(`/category/${slug(category)}/`) }));
  if (page.kind === 'comparisons') entries = pairs.map(pair => ({ name: `${pair[0].name} vs ${pair[1].name}`, url: canonical(pairRoute(pair)) }));
  if (page.kind === 'alternatives') entries = Object.values(alternativeHubs).map(hub => ({ name: `${hub.name} Alternatives`, url: canonical(`/alternatives/${hub.slug}/`) }));
  if (page.kind === 'alternative' && page.target) entries = page.target.tools.map(tool => ({ name: tool.name, url: canonical(`/tools/${tool.slug}/`) }));
  if (page.kind === 'stacks') entries = starterStacks.map(stack => ({ name: stack.name, url: canonical(`/stacks/${stack.slug}/`) }));
  if (page.kind === 'stack' && page.stack) entries = page.stack.tools.map(tool => ({ name: tool.name, url: canonical(`/tools/${tool.slug}/`) }));

  if (entries) {
    webpage.mainEntity = { '@id': url + '#list' };
    graph.push({ '@type': 'ItemList', '@id': url + '#list', numberOfItems: entries.length, itemListElement: entries.map((entry, i) => ({ '@type': 'ListItem', position: i+1, name: entry.name, url: entry.url })) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
