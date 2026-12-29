// Hand-checked download guides. Every fact comes from the page named in `source`.
export const GUIDES_CHECKED = '27 December 2026';

export const guides = {
  'ida-free': {
    title: 'IDA Free Download: Limits & IDA Free vs IDA Pro',
    h1: 'IDA Free: Download, Limits, and IDA Free vs IDA Pro',
    description: 'Download IDA Free from Hex-Rays. See what it includes, the system requirements, the non-commercial limit, and how it differs from IDA Pro.',
    source: 'https://hex-rays.com/ida-free',
    downloads: [['Download IDA Free from Hex-Rays', 'https://hex-rays.com/ida-free']],
    steps: [
      ['Check your system: Windows 10 (1607) or later, macOS 12 or later, or Linux with glibc 2.28 or later (Ubuntu 18.10, Debian 10, Fedora 28).'],
      ['Open the Hex-Rays page and choose Download IDA Free.'],
      ['Open a 32-bit or 64-bit x86 program. Other processors need IDA Home or IDA Pro.']
    ],
    notes: [
      'Disassembles x86-32 and x86-64 only. IDA Pro lists more than 70 disassemblers.',
      'The decompiler runs in the cloud and covers x86-32 and x86-64.',
      'Includes a local x86/x64 debugger, and you can save your work.',
      'No IDAPython or C++ SDK.',
      'Non-commercial use only.'
    ],
    faqs: [
      ['Is IDA Free really free?', 'Yes. Hex-Rays offers IDA Free at no cost, but only for non-commercial use. Paid work or freelancing needs an IDA Pro plan.'],
      ['What is the difference between IDA Free and IDA Pro?', 'IDA Free handles x86 and x64 files, uses a cloud decompiler, and has no Python or C++ SDK. IDA Pro adds more than 70 disassemblers, a choice of decompilers, remote debugging, scripting, and commercial use.'],
      ['Can I use IDA Free online?', 'No. IDA Free is a desktop program for Windows, macOS, and Linux. Only its decompiler uses a cloud service.']
    ]
  },
  'hopper-disassembler': {
    title: 'Hopper Disassembler: Free Demo, License, Alternatives',
    h1: 'Hopper Disassembler: Free Demo, License, and Free Alternatives',
    description: 'Is Hopper Disassembler free? See the demo limits, license types, Mac and Linux downloads, and free alternatives such as Ghidra and Cutter.',
    source: 'https://www.hopperapp.com/download.html',
    downloads: [['Download the Hopper demo', 'https://www.hopperapp.com/download.html']],
    steps: [
      ['Check your system: macOS 12.4 or later on Intel or Apple Silicon, or 64-bit Intel Linux (Ubuntu 24.04, Fedora 41, or Arch).'],
      ['Download the Mac app, or the DEB, RPM, or tar.xz package for Linux.'],
      ['Try the demo first. A license unlocks everything in the same app.']
    ],
    notes: [
      'The demo cannot save or export, has no debugger, and stops after 30 minutes.',
      'Reads Mach-O, PE, and ELF files for Intel, ARM, and PowerPC.',
      'A Personal license belongs to one person. A Computer license belongs to one machine.',
      'Licenses do not expire and include one year of updates.',
      'There is no Windows version.'
    ],
    faqs: [
      ['Is Hopper Disassembler free?', 'No. Hopper is paid software with a free demo. The demo cannot save or export, the debugger is off, and each session is limited to 30 minutes.'],
      ['What is the best free alternative to Hopper Disassembler?', 'Ghidra is the closest free option: it is open source, includes a decompiler, and runs on Windows, macOS, and Linux. Cutter, the graphical interface for Rizin, is another free choice.'],
      ['How does the Hopper license work?', 'You choose a Personal license tied to you or a Computer license tied to one machine. Both have the same features, allow commercial use, never expire, and include one year of updates.']
    ]
  },
  scylla: {
    title: 'Scylla Download: x64/x86 Import Table Rebuilder',
    h1: 'Scylla: Download the x64/x86 Import Table Rebuilder',
    description: 'Download Scylla 0.9.8 for Windows from GitHub. Dump a process, find the IAT, and rebuild imports for x86 and x64 executables, step by step.',
    source: 'https://github.com/NtQuery/Scylla',
    downloads: [['Download Scylla 0.9.8', 'https://github.com/NtQuery/Scylla/releases/tag/v0.9.8']],
    steps: [
      ['Download the RAR archive from the release page and extract it.'],
      ['Attach to the paused process, then find the import table with IAT Autosearch.', 'Ctrl + I'],
      ['Load the imports.', 'Ctrl + G'],
      ['Dump the process to a file.', 'Ctrl + D'],
      ['Choose Fix Dump and select the dumped file.', 'Ctrl + F']
    ],
    notes: [
      'Supports both x86 and x64 programs.',
      'Designed for Windows 7 x64, so newer Windows versions are not covered by its documentation.',
      'Version 0.9.8 is the latest release and dates from 2015.',
      'Use it on software you are allowed to analyze, ideally in a virtual machine.'
    ],
    faqs: [
      ['What is Scylla used for in reverse engineering?', 'Scylla rebuilds the import address table of a program dumped from memory, so the dumped file can be loaded and studied again.'],
      ['Does Scylla support 64-bit programs?', 'Yes. Scylla supports both x64 and x86 executables.']
    ]
  },
  blackdex: {
    title: 'BlackDex APK Download: Android DEX Unpacker',
    h1: 'BlackDex: Download the Android DEX Unpacker',
    description: 'Download the BlackDex 3.2 APK from GitHub, choose between the 32-bit and 64-bit builds, and dump DEX files on Android 5 to 12 without root.',
    source: 'https://github.com/CodingGay/BlackDex',
    downloads: [['Download BlackDex 3.2 (32-bit and 64-bit)', 'https://github.com/CodingGay/BlackDex/releases/tag/v3.2']],
    steps: [
      ['Download app-BlackDex64.apk for 64-bit apps or app-BlackDex32.apk for 32-bit apps.'],
      ['Install it on an Android 5.0 to 12 phone or emulator.'],
      ['Pick an installed app, or an APK file, to unpack.'],
      ['If an app is missing from the list, install the other BlackDex build.']
    ],
    notes: [
      'Does not need root, Xposed, Frida, or Magisk.',
      'Files named cookie_*.dex are the ones repaired by deep unpacking.',
      'Deep unpacking is experimental, takes longer, and may crash the target app.',
      'It does not try to bypass apps that detect their environment.'
    ],
    faqs: [
      ['Does BlackDex need root?', 'No. The project says BlackDex runs on ordinary Android phones and emulators without root, Xposed, Frida, or Magisk.'],
      ['Should I use BlackDex32 or BlackDex64?', 'Match the app you want to unpack. If a 64-bit build does not list the app, it is not supported there, so try the 32-bit build.'],
      ['Which Android versions does BlackDex support?', 'The project lists Android 5.0 to 12.']
    ]
  },
  firmwalker: {
    title: 'Firmwalker Download (GitHub) and How to Use It',
    h1: 'Firmwalker: Download and How to Use It',
    description: 'The original Firmwalker repository is offline. Get a working GitHub fork and search extracted firmware for passwords, keys, and config files.',
    source: 'https://github.com/scriptingxss/firmwalker',
    downloads: [['Get the Firmwalker fork on GitHub', 'https://github.com/scriptingxss/firmwalker']],
    steps: [
      ['Download the script.', 'git clone https://github.com/scriptingxss/firmwalker'],
      ['Extract the firmware first, for example with Binwalk, and find its root file system.'],
      ['Run Firmwalker on that folder.', './firmwalker.sh <path to root file system> ../firmwalker.txt'],
      ['Read the results in firmwalker.txt.']
    ],
    notes: [
      'The original craigz28/firmwalker repository returned "not found" when we checked, so this links to a fork.',
      'The fork was last updated in July 2019.',
      'Looks for password files, SSL keys, config files, scripts, URLs, and IP addresses.',
      'Do not put the script inside the folder you are searching, or it will scan itself.',
      'The optional code analysis needs eslint.'
    ],
    faqs: [
      ['Where is the Firmwalker GitHub repository?', 'The original craigz28/firmwalker repository was not available when checked on 27 December 2026. The scriptingxss/firmwalker fork is still online under GPL-3.0.'],
      ['What does Firmwalker find?', 'It searches an extracted firmware file system for password files, SSL keys and certificates, configuration files, scripts, keywords such as "admin", web servers, URLs, email addresses, and IP addresses.']
    ]
  },
  'flare-vm': {
    title: 'FLARE VM: Install Steps and Requirements',
    h1: 'FLARE VM: Install Steps and Requirements',
    description: 'Install FLARE VM on Windows 10 or later. See the disk, memory, and Defender requirements, plus the official PowerShell install commands.',
    source: 'https://github.com/mandiant/flare-vm',
    downloads: [['Get the FLARE VM installer', 'https://github.com/mandiant/flare-vm#installation-instruction']],
    steps: [
      ['Create a Windows 10 or later virtual machine with at least 60 GB of disk space and 2 GB of memory. Never install FLARE VM on your main computer.'],
      ['Inside the virtual machine only, turn off Windows Updates, Tamper Protection, and antivirus, then take a snapshot.'],
      ['Open PowerShell as administrator and download install.ps1 to the Desktop.', '(New-Object net.webclient).DownloadFile(\'https://raw.githubusercontent.com/mandiant/flare-vm/main/install.ps1\',"$([Environment]::GetFolderPath("Desktop"))\\install.ps1")'],
      ['Go to the Desktop and unblock the script.', 'Unblock-File .\\install.ps1'],
      ['Allow scripts to run.', 'Set-ExecutionPolicy Unrestricted -Force'],
      ['Start the installer.', '.\\install.ps1'],
      ['When it finishes, switch the machine to host-only networking and take another snapshot.']
    ],
    notes: [
      'It is a set of install scripts, not a ready-made virtual machine image.',
      'Needs PowerShell 5 or later and an internet connection.',
      'The Windows username must not contain spaces or special characters.',
      'Each tool it installs has its own license.'
    ],
    faqs: [
      ['Can I install FLARE VM on my normal PC?', 'No. The project says it should only be installed on a virtual machine, because setup turns off security protections.'],
      ['How much disk space does FLARE VM need?', 'At least 60 GB of disk space and 2 GB of memory, on Windows 10 or later.'],
      ['Is there a FLARE VM ISO or OVA download?', 'The project provides a PowerShell installer that you run inside your own Windows virtual machine.']
    ]
  },
  firmae: {
    title: 'FirmAE: Install and Run Firmware Emulation',
    h1: 'FirmAE: Install It and Emulate Router Firmware',
    description: 'Install FirmAE on Ubuntu 20.04 and emulate router or IP camera firmware. Includes the official commands for check, analyze, run, and debug modes.',
    source: 'https://github.com/pr0v3rbs/FirmAE',
    downloads: [['Get FirmAE on GitHub', 'https://github.com/pr0v3rbs/FirmAE']],
    steps: [
      ['Clone the project with its submodules.', 'git clone --recursive https://github.com/pr0v3rbs/FirmAE'],
      ['Download the dependencies, then install.', './download.sh && ./install.sh'],
      ['Start the environment.', './init.sh'],
      ['Check that a firmware image can be emulated.', 'sudo ./run.sh -c <brand> <firmware>'],
      ['Run it to test the web interface.', 'sudo ./run.sh -r <brand> <firmware>']
    ],
    notes: [
      'Tested by its authors on Ubuntu 20.04.',
      'Use -a to analyze for vulnerabilities and -d for user-level debugging.',
      'The authors report a 79.36% emulation success rate, against 16.28% for Firmadyne, on 1,124 images.',
      'Docker is supported for running many images in parallel.'
    ],
    faqs: [
      ['What is the difference between FirmAE and Firmadyne?', 'FirmAE builds on the same idea but adds five techniques to get past common boot problems. Its authors report raising emulation success from 16.28% to 79.36%.'],
      ['Which operating system does FirmAE need?', 'Linux. The authors tested it on Ubuntu 20.04, and it can also run through Docker.']
    ]
  },
  'frida-dexdump': {
    title: 'Frida-DEXDump: Install and Dump DEX from Memory',
    h1: 'Frida-DEXDump: Install It and Dump DEX Files from Memory',
    description: 'Install frida-dexdump with pip and dump DEX files from a running Android app. Includes the official commands and deep search mode.',
    source: 'https://github.com/hluwa/frida-dexdump',
    downloads: [['Get Frida-DEXDump on GitHub', 'https://github.com/hluwa/frida-dexdump']],
    steps: [
      ['Set up Frida on your computer and Android device.'],
      ['Install the tool.', 'pip3 install frida-dexdump'],
      ['Dump the app that is open on the device.', 'frida-dexdump -FU'],
      ['Or start a specific app and dump it.', 'frida-dexdump -U -f com.app.pkgname'],
      ['If results are incomplete, use deep search.', 'frida-dexdump -FU -d']
    ],
    notes: [
      'Files are saved in a folder named after the app unless you set -o.',
      'Deep search also finds DEX files with a broken header, but takes longer.',
      'Works on Android versions that Frida supports.'
    ],
    faqs: [
      ['How do I install frida-dexdump?', 'Run pip3 install frida-dexdump, with Frida already working on your device.'],
      ['What is the difference between frida-dexdump and BlackDex?', 'frida-dexdump runs from a computer and needs Frida. BlackDex is an Android app that runs on the phone itself and does not need Frida or root.']
    ]
  },
  sasquatch: {
    title: 'Sasquatch SquashFS: Download and Install',
    h1: 'Sasquatch: Download and Install the SquashFS Extractor',
    description: 'Download Sasquatch as a .deb package or build it from source, then extract the non-standard SquashFS images found in router firmware.',
    source: 'https://github.com/devttys0/sasquatch',
    downloads: [
      ['Download .deb packages (ONEKEY fork)', 'https://github.com/onekey-sec/sasquatch/releases/latest'],
      ['Original source code', 'https://github.com/devttys0/sasquatch']
    ],
    steps: [
      ['On Debian or Ubuntu, download the package for your processor: amd64, arm64, or armhf.'],
      ['Install it.', 'sudo apt install ./sasquatch_1.0_amd64.deb'],
      ['To build the original instead, install the libraries first.', 'sudo apt-get install build-essential liblzma-dev liblzo2-dev zlib1g-dev'],
      ['Then run the build script inside the source folder.', './build.sh']
    ],
    notes: [
      'A set of patches for the standard unsquashfs tool.',
      'Handles vendor changes to SquashFS headers and LZMA settings.',
      'The original project describes itself as "very beta".',
      'The .deb packages come from a separate fork maintained by ONEKEY.'
    ],
    faqs: [
      ['What is Sasquatch used for?', 'It extracts SquashFS file systems that vendors have modified, which the standard unsquashfs tool often cannot open. These are common in router firmware.']
    ]
  },
  rizin: {
    title: 'Rizin Download for Windows, macOS, and Linux',
    h1: 'Rizin: Download for Windows, macOS, and Linux',
    description: 'Download Rizin for Windows, macOS, Linux, or Android from its official releases. See which file to choose and how Rizin relates to radare2 and Cutter.',
    source: 'https://github.com/rizinorg/rizin',
    downloads: [['Download the latest Rizin release', 'https://github.com/rizinorg/rizin/releases/latest']],
    steps: [
      ['Windows: download the rizin_installer x86_64 .exe file.'],
      ['macOS: download the rizin-macos .pkg file.'],
      ['Linux: download the static x86_64 .tar.xz file, or build from source.'],
      ['Open a program to analyze.', 'rizin <file>']
    ],
    notes: [
      'A fork of radare2 that focuses on usability and cleaner code.',
      'Works from the command line. Cutter is its graphical interface.',
      'Supports many processors, including x86, ARM, RISC-V, MIPS, and PowerPC.',
      'Also reads Dalvik, Java, Lua, Python, and WebAssembly bytecode.'
    ],
    faqs: [
      ['Is Rizin a decompiler?', 'Rizin is mainly a disassembler, debugger, and analysis framework used from the command line. For a graphical interface, use Cutter, which is built on Rizin.'],
      ['What is the difference between Rizin and radare2?', 'Rizin began as a fork of radare2. The project says it focuses on usability, features, and cleanliness.']
    ]
  },
  cfr: {
    title: 'CFR Java Decompiler: Download and How to Use It',
    h1: 'CFR: Download the Java Decompiler and Use It',
    description: 'Download the CFR 0.152 JAR and decompile Java class files or whole JARs from the command line, with ready-to-copy commands.',
    source: 'https://github.com/leibnitz27/cfr',
    downloads: [['Download CFR 0.152', 'https://github.com/leibnitz27/cfr/releases/tag/0.152']],
    steps: [
      ['Download cfr-0.152.jar. You need Java installed to run it.'],
      ['Decompile one class file.', 'java -jar cfr-0.152.jar MyClass.class'],
      ['Decompile a whole JAR into a folder.', 'java -jar cfr-0.152.jar app.jar --outputdir output'],
      ['List all options.', 'java -jar cfr-0.152.jar --help']
    ],
    notes: [
      'Handles modern Java features, including much of Java 9, 12, and 14.',
      'Written in Java 6, so it runs on very old and new Java versions.',
      'Command line only.',
      'Also available from Maven Central.'
    ],
    faqs: [
      ['How do I use CFR to decompile a JAR?', 'Run java -jar cfr-0.152.jar app.jar --outputdir output. CFR writes the decompiled Java files to the output folder.'],
      ['Is CFR free?', 'Yes. CFR is open source under the MIT license.']
    ]
  },
  emba: {
    title: 'EMBA Firmware Analyzer: Install and Quick Start',
    h1: 'EMBA: Install the Firmware Analyzer and Run a Scan',
    description: 'Install EMBA on Linux, run your first firmware scan, and get a web report of weak spots, outdated software, and hard-coded passwords.',
    source: 'https://github.com/e-m-b-a/emba',
    downloads: [['Get EMBA on GitHub', 'https://github.com/e-m-b-a/emba']],
    steps: [
      ['Download EMBA.', 'git clone https://github.com/e-m-b-a/emba.git && cd emba'],
      ['Install its dependencies.', 'sudo ./installer.sh -d'],
      ['Scan a firmware file with the default profile.', 'sudo ./emba -l ~/log -f ~/firmware -p ./scan-profiles/default-scan.emba'],
      ['Create a software bill of materials instead.', 'sudo ./emba -l ~/log -f ~/firmware -p ./scan-profiles/default-sbom.emba']
    ],
    notes: [
      'Covers extraction, static analysis, emulation, SBOM, and reporting.',
      'Finds outdated components, insecure binaries, and hard-coded passwords.',
      'Produces a web report you can open in a browser.',
      'Check the prerequisites in the project wiki before installing.'
    ],
    faqs: [
      ['What does EMBA do?', 'EMBA extracts a firmware image, checks it with static analysis and emulation, builds a software bill of materials, and creates a web report of possible weak spots.'],
      ['Is EMBA free?', 'Yes. EMBA is open source under GPL-3.0.']
    ]
  }
};

// Short answers for comparisons people already search for
export const verdicts = {
  '/compare/ghidra-vs-hopper-disassembler/': [
    'Choose Ghidra if you want a free, open-source tool with a decompiler that runs on Windows, macOS, and Linux.',
    'Choose Hopper if you work mainly on a Mac, want a native Mac app, and are happy to pay for a license. Its free demo cannot save and stops after 30 minutes.'
  ],
  '/compare/ghidra-vs-ida-free/': [
    'Choose Ghidra if you need processors other than x86, scripting, or commercial use. It is open source and its decompiler runs on your computer.',
    'Choose IDA Free if you want the IDA interface for x86 or x64 files. It is for non-commercial use only and its decompiler runs in the cloud.'
  ],
  '/compare/x64dbg-vs-ollydbg/': [
    'Choose x64dbg for most work today. It is open source, supports plugins, and debugs both 32-bit and 64-bit Windows programs.',
    'Choose OllyDbg only if you need to follow an older tutorial or plugin. It debugs 32-bit programs.'
  ]
};
