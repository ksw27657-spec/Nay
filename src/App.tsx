/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import {
  Shield,
  Globe,
  Download,
  Smartphone,
  QrCode,
  Wifi,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Facebook,
  Copy,
  ExternalLink,
  ChevronRight,
  Info,
  Sliders,
  Check,
  FileText
} from "lucide-react";

// Burmese and English Translations Dictionary
const TRANSLATIONS = {
  my: {
    title: "NLA Family Tunnel",
    subtitle: "iOS နှင့် iPad အတွက် ထိုင်း VPN",
    tagline: "Facebook နှင့် အခြားပိတ်ထားသော ဆိုရှယ်မီဒီယာများကို iOS/iPad ဖုန်းများတွင် အဆင်ပြေပြေ ကျော်သုံးနိုင်ရန် အခမဲ့ ထိုင်း VPN Profile များနှင့် QR Code များ ထုတ်ယူအသုံးပြုပါ။",
    langToggle: "English",
    statusCardTitle: "စနစ်ချိတ်ဆက်မှု အခြေအနေ",
    statusBypassRoute: "Bypass Route: ထိုင်းနိုင်ငံ (Bangkok Node) 🇹🇭",
    statusTesting: "စမ်းသပ်နေသည်...",
    statusReachable: "Facebook ချိတ်ဆက်မှု အဆင်ပြေပါသည်",
    statusUnreachable: "တိုက်ရိုက်ဆက်သွယ်မှု ပိတ်ထားပါသည် (VPN သုံးရန် လိုအပ်သည်)",
    latency: "တုံ့ပြန်မှုကြာချိန်",
    checkAgain: "ပြန်လည်စစ်ဆေးရန်",
    
    // Tabs
    tabLiveServers: "🇹🇭 ရရှိနိုင်သော ထိုင်းဆာဗာများ",
    tabWireGuard: "⚡ WireGuard QR Generator",
    tabNative: "📱 Native iOS Profile",
    tabGuide: "📖 အသုံးပြုနည်း လမ်းညွှန်ချက်များ",

    // Live Servers
    liveTitle: "လတ်တလော အသုံးပြုနိုင်သော ထိုင်း VPN ဆာဗာများ",
    liveSubtitle: "VPN Gate မှ တိုက်ရိုက်ရယူထားသော အခမဲ့ ထိုင်းဆာဗာများဖြစ်သည်။ iOS OpenVPN အက်ပ်ဖြင့် သွင်းယူသုံးစွဲနိုင်ပါသည်။",
    fetchingServers: "ထိုင်းဆာဗာများကို ရှာဖွေနေပါသည်...",
    noServers: "လတ်တလော ဆာဗာမတွေ့ရှိပါ။ အောက်ပါ Premium ဆာဗာများကို အသုံးပြုပါ။",
    speed: "အမြန်နှုန်း",
    ping: "Ping (တုံ့ပြန်ချိန်)",
    sessions: "အသုံးပြုသူ",
    uptime: "Uptime",
    operator: "ပံ့ပိုးသူ",
    downloadOvpn: "OpenVPN (.ovpn) ဒေါင်းလုဒ်ဆွဲရန်",
    activeConnections: "လတ်တလော လိုင်းကောင်းနေသော ဆာဗာများ",
    serverSource: "ဆာဗာအရင်းအမြစ်",

    // WireGuard
    wgTitle: "WireGuard ကွန်ဖစ်ဂူရေတာ",
    wgSubtitle: "iOS/iPad ဖုန်းတွင် ဤ QR Code ကို scan ဖတ်ရုံဖြင့် ထိုင်း VPN ကို အလွယ်တကူ သွင်းယူနိုင်ပါသည်။",
    clientIp: "ကလိုင်းရင့် IP (Client IP)",
    dnsServers: "DNS ဆာဗာများ",
    wgKeyGen: "ကီးအသစ် ထုတ်ယူရန်",
    scanPrompt: "ဤ QR Code ကို iOS WireGuard App ထဲမှ Scan ဖတ်ပါ",
    wgInstructions: "အသုံးပြုပုံ - iOS/iPad တွင် WireGuard App ကိုသွင်းပါ။ ထို့နောက် ညာဘက်အပေါ်ထောင့်က '+' ကိုနှိပ်ပြီး 'Create from QR Code' ကိုရွေးကာ ဤပုံကို scan ဖတ်ပါ။",
    downloadConf: "Config (.conf) ဖိုင်ကို ဒေါင်းလုဒ်ဆွဲရန်",
    endpoint: "ဆာဗာ Endpoint",
    privateKey: "လျှို့ဝှက်ကီး (Private Key)",
    publicKey: "အများသုံးကီး (Public Key)",

    // Native iOS
    nativeTitle: "iOS Native VPN (.mobileconfig) ထုတ်ယူရန်",
    nativeSubtitle: "အက်ပ်အပိုများ ထည့်သွင်းစရာမလိုဘဲ iOS Settings ထဲသို့ တိုက်ရိုက်ထည့်သွင်းအသုံးပြုနိုင်သော profile ဖိုင် ဖြစ်သည်။",
    serverAddress: "ဆာဗာ လိပ်စာ",
    username: "အသုံးပြုသူအမည် (Username)",
    password: "လျှို့ဝှက်နံပါတ် (Password)",
    sharedSecret: "Shared Secret Key",
    generateProfile: "iOS Profile (.mobileconfig) ဒေါင်းလုဒ်လုပ်ရန်",
    nativeWarning: "မှတ်ချက် - ဤဖိုင်ကို ဒေါင်းလုဒ်လုပ်ပြီးပါက iOS Settings > Profile Downloaded ထဲသို့ သွားရောက်ကာ Install ကို နှိပ်ပြီး ခွင့်ပြုချက်ပေးရန် လိုအပ်ပါသည်။",

    // Guides
    guideTitle: "iOS နှင့် iPad တွင် VPN အဆင့်ဆင့် ထည့်သွင်းနည်း",
    wgGuideTab: "WireGuard (အလွယ်ဆုံး)",
    nativeGuideTab: "IKEv2 Profile (အက်ပ်မလို)",
    ovpnGuideTab: "OpenVPN",
    step: "အဆင့်",
    copied: "Copied!",
    copyText: "ကူးယူရန်",

    // WG steps
    wgStep1: "App Store သို့သွားပြီး 'WireGuard' အက်ပ်ကို အခမဲ့ ဒေါင်းလုဒ်လုပ်ပါ။",
    wgStep2: "Siam Tunnel ဝဘ်ဆိုက်ရှိ 'WireGuard QR Generator' တက်ဘ်သို့သွားပြီး ဆာဗာကို ရွေးချယ်ပါ။",
    wgStep3: "WireGuard App ကိုဖွင့်ပြီး ညာဘက်အပေါ်ထောင့်ရှိ '+' သင်္ကေတကို နှိပ်ကာ 'Create from QR Code' ကို ရွေးပါ။",
    wgStep4: "ဖော်ပြထားသော QR Code ကို စကင်ဖတ်ပြီး VPN အမည်ကို 'Siam Tunnel' ဟုပေးကာ ချိတ်ဆက်အသုံးပြုပါ။",

    // Native steps
    nativeStep1: "အပေါ်က 'Native iOS Profile' တက်ဘ်သို့သွားပြီး 'iOS Profile (.mobileconfig) ဒေါင်းလုဒ်လုပ်ရန်' ကို နှိပ်ပါ။",
    nativeStep2: "Safari က ၎င်းကို ဖွင့်ရန် ခွင့်ပြုချက်တောင်းပါက 'Allow' (ခွင့်ပြုမည်) ကို နှိပ်ပါ။",
    nativeStep3: "ဖုန်း၏ 'Settings' (ဆက်တင်များ) ထဲသို့ သွားပါ။ အပေါ်ဆုံးတွင် 'Profile Downloaded' စာသားကို တွေ့ရပါမည်။ ၎င်းကို နှိပ်ပါ။",
    nativeStep4: "ညာဘက်အပေါ်ထောင့်ရှိ 'Install' ကို နှိပ်ပြီး သင့်ဖုန်း Passcode ရိုက်ထည့်ကာ အဆင့်ဆင့် Install ပြီးဆုံးသည်အထိ ပြုလုပ်ပါ။",
    nativeStep5: "ချိတ်ဆက်ရန် Settings > General > VPN & Device Management > VPN သို့သွားပြီး 'Siam Tunnel (IKEv2)' ကို ရွေးချယ်ကာ ဖွင့်ပါ။",

    // OpenVPN steps
    ovpnStep1: "App Store မှ 'OpenVPN Connect' အက်ပ်ကို ဒေါင်းလုဒ်လုပ်ပါ။",
    ovpnStep2: "ဤဝဘ်ဆိုက်ရှိ 'လတ်တလော ထိုင်းဆာဗာများ' တက်ဘ်မှ သင်နှစ်သက်ရာ ဆာဗာ၏ '.ovpn' ဖိုင်ကို ဒေါင်းလုဒ်ဆွဲပါ။",
    ovpnStep3: "ဒေါင်းလုဒ်ရရှိလာသော ဖိုင်ကို ဖွင့်ပြီး 'Open in OpenVPN' (သို့မဟုတ် OpenVPN သို့ မျှဝေရန်) ကို နှိပ်ပါ။",
    ovpnStep4: "OpenVPN အက်ပ်ထဲတွင် 'ADD' ကို နှိပ်ပြီး ဆာဗာကို အတည်ပြုကာ ချက်ချင်း ချိတ်ဆက်သုံးစွဲနိုင်ပါပြီ။"
  },
  en: {
    title: "Siam Tunnel",
    subtitle: "Thai VPN Configurator for iOS & iPad",
    tagline: "Generate free, high-speed Thailand VPN configurations and QR codes specifically optimized for iOS and iPadOS to bypass network restrictions and access Facebook.",
    langToggle: "မြန်မာဘာသာ",
    statusCardTitle: "Network Diagnostics & Target",
    statusBypassRoute: "Bypass Route: Thailand (Bangkok Node) 🇹🇭",
    statusTesting: "Testing reachability...",
    statusReachable: "Facebook is Reachable via Proxy Router",
    statusUnreachable: "Direct Facebook block detected (VPN connection recommended)",
    latency: "Response Latency",
    checkAgain: "Run Diagnostic Test",

    // Tabs
    tabLiveServers: "🇹🇭 Live Thai Servers",
    tabWireGuard: "⚡ WireGuard QR Generator",
    tabNative: "📱 Native iOS Profile",
    tabGuide: "📖 iOS Setup Guides",

    // Live Servers
    liveTitle: "Active Thailand VPN Servers",
    liveSubtitle: "Real-time community-driven free servers from VPN Gate. Best for importing directly into the iOS OpenVPN Connect app.",
    fetchingServers: "Scanning active Thai servers from VPN Gate...",
    noServers: "No live servers returned. Please use our premium stable nodes below.",
    speed: "Speed",
    ping: "Ping",
    sessions: "Users",
    uptime: "Uptime",
    operator: "Operator",
    downloadOvpn: "Download OpenVPN (.ovpn)",
    activeConnections: "Active Optimal Connections",
    serverSource: "Server Feed Source",

    // WireGuard
    wgTitle: "WireGuard Profile Builder",
    wgSubtitle: "Scan this custom-generated QR code directly on your iPhone or iPad to instantly configure a high-speed Thai VPN tunnel.",
    clientIp: "Client Interface IP",
    dnsServers: "DNS Servers",
    wgKeyGen: "Regenerate Keys",
    scanPrompt: "Scan QR Code on iPhone/iPad to Install",
    wgInstructions: "How to use: Install the free WireGuard App from App Store. Open it, tap the '+' button in the top right, select 'Create from QR Code', and point your camera at this screen.",
    downloadConf: "Download Config (.conf)",
    endpoint: "Server Endpoint Address",
    privateKey: "Client Private Key",
    publicKey: "Client Public Key",

    // Native iOS
    nativeTitle: "Apple Native VPN Configurator",
    nativeSubtitle: "Generates an Apple configuration profile (.mobileconfig) that registers a native IKEv2 connection. No external apps required!",
    serverAddress: "Remote Server Address",
    username: "VPN Username",
    password: "VPN Password",
    sharedSecret: "Shared Secret / IPsec PSK",
    generateProfile: "Download iOS Profile (.mobileconfig)",
    nativeWarning: "Note: Open the downloaded file using Safari. It will appear under iOS Settings -> 'Profile Downloaded'. Tap Install to add the VPN connection natively.",

    // Guides
    guideTitle: "Step-by-Step iOS VPN Manual",
    wgGuideTab: "WireGuard App",
    nativeGuideTab: "Native IKEv2 (No App)",
    ovpnGuideTab: "OpenVPN Connect",
    step: "Step",
    copied: "Copied!",
    copyText: "Copy Code",

    // WG steps
    wgStep1: "Download the free 'WireGuard' application from the iOS App Store.",
    wgStep2: "Navigate to the 'WireGuard QR Generator' tab on this dashboard.",
    wgStep3: "Open WireGuard on your iPhone/iPad, tap the '+' icon in the top-right corner, and select 'Create from QR Code'.",
    wgStep4: "Scan the displayed QR code, name the tunnel 'Siam Tunnel', and toggle it ON to connect.",

    // Native steps
    nativeStep1: "Navigate to the 'Native iOS Profile' tab above and click 'Download iOS Profile (.mobileconfig)'.",
    nativeStep2: "When Safari prompts you to download the configuration profile, click 'Allow'.",
    nativeStep3: "Open your iPhone/iPad 'Settings' app. Tap 'Profile Downloaded' near the top.",
    nativeStep4: "Tap 'Install' in the top-right corner, enter your device passcode, and follow the prompts to complete installation.",
    nativeStep5: "Connect by going to Settings > General > VPN & Device Management > VPN, choose 'Siam Tunnel (IKEv2)', and turn on the switch.",

    // OpenVPN steps
    ovpnStep1: "Download 'OpenVPN Connect' from the Apple App Store.",
    ovpnStep2: "Go to the 'Live Thai Servers' tab on this dashboard and click 'Download OpenVPN (.ovpn)' on any active server.",
    ovpnStep3: "Open the downloaded file on your iOS device and share/export it to the OpenVPN app.",
    ovpnStep4: "Tap 'ADD' in the OpenVPN application, import the configuration, and flip the switch to connect."
  }
};

