/**
 * Abhishek Gupta - Android Developer Portfolio
 * Interactive Functionality & Data Store
 */

// Project Data
const projects = [
  {
    id: "fete-finder",
    title: "Fete Finder (Carnival & Festival Hub)",
    category: "playstore",
    categoryLabel: "🎪 Carnival App • Play Store",
    shortDesc: "The premier Carnival & Festival booking platform. Discover live carnivals, share festive moments, join real-time attendee chat, book VIP tickets, and pay securely via Google Pay & Stripe.",
    fullDesc: "Fete Finder is a complete dual-app ecosystem (User & Organizer) designed specifically for Caribbean and international carnival celebrations. Carnival-goers can explore upcoming festivals, purchase early-bird and VIP carnival passes, share live festival photos, and chat with friends in real time. Organizers can manage carnival schedules, verify QR tickets at entry gates, and track live attendee metrics.",
    playStore: "https://play.google.com/store",
    playStoreLabel: "Google Play Store",
    tags: ["🎪 Carnival App", "Kotlin", "Jetpack Compose", "Stripe API", "Google Pay", "Firebase Chat", "MVVM", "QR Scanner"],
    highlights: [
      "Engineered full Carnival celebration discovery feed and dynamic event scheduling.",
      "Integrated frictionless mobile payments utilizing Stripe SDK & Google Pay API.",
      "Built real-time carnival photo drops and live party chat with Firebase Firestore & FCM.",
      "Created dynamic ticket QR pass generator and organizer gate scanner.",
      "Optimized Jetpack Compose recomposition metrics for smooth 60fps scrolling feeds."
    ],
    accentColor: "from-pink-500 via-purple-600 to-indigo-600",
    phonePreview: {
      appName: "🎪 Fete Finder Carnival",
      headerBg: "bg-purple-900/80",
      content: `
        <div class="p-3">
          <!-- Carnival Banner Card -->
          <div class="relative rounded-2xl overflow-hidden mb-3 bg-gradient-to-r from-pink-600 via-purple-700 to-indigo-800 p-4 border border-pink-400/40 shadow-lg shadow-purple-900/40 carnival-badge">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[9px] uppercase font-black tracking-widest px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping"></span> Live Carnival
              </span>
              <span class="text-[10px] text-pink-200 font-mono">Starts in 3 Days</span>
            </div>
            <h4 class="text-white font-extrabold text-base tracking-tight leading-tight">Rio Carnival & Fest 2026</h4>
            <p class="text-pink-100 text-xs mt-0.5 flex items-center gap-1">
              <i class="fa-solid fa-location-dot text-[10px] text-pink-300"></i> International Arena
            </p>
            <div class="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between">
              <div>
                <span class="text-[10px] text-purple-200 block">VIP Carnival Pass</span>
                <span class="text-white font-black text-sm">$45.00</span>
              </div>
              <span class="text-[10px] bg-white text-purple-950 font-bold px-3 py-1.5 rounded-lg shadow hover:bg-emerald-300 transition-colors cursor-pointer flex items-center gap-1">
                <i class="fa-solid fa-ticket text-pink-600"></i> Book Pass
              </span>
            </div>
          </div>

          <!-- Carnival Highlights Strip -->
          <div class="space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-300">
              <span class="font-bold flex items-center gap-1.5">
                <i class="fa-solid fa-masks-theater text-pink-400"></i> Carnival Lineup
              </span>
              <span class="text-purple-400 text-[10px] font-semibold">View All</span>
            </div>
            <div class="flex gap-2 overflow-x-auto pb-1">
              <div class="bg-slate-800/90 border border-purple-500/30 p-2 rounded-xl min-w-[95px] text-center hover:scale-105 transition-transform">
                <div class="w-9 h-9 rounded-full bg-pink-500/20 text-pink-300 mx-auto flex items-center justify-center font-bold text-sm mb-1">🎭</div>
                <div class="text-[10px] text-white font-semibold truncate">Masquerade</div>
                <div class="text-[9px] text-emerald-400 font-mono">Day 1</div>
              </div>
              <div class="bg-slate-800/90 border border-purple-500/30 p-2 rounded-xl min-w-[95px] text-center hover:scale-105 transition-transform">
                <div class="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-300 mx-auto flex items-center justify-center font-bold text-sm mb-1">🥁</div>
                <div class="text-[10px] text-white font-semibold truncate">Samba Parade</div>
                <div class="text-[9px] text-emerald-400 font-mono">Day 2</div>
              </div>
              <div class="bg-slate-800/90 border border-purple-500/30 p-2 rounded-xl min-w-[95px] text-center hover:scale-105 transition-transform">
                <div class="w-9 h-9 rounded-full bg-amber-500/20 text-amber-300 mx-auto flex items-center justify-center font-bold text-sm mb-1">✨</div>
                <div class="text-[10px] text-white font-semibold truncate">Gala Night</div>
                <div class="text-[9px] text-emerald-400 font-mono">Day 3</div>
              </div>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: "handy-golf",
    title: "Handy Golf - Trainer & Analyzer",
    category: "realtime",
    categoryLabel: "Real-time • Sports Tech",
    shortDesc: "Golf trainer app for live and recorded performance analysis, device mirroring, and low-latency player connectivity.",
    fullDesc: "An advanced golf training companion designed for professional coaches and golfers. It supports high-frame-rate recorded swing analysis, live side-by-side pose comparison, and multi-device wireless screen mirroring for real-time coaching feedback.",
    playStore: null,
    tags: ["Kotlin", "Jetpack Compose", "CameraX", "Device Mirroring", "MVVM", "Video Analysis"],
    highlights: [
      "Implemented high-speed CameraX frame capture for granular swing angle inspection.",
      "Engineered peer device mirroring protocol over local wireless connections.",
      "Built custom gesture-controlled drawing canvas for coach trajectory annotations.",
      "Optimized video buffer memory management to eliminate dropped frames."
    ],
    accentColor: "from-emerald-500 to-teal-600",
    phonePreview: {
      appName: "Handy Golf Pro",
      headerBg: "bg-emerald-950/60",
      content: `
        <div class="p-3">
          <div class="rounded-xl overflow-hidden bg-slate-900 border border-emerald-500/30 p-3 mb-3">
            <div class="flex justify-between items-center mb-2">
              <span class="text-xs font-semibold text-emerald-400">● Live Swing Analysis</span>
              <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">60 FPS</span>
            </div>
            <div class="h-28 bg-slate-800 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent"></div>
              <div class="text-center z-10">
                <i class="fa-solid fa-golf-ball-tee text-emerald-400 text-2xl mb-1"></i>
                <div class="text-xs text-white font-mono">Angle: 42.5° | Speed: 104 mph</div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 text-center text-xs">
            <div class="bg-slate-800/80 border border-slate-700/60 p-2 rounded-lg">
              <div class="text-slate-400 text-[10px]">Club Path</div>
              <div class="text-white font-bold text-sm">+2.1° In-to-Out</div>
            </div>
            <div class="bg-slate-800/80 border border-slate-700/60 p-2 rounded-lg">
              <div class="text-slate-400 text-[10px]">Backspin</div>
              <div class="text-white font-bold text-sm">2,640 rpm</div>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: "so-fetch",
    title: "So-fetch Delivery Platform",
    category: "fintech",
    categoryLabel: "Delivery & E-commerce • FinTech",
    shortDesc: "On-demand food & grocery delivery platform with live courier tracking, in-app customer support chat, and Stripe/Alipay payments.",
    fullDesc: "A complete Swiggy/Zomato style food and goods delivery application built for seamless order flows, dynamic cart pricing, driver dispatching, live Google Maps route tracking, and multi-currency checkout via Stripe and Alipay.",
    playStore: null,
    mediumArticle: "https://medium.com/@abhishekgupta8432/alipay-integration-using-stripe-in-android-a-comprehensive-guide-3c60d85a9541",
    tags: ["Kotlin", "Jetpack Compose", "Google Maps SDK", "Stripe", "Alipay", "WebSockets"],
    highlights: [
      "Integrated Alipay payments using Stripe Android SDK with localized payment sheets.",
      "Implemented smooth vehicle coordinate interpolation on Google Maps with animated polyline routes.",
      "Engineered real-time courier order status updates using WebSocket streams.",
      "Crafted responsive Material 3 bottom sheets and cart checkout transitions."
    ],
    accentColor: "from-amber-500 to-orange-600",
    phonePreview: {
      appName: "So-fetch Delivery",
      headerBg: "bg-amber-950/60",
      content: `
        <div class="p-3">
          <div class="bg-slate-900 border border-amber-500/30 rounded-xl p-3 mb-3">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-amber-400">Order #SF-8921</span>
              <span class="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full animate-pulse">On the way</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                <i class="fa-solid fa-motorcycle text-base"></i>
              </div>
              <div class="flex-1">
                <div class="text-xs text-white font-semibold">Delivery Partner: Rahul S.</div>
                <div class="text-[10px] text-slate-400">Arriving in approx 12 mins</div>
              </div>
            </div>
          </div>
          <div class="bg-slate-800/80 border border-slate-700/60 rounded-xl p-2.5 space-y-2">
            <div class="flex justify-between text-xs text-white font-medium">
              <span>Payment Method</span>
              <span class="text-emerald-400 font-semibold flex items-center gap-1">
                <i class="fa-solid fa-credit-card text-[10px]"></i> Alipay via Stripe
              </span>
            </div>
            <div class="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div class="bg-amber-400 h-full w-3/4"></div>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: "camera-streaming",
    title: "Device-to-Device Wi-Fi Camera Streaming",
    category: "realtime",
    categoryLabel: "Socket Programming • Networking",
    shortDesc: "Real-time camera feed streaming between Android devices over local Wi-Fi network using raw socket programming.",
    fullDesc: "A high-performance peer-to-peer camera broadcasting system. Allows one Android device to stream low-latency video and audio feeds directly to another receiver device on the same local network without cloud relay latency or bandwidth cost.",
    playStore: null,
    mediumArticle: "https://medium.com/@abhishekgupta8432/android-device-to-device-camera-streaming-through-wi-fi-network-5c8de12bc571",
    tags: ["Kotlin", "Socket Programming", "TCP/UDP", "Camera2 API", "Byte Buffers", "Coroutines"],
    highlights: [
      "Designed custom TCP/UDP socket server and client architecture using Kotlin Coroutines.",
      "Optimized YUV frame compression and JPEG streaming buffers for sub-80ms local network latency.",
      "Built automatic IP discovery service across local network subnet via broadcast sockets.",
      "Published detailed Medium technical guide with over 1,000+ developer reads."
    ],
    accentColor: "from-cyan-500 to-blue-600",
    phonePreview: {
      appName: "Wi-Fi Cam Stream",
      headerBg: "bg-cyan-950/60",
      content: `
        <div class="p-3">
          <div class="bg-slate-900 border border-cyan-500/30 rounded-xl p-3 mb-3">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-mono text-cyan-400">192.168.1.104:8080</span>
              <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">CONNECTED</span>
            </div>
            <div class="h-28 bg-slate-950 rounded-lg border border-cyan-500/20 flex flex-col items-center justify-center relative">
              <i class="fa-solid fa-video text-cyan-400 text-2xl mb-1 animate-pulse"></i>
              <div class="text-[11px] text-slate-300 font-mono">Stream: 1080p @ 30fps</div>
              <div class="text-[10px] text-cyan-400 font-mono mt-1">Latency: 42ms | Bitrate: 4.2 Mbps</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <button class="bg-cyan-600/30 border border-cyan-500/40 text-cyan-200 py-1.5 rounded-lg font-medium text-[11px] text-center">Toggle Flash</button>
            <button class="bg-slate-800 border border-slate-700 text-slate-200 py-1.5 rounded-lg font-medium text-[11px] text-center">Switch Cam</button>
          </div>
        </div>
      `
    }
  },
  {
    id: "drain-bear",
    title: "Drain Bear - Plumbing Service Booking",
    category: "playstore",
    categoryLabel: "Play Store • On-Demand Services",
    shortDesc: "Plumbing service booking application for Las Vegas clients, with appointment scheduling and invoice management.",
    fullDesc: "Production application for a premier plumbing and drainage company in Las Vegas, NV. Clients can schedule emergency repairs, track technician arrival, view upfront quotes, and manage digital invoices.",
    playStore: "https://play.google.com/store",
    tags: ["Kotlin", "Android SDK", "MVVM", "REST APIs", "Invoicing", "Play Store"],
    highlights: [
      "Built streamlined booking flow supporting emergency same-day dispatching.",
      "Integrated PDF invoice generation and transaction history records.",
      "Utilized Retrofit with interceptors for robust token refresh and error handling.",
      "Maintained 99.8% crash-free sessions across diverse Android OS versions."
    ],
    accentColor: "from-blue-600 to-indigo-700"
  },
  {
    id: "wenue",
    title: "Wenue - Event & Service Booking",
    category: "playstore",
    categoryLabel: "Play Store • Event Booking",
    shortDesc: "Comprehensive event & service booking ecosystem for weddings, birthdays, catering, and home cleaning with ad placement.",
    fullDesc: "A multi-vertical marketplace connecting users with verified venues, catering services, decorators, and event cleaning providers. Includes vendor advertising tools and automated booking management.",
    playStore: "https://play.google.com/store",
    tags: ["Kotlin", "Jetpack Compose", "REST APIs", "Ad Integration", "Material 3"],
    highlights: [
      "Built multi-vendor catalog and categorized search with filtering filters.",
      "Integrated targeted in-app advertisement placement modules.",
      "Designed clean booking confirmation dialogs and calendar synchronization."
    ],
    accentColor: "from-rose-500 to-pink-600"
  },
  {
    id: "reago",
    title: "Reago - Local Delivery Management",
    category: "fintech",
    categoryLabel: "Logistics • Delivery",
    shortDesc: "Delivery management application for local businesses to optimize product delivery operations with live order tracking.",
    fullDesc: "Developed to help local merchants automate route delivery, streamline order handoffs, and give end customers live visibility into their package arrival status.",
    playStore: null,
    tags: ["Kotlin", "MVVM", "REST APIs", "Location Services", "Order Tracking"],
    highlights: [
      "Engineered driver background location tracking using Android Foreground Services.",
      "Built real-time status transitions (Order Placed -> Dispatched -> Out for Delivery -> Delivered).",
      "Created offline-first local cache with Room DB for uninterrupted delivery logs."
    ],
    accentColor: "from-teal-500 to-emerald-600"
  },
  {
    id: "real60-goomooz",
    title: "Real60 & Goomooz - Social Media Apps",
    category: "social",
    categoryLabel: "Play Store • Social Video",
    shortDesc: "Video and media social platforms with in-app video trimming, ad monetization, interactive feeds, and 60-post limits.",
    fullDesc: "Engaging social content platforms. Real60 features an exclusive 60-post-per-user concept for authentic moments, while Goomooz delivers algorithmic video feeds, interactive comment threads, and integrated ad monetization.",
    playStore: "https://play.google.com/store",
    tags: ["Kotlin", "Media3 / ExoPlayer", "Video Trimming", "AdMob", "Firebase"],
    highlights: [
      "Engineered native video trimming and compression before network uploads.",
      "Implemented smooth, low-latency video feed using ExoPlayer / Media3 cache.",
      "Integrated AdMob native and interstitial ads for seamless creator monetization."
    ],
    accentColor: "from-red-500 to-rose-600"
  },
  {
    id: "planlark",
    title: "Planlark - Social Hangouts",
    category: "social",
    categoryLabel: "Social • Coordination",
    shortDesc: "Interactive social hangout platform to organize, coordinate, and join outing plans with friends effortlessly.",
    fullDesc: "Designed to solve the group outing coordination headache. Enables friends to propose outings, vote on meeting spots, split bills, and sync shared schedules.",
    playStore: null,
    tags: ["Kotlin", "Jetpack Compose", "Firebase Firestore", "FCM Notifications"],
    highlights: [
      "Built live plan polling and RSVP synchronization with Firebase Firestore.",
      "Designed dynamic group activity cards and reminder notifications."
    ],
    accentColor: "from-violet-500 to-purple-600"
  },
  {
    id: "mfa-authenticator",
    title: "Multifactor OTP Authenticator",
    category: "social",
    categoryLabel: "Security • Utilities",
    shortDesc: "Time-based (TOTP) and HMAC-based (HOTP) two-factor authenticator app similar to Google Authenticator.",
    fullDesc: "A secure, offline-first 2FA authentication tool with encrypted key storage in Android Keystore, camera QR code enrollment, and biometric fingerprint unlock.",
    playStore: null,
    tags: ["Kotlin", "Android Keystore", "BiometricPrompt", "QR Scanner", "Crypto"],
    highlights: [
      "Hardware-backed encryption using Android Keystore System for token secrecy.",
      "Biometric authentication (fingerprint / face unlock) before revealing sensitive OTPs.",
      "RFC 6238 TOTP algorithm implementation with animated countdown timer progress bars."
    ],
    accentColor: "from-emerald-500 to-cyan-600"
  },
  {
    id: "face-detection",
    title: "Biometric Face Recognition & Detection",
    category: "realtime",
    categoryLabel: "AI & ML • Computer Vision",
    shortDesc: "Real-time biometric face detection and facial contour tracking utilizing Firebase ML Kit and CameraX.",
    fullDesc: "Computer vision application for Android that processes live camera stream frames, detecting multiple faces, tracking landmark contours (eyes, nose, mouth), and computing facial orientation angles in real time.",
    playStore: null,
    tags: ["Kotlin", "Firebase ML Kit", "CameraX ImageAnalysis", "GraphicOverlay"],
    highlights: [
      "Implemented real-time camera image analyzer pipeline with CameraX.",
      "Rendered dynamic facial landmark overlays using custom Compose canvas graphics.",
      "Achieved sub-50ms inference time without device thermal throttling."
    ],
    accentColor: "from-sky-500 to-indigo-600"
  },
  {
    id: "crooze-fitness",
    title: "Crooze - Health & Fitness Companion",
    category: "realtime",
    categoryLabel: "Health & Fitness • IoT",
    shortDesc: "Activity tracking and wellness companion with Google Fit API integration for real-time health metrics.",
    fullDesc: "Developed during internship at Smarty Pants Technologies. Focused on syncing user activity, step counts, active calorie burn, and distance tracking via Google Fit SDK with background sync.",
    playStore: null,
    tags: ["Kotlin", "Google Fit API", "OAuth 2.0", "SensorManager", "WorkManager"],
    highlights: [
      "Integrated Google Fit Recording & History APIs for accurate pedometer data.",
      "Implemented WorkManager periodic background sync tasks to preserve battery life."
    ],
    accentColor: "from-green-500 to-teal-500"
  }
];

// Medium Technical Articles Data
const articles = [
  {
    title: "Alipay Integration Using Stripe in Android: A Comprehensive Guide",
    url: "https://medium.com/@abhishekgupta8432/alipay-integration-using-stripe-in-android-a-comprehensive-guide-3c60d85a9541",
    tag: "FinTech & Payments",
    readTime: "6 min read",
    date: "Technical Guide",
    summary: "Step-by-step implementation guide to accept Alipay payments in Android apps using Stripe PaymentSheet and backend client secrets.",
    icon: "fa-solid fa-credit-card"
  },
  {
    title: "Transitioning from Firebase Dynamic Links to AppsFlyer: A Comprehensive Guide",
    url: "https://medium.com/@abhishekgupta8432/transitioning-from-firebase-dynamic-links-to-appsflyer-a-comprehensive-guide-e60e7eea7292",
    tag: "Deep Linking & Attribution",
    readTime: "7 min read",
    date: "Architecture",
    summary: "Complete migration strategy and code examples for replacing deprecated Firebase Dynamic Links with AppsFlyer OneLink SDK in production apps.",
    icon: "fa-solid fa-link"
  },
  {
    title: "Android Device-to-Device Camera Streaming Through Wi-Fi Network",
    url: "https://medium.com/@abhishekgupta8432/android-device-to-device-camera-streaming-through-wi-fi-network-5c8de12bc571",
    tag: "Socket Programming",
    readTime: "8 min read",
    date: "Networking & Sockets",
    summary: "How to stream high-performance camera video buffers across Android devices over local Wi-Fi utilizing raw TCP/UDP socket connections.",
    icon: "fa-solid fa-tower-broadcast"
  },
  {
    title: "Paypal Integration in Android: A Step-by-Step Guide using Web Payments",
    url: "https://medium.com/@abhishekgupta8432/paypal-integration-in-android-a-step-by-step-guide-using-web-payments-5db696637c88",
    tag: "Payment Gateways",
    readTime: "5 min read",
    date: "FinTech",
    summary: "A practical developer guide to implementing PayPal web payment flows and return URL handling smoothly in modern Android applications.",
    icon: "fa-brands fa-paypal"
  }
];

// Sample Clean Architecture Kotlin Snippets
const codeSnippets = {
  viewModel: `// UI State & ViewModel with StateFlow in Kotlin
@HiltViewModel
class CarnivalCheckoutViewModel @Inject constructor(
    private val paymentRepository: PaymentRepository,
    private val savedStateHandle: SavedStateHandle
) : ViewModel() {

    private val _uiState = MutableStateFlow<CheckoutUiState>(CheckoutUiState.Idle)
    val uiState: StateFlow<CheckoutUiState> = _uiState.asStateFlow()

    fun initiateStripePayment(ticketId: String, amount: Double) {
        viewModelScope.launch {
            _uiState.value = CheckoutUiState.Loading
            paymentRepository.createPaymentIntent(ticketId, amount)
                .onSuccess { clientSecret ->
                    _uiState.value = CheckoutUiState.ReadyForPayment(clientSecret)
                }
                .onFailure { error ->
                    _uiState.value = CheckoutUiState.Error(error.localizedMessage ?: "Payment failed")
                }
        }
    }
}`,
  compose: `// Modern Material 3 Jetpack Compose UI Component
@Composable
fun EventTicketCard(
    event: CarnivalEvent,
    onBookClick: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    ElevatedCard(
        modifier = modifier
            .fillMaxWidth()
            .padding(16.dp),
        colors = CardDefaults.elevatedCardColors(
            containerColor = MaterialTheme.colorScheme.surfaceVariant
        ),
        shape = RoundedCornerShape(20.dp)
    ) {
        Column(modifier = Modifier.padding(20.dp)) {
            Text(
                text = event.title,
                style = MaterialTheme.typography.headlineSmall,
                color = MaterialTheme.colorScheme.onSurface
            )
            Spacer(modifier = Modifier.height(8.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "$\${event.ticketPrice}",
                    style = MaterialTheme.typography.titleLarge,
                    color = MaterialTheme.colorScheme.primary
                )
                Button(
                    onClick = { onBookClick(event.id) },
                    colors = ButtonDefaults.buttonColors(
                        containerColor = Color(0xFF3DDC84) // Android Green
                    )
                ) {
                    Text("Instant Checkout", color = Color.Black)
                }
            }
        }
    }
}`,
  socket: `// Low-Latency Camera Wi-Fi Socket Streamer
class SocketStreamManager(private val port: Int = 8080) {
    private var serverSocket: ServerSocket? = null

    suspend fun startBroadcasting(frameFlow: Flow<ByteArray>) = withContext(Dispatchers.IO) {
        serverSocket = ServerSocket(port)
        while (isActive) {
            val client = serverSocket?.accept() ?: break
            launch {
                client.use { socket ->
                    val outputStream = DataOutputStream(socket.getOutputStream())
                    frameFlow.collect { frameBytes ->
                        outputStream.writeInt(frameBytes.size)
                        outputStream.write(frameBytes)
                        outputStream.flush()
                    }
                }
            }
        }
    }
}`
};

// Initialize DOM
document.addEventListener("DOMContentLoaded", () => {
  renderProjects("all");
  renderArticles();
  setupPhoneSimulator();
  setupCodeTabs();
  setupEventListeners();
  updateTime();
  setInterval(updateTime, 1000);
  setupScrollReveal();
  animateNumbers();
});

// Scroll Reveal with IntersectionObserver
function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal-init");
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

// Dynamic Counter Animation
function animateNumbers() {
  const statCounters = document.querySelectorAll(".stat-counter");
  statCounters.forEach(el => {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;

    let current = 0;
    const duration = 1200;
    const stepTime = Math.max(Math.floor(duration / target), 35);
    const timer = setInterval(() => {
      current += 1;
      el.textContent = current + suffix;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, stepTime);
  });
}

// Render Projects List
function renderProjects(filter = "all") {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  const filtered = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);

  container.innerHTML = filtered.map(p => `
    <div class="glow-card bg-slate-900/90 rounded-2xl p-6 flex flex-col justify-between border border-slate-800 transition-all duration-300">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            ${p.categoryLabel}
          </span>
          ${p.playStore ? `
            <a href="${p.playStore}" target="_blank" rel="noopener noreferrer" class="text-xs text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
              <i class="fa-brands fa-google-play text-emerald-400"></i> Play Store
            </a>
          ` : p.mediumArticle ? `
            <a href="${p.mediumArticle}" target="_blank" rel="noopener noreferrer" class="text-xs text-slate-400 hover:text-purple-400 transition-colors flex items-center gap-1">
              <i class="fa-brands fa-medium text-purple-400"></i> Article
            </a>
          ` : ''}
        </div>

        <h3 class="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
          ${p.title}
        </h3>

        <p class="text-slate-400 text-sm leading-relaxed mb-4">
          ${p.shortDesc}
        </p>

        <div class="flex flex-wrap gap-1.5 mb-6">
          ${p.tags.map(t => `
            <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
              ${t}
            </span>
          `).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
        <button onclick="openProjectModal('${p.id}')" class="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors">
          <span>View Architecture & Details</span>
          <i class="fa-solid fa-arrow-right text-[10px]"></i>
        </button>

        ${p.mediumArticle ? `
          <a href="${p.mediumArticle}" target="_blank" rel="noopener noreferrer" class="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1" title="Read Technical Deep Dive on Medium">
            <i class="fa-brands fa-medium"></i> Read Guide
          </a>
        ` : ''}
      </div>
    </div>
  `).join('');
}

// Render Articles
function renderArticles() {
  const container = document.getElementById("articles-grid");
  if (!container) return;

  container.innerHTML = articles.map(art => `
    <a href="${art.url}" target="_blank" rel="noopener noreferrer" class="glow-card-purple bg-slate-900/90 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between group transition-all duration-300">
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-semibold px-2.5 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
            ${art.tag}
          </span>
          <span class="text-xs text-slate-500 font-mono">${art.readTime}</span>
        </div>

        <div class="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <i class="${art.icon} text-lg"></i>
        </div>

        <h4 class="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors leading-snug">
          ${art.title}
        </h4>

        <p class="text-slate-400 text-sm leading-relaxed mb-4">
          ${art.summary}
        </p>
      </div>

      <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-purple-400">
        <span class="flex items-center gap-1.5">
          <i class="fa-brands fa-medium text-sm"></i>
          Read on Medium
        </span>
        <i class="fa-solid fa-arrow-up-right-from-square text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
      </div>
    </a>
  `).join('');
}

// Phone Simulator Setup
let activePhoneApp = "fete-finder";

function setupPhoneSimulator() {
  const appTabs = document.querySelectorAll(".phone-tab-btn");
  appTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const appId = btn.getAttribute("data-app");
      switchPhoneApp(appId);
      
      appTabs.forEach(b => {
        b.classList.remove("bg-emerald-500/20", "text-emerald-300", "border-emerald-500/40");
        b.classList.add("bg-slate-800/60", "text-slate-400", "border-slate-700");
      });
      btn.classList.add("bg-emerald-500/20", "text-emerald-300", "border-emerald-500/40");
      btn.classList.remove("bg-slate-800/60", "text-slate-400", "border-slate-700");
    });
  });

  switchPhoneApp("fete-finder");
}

function switchPhoneApp(appId) {
  const project = projects.find(p => p.id === appId && p.phonePreview);
  if (!project || !project.phonePreview) return;

  const titleEl = document.getElementById("phone-app-name");
  const contentEl = document.getElementById("phone-screen-body");
  const headerEl = document.getElementById("phone-app-header");

  if (titleEl) titleEl.innerText = project.phonePreview.appName;
  if (headerEl) {
    headerEl.className = `p-3 flex items-center justify-between border-b border-slate-800 backdrop-blur-md sticky top-0 z-20 ${project.phonePreview.headerBg}`;
  }
  if (contentEl) {
    contentEl.style.opacity = "0";
    contentEl.classList.remove("phone-screen-fade");
    setTimeout(() => {
      contentEl.innerHTML = project.phonePreview.content;
      contentEl.style.opacity = "1";
      contentEl.classList.add("phone-screen-fade");
    }, 120);
  }
}

// Code Tabs Switcher
function setupCodeTabs() {
  const tabs = document.querySelectorAll(".code-tab-btn");
  const codeBox = document.getElementById("code-display");
  if (!codeBox) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-snippet");
      if (codeSnippets[target]) {
        codeBox.textContent = codeSnippets[target];
      }

      tabs.forEach(t => {
        t.classList.remove("text-emerald-400", "border-emerald-400", "bg-slate-800/80");
        t.classList.add("text-slate-400", "border-transparent");
      });
      tab.classList.add("text-emerald-400", "border-emerald-400", "bg-slate-800/80");
      tab.classList.remove("text-slate-400", "border-transparent");
    });
  });

  if (codeSnippets.viewModel) {
    codeBox.textContent = codeSnippets.viewModel;
  }
}

// Live Time in Phone Status Bar
function updateTime() {
  const timeEl = document.getElementById("phone-clock");
  if (!timeEl) return;
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  timeEl.innerText = `${hours}:${minutes}`;
}

// Modal Handlers
window.openProjectModal = function(projectId) {
  const project = projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-body");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="mb-4">
      <span class="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        ${project.categoryLabel}
      </span>
      <h2 class="text-2xl font-black text-white mt-2">${project.title}</h2>
      <p class="text-slate-300 text-sm mt-2 leading-relaxed">${project.fullDesc}</p>
    </div>

    <div class="mb-5">
      <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">Key Technical Achievements</h4>
      <ul class="space-y-2 text-sm text-slate-300">
        ${project.highlights.map(h => `
          <li class="flex items-start gap-2.5">
            <i class="fa-solid fa-circle-check text-emerald-400 text-xs mt-1"></i>
            <span>${h}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <div class="mb-6">
      <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">Stack & Technologies</h4>
      <div class="flex flex-wrap gap-1.5">
        ${project.tags.map(t => `
          <span class="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-slate-200 border border-slate-700">
            ${t}
          </span>
        `).join('')}
      </div>
    </div>

    <div class="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
      ${project.playStore ? `
        <a href="${project.playStore}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-colors">
          <i class="fa-brands fa-google-play"></i>
          <span>View on Google Play</span>
        </a>
      ` : ''}

      ${project.mediumArticle ? `
        <a href="${project.mediumArticle}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 transition-colors">
          <i class="fa-brands fa-medium"></i>
          <span>Read Technical Article</span>
        </a>
      ` : ''}

      <a href="mailto:abhishekgupta8432@gmail.com?subject=Inquiry regarding ${encodeURIComponent(project.title)}" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs flex items-center gap-2 transition-colors">
        <i class="fa-solid fa-envelope"></i>
        <span>Discuss Architecture</span>
      </a>
    </div>
  `;

  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0");
  }, 10);
};

window.closeProjectModal = function() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.add("opacity-0");
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 200);
};

// Copy to Clipboard utility
window.copyToClipboard = function(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied ${label} to clipboard!`);
  }).catch(() => {
    showToast(`Could not copy automatically. Contact: ${text}`);
  });
};

function showToast(message) {
  let toast = document.getElementById("toast-notification");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-notification";
    toast.className = "fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500/50 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 transition-all transform translate-y-10 opacity-0 pointer-events-none";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check text-emerald-400 text-base"></i>
    <span class="text-sm font-medium">${message}</span>
  `;
  toast.classList.remove("translate-y-10", "opacity-0", "pointer-events-none");
  setTimeout(() => {
    toast.classList.add("translate-y-10", "opacity-0", "pointer-events-none");
  }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
  // Filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      renderProjects(filter);

      filterBtns.forEach(b => {
        b.classList.remove("bg-emerald-500", "text-slate-950", "font-bold");
        b.classList.add("bg-slate-800/80", "text-slate-300", "hover:bg-slate-700");
      });
      btn.classList.add("bg-emerald-500", "text-slate-950", "font-bold");
      btn.classList.remove("bg-slate-800/80", "text-slate-300", "hover:bg-slate-700");
    });
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
    });

    document.querySelectorAll(".mobile-nav-link").forEach(link => {
      link.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
      });
    });
  }

  // Contact form submission simulator
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name")?.value || "Friend";
      showToast(`Thank you ${name}! Opening mail client...`);
      const subject = encodeURIComponent("Portfolio Inquiry from " + name);
      const msg = encodeURIComponent(document.getElementById("contact-message")?.value || "");
      window.location.href = `mailto:abhishekgupta8432@gmail.com?subject=${subject}&body=${msg}`;
    });
  }

  // Close modal when clicking outside
  const modal = document.getElementById("project-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        window.closeProjectModal();
      }
    });
  }
}