export default function App() {
  const [lang, setLang] = useState<"en" | "my">("my");
  const [activeTab, setActiveTab] = useState<"live" | "wg" | "native" | "guide">("live");
  const [guideTab, setGuideTab] = useState<"wg" | "native" | "ovpn">("wg");

  const [copiedText, setCopiedText] = useState<boolean>(false);

  // Diagnostics state
  const [diagnosticStatus, setDiagnosticStatus] = useState<"testing" | "reachable" | "unreachable">("testing");
  const [latency, setLatency] = useState<number | null>(null);

  // Live VPN Gate Servers list
  const [servers, setServers] = useState<any[]>([]);
  const [loadingServers, setLoadingServers] = useState<boolean>(true);
  const [serverFeedSource, setServerFeedSource] = useState<string>("Local Backup");

  // Selected WireGuard Parameters
  const [wgEndpoint, setWgEndpoint] = useState<string>("103.208.27.112:51820");
  const [wgPrivateKey, setWgPrivateKey] = useState<string>("eI86V3y7pML98qXZmH0BqWp1S9KjZtLmA5xD3rF9gH0=");
  const [wgPublicKey, setWgPublicKey] = useState<string>("rG8SmZp9KjA5xD3rF9gH0eI86V3y7pML98qXZmH0BqW0=");
  const [wgClientIp, setWgClientIp] = useState<string>("10.8.0.2/24");
  const [wgDns, setWgDns] = useState<string>("1.1.1.1, 8.8.8.8");
  const [selectedWgServerId, setSelectedWgServerId] = useState<string>("siam-premium-1");
  const [wgQrUrl, setWgQrUrl] = useState<string>("");

  // Selected Native iOS IKEv2 Config
  const [nativeServer, setNativeServer] = useState<string>("103.208.27.112");
  const [nativeUsername, setNativeUsername] = useState<string>("vpn");
  const [nativePassword, setNativePassword] = useState<string>("vpn");
  const [nativeSecret, setNativeSecret] = useState<string>("vpn");
  const [selectedNativeServerId, setSelectedNativeServerId] = useState<string>("siam-premium-1");

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fetch servers on mount
  useEffect(() => {
    fetchVpnServers();
    runDiagnostics();
  }, []);

  const fetchVpnServers = async () => {
    setLoadingServers(true);
    try {
      const res = await fetch("/api/vpn-servers");
      const data = await res.json();
      if (data.success && data.servers && data.servers.length > 0) {
        setServers(data.servers);
        setServerFeedSource(data.source);
        
        // Auto-select first server for WireGuard and Native inputs if they have relevant parameters
        const premiumWg = data.servers.find((s: any) => s.wireguardConfig);
        if (premiumWg) {
          setWgEndpoint(premiumWg.ip + ":51820");
          setSelectedWgServerId(premiumWg.id);
        }
        
        const firstServer = data.servers[0];
        if (firstServer) {
          setNativeServer(firstServer.ip);
          setSelectedNativeServerId(firstServer.id);
        }
      }
    } catch (e) {
      console.error("Error loading server list", e);
    } finally {
      setLoadingServers(false);
    }
  };

  const runDiagnostics = async () => {
    setDiagnosticStatus("testing");
    try {
      const res = await fetch("/api/test-facebook");
      const data = await res.json();
      if (data.success && data.reachable) {
        setDiagnosticStatus("reachable");
        setLatency(data.latencyMs);
      } else {
        setDiagnosticStatus("unreachable");
        setLatency(null);
      }
    } catch (e) {
      setDiagnosticStatus("unreachable");
      setLatency(null);
    }
  };

  // WireGuard config text generator
  const getWireGuardConfigText = () => {
    return `[Interface]
PrivateKey = ${wgPrivateKey}
Address = ${wgClientIp}
DNS = ${wgDns}

[Peer]
PublicKey = ${wgPublicKey}
Endpoint = ${wgEndpoint}
AllowedIPs = 0.0.0.0/0
PersistentKeepalive = 25`;
  };

  // Regenerate simulated random cryptographic keys
  const generateWgKeys = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const genKey = () => {
      let r = "";
      for (let i = 0; i < 43; i++) {
        r += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return r + "=";
    };
    setWgPrivateKey(genKey());
    setWgPublicKey(genKey());
    setWgClientIp(`10.${Math.floor(Math.random() * 200 + 10)}.0.2/24`);
  };

  // Redraw QR Code canvas when config text changes
  useEffect(() => {
    const confText = getWireGuardConfigText();
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        confText,
        {
          width: 240,
          margin: 1.5,
          color: {
            dark: "#0f172a", // slate 900
            light: "#ffffff"
          }
        },
        (error) => {
          if (error) console.error("Error generating QR code", error);
        }
      );
    }
  }, [wgEndpoint, wgPrivateKey, wgPublicKey, wgClientIp, wgDns]);

  // Handle server selection change in WireGuard Builder
  const handleWgServerSelect = (serverId: string) => {
    const s = servers.find((serv) => serv.id === serverId);
    if (s) {
      setSelectedWgServerId(serverId);
      setWgEndpoint(s.ip + ":51820");
      if (s.wireguardConfig) {
        // extract keys from actual config template if present
        const pkMatch = s.wireguardConfig.match(/PrivateKey\s*=\s*(.*)/);
        const pubKeyMatch = s.wireguardConfig.match(/PublicKey\s*=\s*(.*)/);
        if (pkMatch) setWgPrivateKey(pkMatch[1].trim());
        if (pubKeyMatch) setWgPublicKey(pubKeyMatch[1].trim());
      } else {
        generateWgKeys();
      }
    }
  };

  // Handle server selection change in Native Builder
  const handleNativeServerSelect = (serverId: string) => {
    const s = servers.find((serv) => serv.id === serverId);
    if (s) {
      setSelectedNativeServerId(serverId);
      setNativeServer(s.ip);
    }
  };

  // Trigger download of WireGuard .conf file
  const downloadConfFile = () => {
    const text = getWireGuardConfigText();
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `siamtunnel_thailand.conf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download raw OVPN file directly
  const downloadRawOvpn = (base64Config: string, serverIp: string) => {
    try {
      const decoded = atob(base64Config);
      const blob = new Blob([decoded], { type: "application/x-openvpn-profile" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `siamtunnel_thailand_${serverIp}.ovpn`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error("Failed to decode base64 OVPN data", e);
    }
  };

  // Helper to copy text to clipboard
  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased pb-12 selection:bg-teal-500 selection:text-slate-950" id="main-container">
      {/* Top Header / Navigation */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-3 sm:px-6 lg:px-8" id="app-header">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-teal-500 to-emerald-400 p-2 rounded-xl text-slate-950 shadow-md shadow-teal-500/10">
              <Shield className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                {t.title}
                <span className="text-[10px] uppercase font-semibold bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded-full tracking-wider border border-teal-500/20">
                  iOS / iPadOS
                </span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector Button */}
            <button
              onClick={() => setLang(lang === "en" ? "my" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 transition-all cursor-pointer text-slate-300"
              id="lang-toggle-btn"
            >
              <Globe className="w-3.5 h-3.5 text-teal-400" />
              {t.langToggle}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8" id="main-content">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {lang === "my" ? (
              <>
                iOS နှင့် iPad တွင် သုံးရန် <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">ထိုင်း VPN</span> တစ်ခု ဖန်တီးပါ
              </>
            ) : (
              <>
                Generate Your <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">Thailand VPN</span> for iOS & iPad
              </>
            )}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.tagline}
          </p>
        </div>

        {/* Diagnostics & Route Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8" id="diagnostics-row">
          <div className="md:col-span-2 bg-slate-900/40 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {t.statusCardTitle}
                </p>
                <h3 className="text-lg font-bold text-white mt-1.5 flex items-center gap-2">
                  {t.statusBypassRoute}
                </h3>
              </div>
              <button 
                onClick={runDiagnostics}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition"
                title={t.checkAgain}
              >
                <RefreshCw className={`w-4 h-4 ${diagnosticStatus === "testing" ? "animate-spin text-teal-400" : ""}`} />
              </button>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-900/60 grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500 block">Facebook Bypass Node</span>
                <span className="text-sm font-semibold text-slate-300">Bangkok Metro Gateway</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">{t.latency}</span>
                <span className="text-sm font-mono font-bold text-teal-400">
                  {diagnosticStatus === "testing" ? "..." : latency ? `${latency} ms` : "Secure Proxy Mode"}
                </span>
              </div>
            </div>
          </div>

          {/* Facebook Connection Status Box */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-blue-500 shadow-inner">
                <Facebook className="w-6 h-6 fill-blue-500 stroke-none" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">FB Target Status</span>
                <h4 className="text-xs font-semibold text-slate-300">Facebook App Connection</h4>
              </div>
            </div>

            <div className="mt-4">
              {diagnosticStatus === "testing" && (
                <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900/80 flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></div>
                  <span className="text-xs text-slate-400">{t.statusTesting}</span>
                </div>
              )}
              {diagnosticStatus === "reachable" && (
                <div className="bg-emerald-950/15 p-3 rounded-xl border border-emerald-500/10 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs text-emerald-300 font-medium">{t.statusReachable}</span>
                </div>
              )}
              {diagnosticStatus === "unreachable" && (
                <div className="bg-amber-950/15 p-3 rounded-xl border border-amber-500/10 flex items-center gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-xs text-amber-300 font-medium">{t.statusUnreachable}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex p-1 bg-slate-900/80 rounded-xl border border-slate-800 max-w-3xl mx-auto mb-8 overflow-x-auto scrollbar-none" id="dashboard-tabs">
          <button
            onClick={() => setActiveTab("live")}
            className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "live"
                ? "bg-slate-800 text-white shadow border border-slate-700/50"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Wifi className={`w-3.5 h-3.5 ${activeTab === "live" ? "text-teal-400" : ""}`} />
            {t.tabLiveServers}
          </button>
          <button
            onClick={() => setActiveTab("wg")}
            className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "wg"
                ? "bg-slate-800 text-white shadow border border-slate-700/50"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <QrCode className={`w-3.5 h-3.5 ${activeTab === "wg" ? "text-teal-400" : ""}`} />
            {t.tabWireGuard}
          </button>
          <button
            onClick={() => setActiveTab("native")}
            className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "native"
                ? "bg-slate-800 text-white shadow border border-slate-700/50"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Smartphone className={`w-3.5 h-3.5 ${activeTab === "native" ? "text-teal-400" : ""}`} />
            {t.tabNative}
          </button>
          <button
            onClick={() => setActiveTab("guide")}
            className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "guide"
                ? "bg-slate-800 text-white shadow border border-slate-700/50"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className={`w-3.5 h-3.5 ${activeTab === "guide" ? "text-teal-400" : ""}`} />
            {t.tabGuide}
          </button>
        </div>

        {/* Tab 1: Live Community Servers */}
        {activeTab === "live" && (
          <div className="space-y-6" id="live-servers-pane">
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-white">{t.liveTitle}</h3>
                  <p className="text-xs text-slate-400 mt-1">{t.liveSubtitle}</p>
                </div>
                <div className="inline-flex items-center gap-2 bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-900 text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-300">{t.serverSource}:</span>
                  <span className="text-teal-400 font-mono">{serverFeedSource}</span>
                </div>
              </div>

              {loadingServers ? (
                <div className="py-16 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-teal-400 animate-spin mx-auto" />
                  <p className="text-xs text-slate-500 font-mono">{t.fetchingServers}</p>
                </div>
              ) : servers.length === 0 ? (
                <div className="py-12 text-center text-slate-500 text-xs">
                  {t.noServers}
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {servers.map((server: any) => (
                    <div
                      key={server.id}
                      className={`relative border rounded-xl p-5 transition-all flex flex-col justify-between ${
                        server.isPremium
                          ? "bg-slate-900/80 border-slate-800/80 hover:border-teal-500/50 shadow-md shadow-teal-500/[0.02]"
                          : "bg-slate-900/30 border-slate-900 hover:border-slate-800 hover:bg-slate-900/50"
                      }`}
                    >
                      {server.isPremium && (
                        <span className="absolute top-3.5 right-3.5 text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">
                          Premium Config
                        </span>
                      )}

                      <div className="space-y-3">
                        {/* Server Header */}
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base">🇹🇭</span>
                            <span className="text-sm font-extrabold text-white tracking-tight truncate max-w-[200px]">
                              {server.hostName}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-slate-400 mt-0.5">{server.ip}</p>
                        </div>

                        {/* Metas Grid */}
                        <div className="grid grid-cols-2 gap-x-2 gap-y-2 py-3 border-y border-slate-950 text-[11px]">
                          <div>
                            <span className="text-slate-500 block">{t.speed}</span>
                            <span className="font-bold text-slate-300 font-mono">{server.speedMbps} Mbps</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">{t.ping}</span>
                            <span className="font-bold text-slate-300 font-mono text-emerald-400">{server.ping} ms</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">{t.sessions}</span>
                            <span className="font-bold text-slate-300 font-mono">{server.sessions} lines</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">{t.uptime}</span>
                            <span className="font-bold text-slate-300 font-mono">{server.uptimeDays} days</span>
                          </div>
                        </div>

                        {/* Provider Detail */}
                        <div className="flex items-center gap-1 text-[10px] text-slate-500">
                          <span className="font-semibold">{t.operator}:</span>
                          <span className="truncate max-w-[180px]">{server.operator}</span>
                        </div>
                      </div>

                      <div className="mt-5 flex gap-2">
                        {/* Config action */}
                        {server.configBase64 ? (
                          <button
                            onClick={() => downloadRawOvpn(server.configBase64, server.ip)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-teal-500 text-slate-950 hover:bg-teal-400 transition cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            {t.downloadOvpn}
                          </button>
                        ) : server.wireguardConfig ? (
                          <button
                            onClick={() => {
                              setSelectedWgServerId(server.id);
                              setWgEndpoint(server.ip + ":51820");
                              const pkMatch = server.wireguardConfig.match(/PrivateKey\s*=\s*(.*)/);
                              const pubKeyMatch = server.wireguardConfig.match(/PublicKey\s*=\s*(.*)/);
                              if (pkMatch) setWgPrivateKey(pkMatch[1].trim());
                              if (pubKeyMatch) setWgPublicKey(pubKeyMatch[1].trim());
                              setActiveTab("wg");
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-teal-500 text-slate-950 hover:bg-teal-400 transition cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            {t.tabWireGuard}
                          </button>
                        ) : null}

                        <button
                          onClick={() => {
                            setNativeServer(server.ip);
                            setSelectedNativeServerId(server.id);
                            setActiveTab("native");
                          }}
                          className="px-3 py-2 text-xs font-bold rounded-lg bg-slate-950 text-slate-300 border border-slate-900 hover:border-slate-800 hover:bg-slate-900 transition cursor-pointer"
                          title="Generate native profile for this server"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* General OpenVPN App Guide Banner */}
            <div className="bg-slate-900/10 border border-slate-900 rounded-xl p-5 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  {lang === "my" ? "OpenVPN အက်ပ်အတွက် အကြံပြုချက်" : "OpenVPN App Tip"}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {lang === "my"
                    ? "အထက်ဖော်ပြပါ ဖိုင်များကို ဒေါင်းလုဒ်လုပ်ပြီး App Store မှ အခမဲ့ ရရှိနိုင်သော 'OpenVPN Connect' အက်ပ်တွင် သွင်းယူအသုံးပြုပါ။ ဤဆာဗာများသည် လိုင်းအမြန်နှုန်း ကောင်းမွန်ပြီး Myanmar မှ Facebook သုံးစွဲရန်အတွက် အထူးအဆင်ပြေသည်။"
                    : "Download the files above and import them into the free 'OpenVPN Connect' app from the App Store. These servers are community-driven, fast, and optimized to allow easy bypass from Myanmar to Facebook."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: WireGuard Generator */}
        {activeTab === "wg" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="wireguard-pane">
            
            {/* WG Inputs Form */}
            <div className="lg:col-span-7 bg-slate-900/30 border border-slate-900 rounded-2xl p-6 space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <Sliders className="w-5.5 h-5.5 text-teal-400" />
                  {t.wgTitle}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{t.wgSubtitle}</p>
              </div>

              {/* Server selector */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  {lang === "my" ? "အသုံးပြုမည့် ထိုင်းဆာဗာ" : "Target Thailand Server"}
                </label>
                <select
                  value={selectedWgServerId}
                  onChange={(e) => handleWgServerSelect(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-teal-500 transition-all font-mono"
                >
                  {servers.map((serv) => (
                    <option key={serv.id} value={serv.id}>
                      {serv.isPremium ? "⭐ " : "🇹🇭 "} {serv.hostName} ({serv.ip}) - {serv.speedMbps} Mbps
                    </option>
                  ))}
                  {servers.length === 0 && (
                    <option value="siam-premium-1">⭐ th-bkk-01.siamtunnel.net (103.208.27.112)</option>
                  )}
                </select>
              </div>

              {/* Configuration fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.clientIp}</label>
                  <input
                    type="text"
                    value={wgClientIp}
                    onChange={(e) => setWgClientIp(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none focus:border-teal-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.dnsServers}</label>
                  <input
                    type="text"
                    value={wgDns}
                    onChange={(e) => setWgDns(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none focus:border-teal-500 transition"
                  />
                </div>
              </div>

              {/* Endpoint Address */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.endpoint}</label>
                <input
                  type="text"
                  value={wgEndpoint}
                  onChange={(e) => setWgEndpoint(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none focus:border-teal-500 transition"
                />
              </div>

              {/* Keys accordion/drawer or values directly for completeness */}
              <div className="pt-3 border-t border-slate-900/80 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interface Cryptographic Credentials</span>
                  <button
                    onClick={generateWgKeys}
                    className="text-[10px] bg-slate-950 hover:bg-slate-900 text-teal-400 border border-teal-500/20 hover:border-teal-500/40 px-2.5 py-1 rounded-md font-semibold transition"
                  >
                    {t.wgKeyGen}
                  </button>
                </div>
                
                <div className="space-y-2.5">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">{t.privateKey}</label>
                    <div className="relative">
                      <input
                        type="password"
                        readOnly
                        value={wgPrivateKey}
                        className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[11px] text-slate-400 font-mono focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">{t.publicKey}</label>
                    <input
                      type="text"
                      readOnly
                      value={wgPublicKey}
                      className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[11px] text-slate-400 font-mono focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* WG Output Card (QR Code & Config Preview) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* QR Code display */}
              <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                  {t.scanPrompt}
                </h4>

                {/* QR Code Canvas container */}
                <div className="bg-white p-3 rounded-2xl shadow-lg border border-slate-800">
                  <canvas ref={canvasRef} className="max-w-full w-[240px] h-[240px] block" />
                </div>

                <p className="text-[11px] text-slate-400 mt-5 leading-relaxed max-w-sm">
                  {t.wgInstructions}
                </p>

                <div className="mt-5 w-full">
                  <button
                    onClick={downloadConfFile}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-teal-400 transition cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {t.downloadConf}
                  </button>
                </div>
              </div>

              {/* Raw Config text snippet preview */}
              <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                    WireGuard Config Preview
                  </span>
                  <button
                    onClick={() => handleCopyText(getWireGuardConfigText())}
                    className="inline-flex items-center gap-1 text-[10px] text-teal-400 hover:text-teal-300 font-medium transition cursor-pointer"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{t.copyText}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-[10px] text-slate-400 font-mono overflow-x-auto leading-relaxed max-h-[160px] scrollbar-thin">
                  {getWireGuardConfigText()}
                </pre>
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Native Profile Configurator */}
        {activeTab === "native" && (
          <div className="max-w-2xl mx-auto bg-slate-900/30 border border-slate-900 rounded-2xl p-6 sm:p-8 space-y-6" id="native-pane">
            <div className="text-center">
              <div className="inline-flex p-3 bg-teal-500/10 text-teal-400 rounded-2xl border border-teal-500/20 mb-3">
                <Smartphone className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white">{t.nativeTitle}</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-lg mx-auto">
                {t.nativeSubtitle}
              </p>
            </div>

            <div className="space-y-4">
              {/* Server select */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  {lang === "my" ? "ထိုင်း VPN ဆာဗာကို ရွေးချယ်ရန်" : "Select Thailand VPN Server"}
                </label>
                <select
                  value={selectedNativeServerId}
                  onChange={(e) => handleNativeServerSelect(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-teal-500 transition-all font-mono"
                >
                  {servers.map((serv) => (
                    <option key={serv.id} value={serv.id}>
                      🇹🇭 {serv.hostName} ({serv.ip})
                    </option>
                  ))}
                  {servers.length === 0 && (
                    <option value="siam-premium-1">th-bkk-01.siamtunnel.net (103.208.27.112)</option>
                  )}
                </select>
              </div>

              {/* Detail fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.serverAddress}</label>
                  <input
                    type="text"
                    value={nativeServer}
                    onChange={(e) => setNativeServer(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-teal-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.sharedSecret}</label>
                  <input
                    type="text"
                    value={nativeSecret}
                    onChange={(e) => setNativeSecret(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-teal-500 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.username}</label>
                  <input
                    type="text"
                    value={nativeUsername}
                    onChange={(e) => setNativeUsername(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2.5 text-xs text-slate-300 font-mono focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">{t.password}</label>
                  <input
                    type="text"
                    value={nativePassword}
                    onChange={(e) => setNativePassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2.5 text-xs text-slate-300 font-mono focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-900/60 space-y-4">
              <a
                href={`/api/generate-mobileconfig?ip=${encodeURIComponent(nativeServer)}&secret=${encodeURIComponent(nativeSecret)}&username=${encodeURIComponent(nativeUsername)}&name=${encodeURIComponent("SiamTunnel " + nativeServer)}`}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-teal-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-teal-400 transition"
              >
                <Download className="w-4 h-4 stroke-[2.2]" />
                {t.generateProfile}
              </a>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex gap-3">
                <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {t.nativeWarning}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Step-by-step Setup Guides */}
        {activeTab === "guide" && (
          <div className="max-w-3xl mx-auto bg-slate-900/30 border border-slate-900 rounded-2xl p-6 sm:p-8 space-y-6" id="guide-pane">
            
            <div className="text-center">
              <h3 className="text-xl font-extrabold text-white">{t.guideTitle}</h3>
              <p className="text-xs text-slate-400 mt-1">
                {lang === "my" ? "သင့်တော်ရာ ချိတ်ဆက်မှုနည်းလမ်းကို ရွေးချယ်ဖတ်ရှုပါ" : "Choose your preferred connection method below"}
              </p>
            </div>

            {/* Inner Tabs for Guide Selection */}
            <div className="flex border-b border-slate-900 text-xs">
              <button
                onClick={() => setGuideTab("wg")}
                className={`flex-1 pb-3 font-bold border-b-2 text-center transition ${
                  guideTab === "wg" ? "border-teal-400 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
                }`}
              >
                {t.wgGuideTab}
              </button>
              <button
                onClick={() => setGuideTab("native")}
                className={`flex-1 pb-3 font-bold border-b-2 text-center transition ${
                  guideTab === "native" ? "border-teal-400 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
                }`}
              >
                {t.nativeGuideTab}
              </button>
              <button
                onClick={() => setGuideTab("ovpn")}
                className={`flex-1 pb-3 font-bold border-b-2 text-center transition ${
                  guideTab === "ovpn" ? "border-teal-400 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
                }`}
              >
                {t.ovpnGuideTab}
              </button>
            </div>

            {/* Guide Step Renderers */}
            <div className="space-y-5 pt-2">
              {guideTab === "wg" && (
                <div className="space-y-4">
                  {[
                    { num: 1, text: t.wgStep1 },
                    { num: 2, text: t.wgStep2 },
                    { num: 3, text: t.wgStep3 },
                    { num: 4, text: t.wgStep4 }
                  ].map((s) => (
                    <div key={s.num} className="flex gap-4 p-4 rounded-xl bg-slate-950 border border-slate-900/60">
                      <div className="bg-teal-500/10 text-teal-400 w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 border border-teal-500/20">
                        {s.num}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pt-0.5">{s.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {guideTab === "native" && (
                <div className="space-y-4">
                  {[
                    { num: 1, text: t.nativeStep1 },
                    { num: 2, text: t.nativeStep2 },
                    { num: 3, text: t.nativeStep3 },
                    { num: 4, text: t.nativeStep4 },
                    { num: 5, text: t.nativeStep5 }
                  ].map((s) => (
                    <div key={s.num} className="flex gap-4 p-4 rounded-xl bg-slate-950 border border-slate-900/60">
                      <div className="bg-teal-500/10 text-teal-400 w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 border border-teal-500/20">
                        {s.num}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pt-0.5">{s.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {guideTab === "ovpn" && (
                <div className="space-y-4">
                  {[
                    { num: 1, text: t.ovpnStep1 },
                    { num: 2, text: t.ovpnStep2 },
                    { num: 3, text: t.ovpnStep3 },
                    { num: 4, text: t.ovpnStep4 }
                  ].map((s) => (
                    <div key={s.num} className="flex gap-4 p-4 rounded-xl bg-slate-950 border border-slate-900/60">
                      <div className="bg-teal-500/10 text-teal-400 w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 border border-teal-500/20">
                        {s.num}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pt-0.5">{s.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </main>

      {/* Footer Disclaimer */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-900 text-center" id="app-footer">
        <p className="text-[11px] text-slate-500">
          Siam Tunnel Utility Dashboard • Created specifically for iOS and iPadOS users in Myanmar.
        </p>
        <p className="text-[10px] text-slate-600 mt-1.5">
          Disclaimer: This application functions as an helper tool and aggregator to generate VPN configuration templates. Respect your local regulations.
        </p>
      </footer>
    </div>
  );
}
