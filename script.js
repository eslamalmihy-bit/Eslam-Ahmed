// ======================================================
// إعداد الخلفية الترحيبية والتخزين المشترك بين كل الشبكات
// ======================================================
const HERO_BG_IMAGE = "تنزيل (2).jpg";

// ضع هنا رابط قاعدة بيانات حقيقية نشطة تقبل القراءة والكتابة (مثال Firebase Realtime Database)
// مثال: "https://اسم-مشروعك-default-rtdb.firebaseio.com"
const DEFAULT_CLOUD_DB_URL = "";

const welcomeMessages = [
    "أهلاً بيك يا صاحبي! اختار إنت بتحب إيه الأول، ابعت اللينك لصحابك، وشوف مين عارفك بجد.",
    "تحدي الـ 10 أسئلة جاهز: اعمل لينكك الخاص وخلّي صحابك يختبروا نفسهم.",
    "تابع من خانة مين دخل ودرجته كام كل واحد دخل عندك وجاب كام من أي شبكة."
];

const questions = [
    {
        question: "1. ما هو الشراب المفضل لديك؟",
        options: [
            {
                label: "شاي",
                image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQbJjmh6G6CKiLExhLSkoJsNSXYwIKGDkKXtbygnoBLg3ptiD-G-4ku0P_Z3AytHRCbyMDaqlv1rMue1r4"
            },
            {
                label: "قهوة",
                image: "https://vid.alarabiya.net/images/2016/06/15/b75291b7-a50b-46f9-b450-88e8746377b2/b75291b7-a50b-46f9-b450-88e8746377b2.jpg?crop=4:3&width=1200"
            },
            {
                label: "عصير",
                image: "https://www.dietcafe.com.qa/wp-content/uploads/2021/08/Fresh-Orange-juice-scaled.jpg"
            },
            {
                label: "مشروبات غازية",
                image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQn1SAMQHO5xcxbmALaaMEbxyRdYjc6DiiBFQwyVHWnKgZsvA5ocjv3wqO-LZbQxGtEmTW6DyY7aABYsVw"
            }
        ]
    },
    {
        question: "2. ماذا تستخدم أكثر؟",
        options: [
            {
                label: "تيك توك",
                image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQ8eMrfGqRPl7bAFztOlpo3hJrz9L2W76gn7AJBbqCj04ldFLgULpG_A219G7gClcGhtKEzo8s9pb4AwqQ"
            },
            {
                label: "سناب شات",
                image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSxlDNVSvMwFjDqxHPbSnwZxlSMz4kpDTtn2toDW98Jmk72Xrze9lDJ0kFF2o_2SZk_DGfiqPVP8QNO27M"
            },
            {
                label: "واتساب",
                image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTtozRulgwMiIlJI508Is5qvJ3gWQMYThO2zAmdOCjnz5F4jRde8xMqZbxqvVri3x46JBZFFrEu66YK3aY"
            },
            {
                label: "إنستجرام",
                image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSqDWvaUnA0GhaqyWwMElU5N2lfnjhvuzSRAVf228VH9mMz02MyfmuRMnQ6Sexl4dYsRfE-vEO8qAHE_so"
            }
        ]
    },
    {
        question: "3. ماذا تحب أن تفعل في وقت فراغك؟",
        options: [
            {
                label: "بنام",
                image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRdKtxF_NKwXZwBPjcFnnsWwEVwtetgmCsiZYutQd1U3Es0EknvVUKRYvBcnKTaOugp88GH1vCbXr7pq5U"
            },
            {
                label: "باكل",
                image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQJQGVFQfnSO9ANESPK77l4MK-YUoPF9qiD2X1GHBditCKmHwjGlFXmAPJok-0R-Z0CTS9uE_iqjIcY3BI"
            },
            {
                label: "بستخدم الهاتف",
                image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQZ0TOfmVX8nsY-G8k2jxVhkecY6Hpk6d0BBbAp0c--ppRXldXqMl3Cu0T5hoUXyThKCf8kbskizNv6KOo"
            },
            {
                label: "بذاكر",
                image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcT1XtrJWIPtFkvTD7-ULMWsyERm5wSnxuHxc4gpF3x5ezwI7LaTrMKrZB_ajZEUzgEJE7bg2SZjL4LlEHo"
            }
        ]
    },
    {
        question: "4. إيه أكتر وقت في اليوم بتكون فايق فيه؟",
        options: [
            { label: "الصباح بدري" },
            { label: "العصر" },
            { label: "بالليل المتأخر" },
            { label: "طول اليوم عادي" }
        ]
    },
    {
        question: "5. لو هتخرج خروجة سريعة هتختار إيه؟",
        options: [
            { label: "كافيه هادي" },
            { label: "مطعم أكل" },
            { label: "تمشية في مكان مفتوح" },
            { label: "قاعدة في البيت" }
        ]
    },
    {
        question: "6. إيه أكتر حاجة بتنرفزك بسرعة؟",
        options: [
            { label: "التأخير" },
            { label: "اللف والدوران" },
            { label: "الإزعاج" },
            { label: "البطء في الرد" }
        ]
    },
    {
        question: "7. بتحب تسمع أو تتفرج على إيه أكتر؟",
        options: [
            { label: "أفلام ومسلسلات" },
            { label: "مقاطع قصيرة وبودكاست" },
            { label: "موسيقى وأغاني" },
            { label: "فيديوهات تقنية وتعليمية" }
        ]
    },
    {
        question: "8. لما تكون مشغول أو مضغوط بتعمل إيه؟",
        options: [
            { label: "بفصل وأسكت شوية" },
            { label: "بحكي لحد قريب" },
            { label: "بشتغل أكتر عشان أخلص" },
            { label: "بخرج أغير جو" }
        ]
    },
    {
        question: "9. إيه أكتر فصل في السنة بتحبه؟",
        options: [
            { label: "الصيف" },
            { label: "الشتاء" },
            { label: "الربيع" },
            { label: "الخريف" }
        ]
    },
    {
        question: "10. لو كسبت رحلة مفاجأة هتختار مين يطلع معاك؟",
        options: [
            { label: "أقرب أصحابي" },
            { label: "العيلة" },
            { label: "أسافر لوحدي" },
            { label: "مجموعة صحاب كاملة" }
        ]
    }
];

let mode = "create";
let currentChallengeId = "";
let creatorName = "";
let friendName = "";
let targetAnswers = [];
let pickedAnswers = [];
let currentQuestionIndex = 0;
let selectedOptionIndex = null;
let generatedLink = "";
let friendScore = 0;
let friendReview = [];
let lastCloudError = "";

const heroBg = document.getElementById("hero-bg");
const welcomeRotator = document.getElementById("welcome-rotator");
const menuToggleBtn = document.getElementById("menu-toggle-btn");
const closeDrawerBtn = document.getElementById("close-drawer-btn");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const sideDrawer = document.getElementById("side-drawer");
const themeDarkBtn = document.getElementById("theme-dark-btn");
const themeLightBtn = document.getElementById("theme-light-btn");

const navHomeBtn = document.getElementById("nav-home-btn");
const navCreateBtn = document.getElementById("nav-create-btn");
const navParticipantsBtn = document.getElementById("nav-participants-btn");

const welcomeScreen = document.getElementById("welcome-screen");
const createScreen = document.getElementById("create-screen");
const quizScreen = document.getElementById("quiz-screen");
const shareLinkScreen = document.getElementById("share-link-screen");
const friendIntroScreen = document.getElementById("friend-intro-screen");
const friendResultScreen = document.getElementById("friend-result-screen");
const participantsScreen = document.getElementById("participants-screen");

const goCreateBtn = document.getElementById("go-create-btn");
const goParticipantsBtn = document.getElementById("go-participants-btn");

const creatorNameInput = document.getElementById("creator-name-input");
const startCreateBtn = document.getElementById("start-create-btn");

const modePill = document.getElementById("mode-pill");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const optionsList = document.getElementById("options-list");
const nextQuestionBtn = document.getElementById("next-question-btn");

const challengeLinkInput = document.getElementById("challenge-link-input");
const copyLinkBtn = document.getElementById("copy-link-btn");
const sendLinkWaBtn = document.getElementById("send-link-wa-btn");
const openParticipantsFromShare = document.getElementById("open-participants-from-share");
const newChallengeBtn = document.getElementById("new-challenge-btn");

const friendWelcomeTitle = document.getElementById("friend-welcome-title");
const friendWelcomeDesc = document.getElementById("friend-welcome-desc");
const friendNameInput = document.getElementById("friend-name-input");
const startFriendQuizBtn = document.getElementById("start-friend-quiz-btn");

const friendResultTitle = document.getElementById("friend-result-title");
const friendResultMsg = document.getElementById("friend-result-msg");
const friendScoreText = document.getElementById("friend-score-text");
const friendReviewList = document.getElementById("friend-review-list");
const makeMyOwnBtn = document.getElementById("make-my-own-btn");
const sendResultWaBtn = document.getElementById("send-result-wa-btn");

const participantsTitle = document.getElementById("participants-title");
const participantsSubtitle = document.getElementById("participants-subtitle");
const participantsList = document.getElementById("participants-list");
const refreshParticipantsBtn = document.getElementById("refresh-participants-btn");
const createFromParticipantsBtn = document.getElementById("create-from-participants-btn");

function getActiveCloudUrl() {
    try {
        const saved = localStorage.getItem("qad_eih_cloud_url");
        if (saved && saved.trim() !== "") {
            return saved.trim().replace(/\/+$/, "");
        }
    } catch (e) {}
    return (DEFAULT_CLOUD_DB_URL || "").trim().replace(/\/+$/, "");
}

function setHeroBackground() {
    if (heroBg && HERO_BG_IMAGE) {
        heroBg.style.backgroundImage = `url("${HERO_BG_IMAGE}")`;
    }
}

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("theme-light", isLight);
    document.body.classList.toggle("theme-dark", !isLight);
    if (themeLightBtn) themeLightBtn.classList.toggle("active", isLight);
    if (themeDarkBtn) themeDarkBtn.classList.toggle("active", !isLight);
    try {
        localStorage.setItem("qad_eih_theme", isLight ? "light" : "dark");
    } catch (e) {}
}

function toggleDrawer(open) {
    if (!sideDrawer || !menuToggleBtn || !drawerBackdrop) return;
    sideDrawer.classList.toggle("open", open);
    sideDrawer.setAttribute("aria-hidden", String(!open));
    menuToggleBtn.setAttribute("aria-expanded", String(open));
    drawerBackdrop.classList.toggle("hidden", !open);
}

function hideAllScreens() {
    [
        welcomeScreen,
        createScreen,
        quizScreen,
        shareLinkScreen,
        friendIntroScreen,
        friendResultScreen,
        participantsScreen
    ].forEach(el => {
        if (el) el.classList.add("hidden");
    });
}

function showScreen(screenEl) {
    if (!screenEl) return;
    hideAllScreens();
    screenEl.classList.remove("hidden");
    toggleDrawer(false);
}

function generateChallengeId() {
    return "ch_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
}

function getLocalStore(challengeId) {
    try {
        const raw = localStorage.getItem("qad_eih_ch_" + challengeId);
        return raw ? JSON.parse(raw) : { ownerName: "", entries: [] };
    } catch (e) {
        return { ownerName: "", entries: [] };
    }
}

function saveLocalStore(challengeId, storeObj) {
    try {
        localStorage.setItem("qad_eih_ch_" + challengeId, JSON.stringify(storeObj));
    } catch (e) {}
}

function mergeEntries(cloudList, localList) {
    const map = new Map();
    [...(cloudList || []), ...(localList || [])].forEach(item => {
        if (!item) return;
        const key = item.entryId || `${item.name || ""}_${item.score ?? ""}_${item.timestamp || 0}`;
        if (!map.has(key)) {
            map.set(key, item);
        }
    });
    return Array.from(map.values()).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
}

async function pushOwnerToCloud(challengeId, ownerName) {
    const cloudUrl = getActiveCloudUrl();
    if (!cloudUrl || !challengeId) return;
    try {
        const res = await fetch(`${cloudUrl}/challenges/${encodeURIComponent(challengeId)}/ownerName.json`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(ownerName || "")
        });
        if (!res.ok) {
            lastCloudError = `HTTP ${res.status}`;
        } else {
            lastCloudError = "";
        }
    } catch (e) {
        lastCloudError = "network";
    }
}

async function pushEntryToCloud(challengeId, ownerName, entryObj) {
    const cloudUrl = getActiveCloudUrl();
    if (!cloudUrl || !challengeId) return false;
    try {
        await pushOwnerToCloud(challengeId, ownerName);
        const res = await fetch(`${cloudUrl}/challenges/${encodeURIComponent(challengeId)}/entries.json`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(entryObj)
        });
        if (!res.ok) {
            lastCloudError = `HTTP ${res.status}`;
            return false;
        }
        lastCloudError = "";
        return true;
    } catch (e) {
        lastCloudError = "network";
        return false;
    }
}

async function pullChallengeFromCloud(challengeId) {
    const cloudUrl = getActiveCloudUrl();
    if (!cloudUrl || !challengeId) return null;
    try {
        const res = await fetch(`${cloudUrl}/challenges/${encodeURIComponent(challengeId)}.json?t=${Date.now()}`, {
            cache: "no-store"
        });
        if (!res.ok) {
            lastCloudError = `HTTP ${res.status}`;
            return null;
        }
        lastCloudError = "";
        const data = await res.json();
        if (!data || typeof data !== "object") {
            return { ownerName: "", entries: [] };
        }

        const entries = data.entries && typeof data.entries === "object"
            ? Object.values(data.entries)
            : [];

        return {
            ownerName: data.ownerName || "",
            entries
        };
    } catch (e) {
        lastCloudError = "network";
        return null;
    }
}

async function registerChallenge(challengeId, ownerName) {
    const localStore = getLocalStore(challengeId);
    localStore.ownerName = ownerName || localStore.ownerName || "";
    saveLocalStore(challengeId, localStore);
    await pushOwnerToCloud(challengeId, localStore.ownerName);
}

async function saveFriendResult(challengeId, ownerName, entryData) {
    const entryObj = {
        ...entryData,
        entryId: "ent_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        timestamp: Date.now()
    };

    const localStore = getLocalStore(challengeId);
    localStore.ownerName = ownerName || localStore.ownerName || "";
    localStore.entries = mergeEntries([entryObj], localStore.entries);
    saveLocalStore(challengeId, localStore);

    await pushEntryToCloud(challengeId, localStore.ownerName, entryObj);
}

async function loadParticipantsData(challengeId) {
    const localStore = getLocalStore(challengeId);
    const cloudData = await pullChallengeFromCloud(challengeId);

    if (cloudData) {
        const mergedEntries = mergeEntries(cloudData.entries, localStore.entries);
        const ownerName = cloudData.ownerName || localStore.ownerName || creatorName || "";
        saveLocalStore(challengeId, { ownerName, entries: mergedEntries });
        return { ownerName, entries: mergedEntries, cloudConnected: true };
    }

    return {
        ownerName: localStore.ownerName || creatorName || "",
        entries: mergeEntries([], localStore.entries),
        cloudConnected: false
    };
}

async function renderParticipantsBoard() {
    let lastId = "";
    try {
        lastId = localStorage.getItem("qad_eih_last_ch") || "";
    } catch (e) {}

    const targetId = currentChallengeId || lastId;
    participantsList.innerHTML = `<p class="hint">جاري التحديث...</p>`;

    if (!targetId) {
        participantsTitle.textContent = "مين دخل ودرجته كام";
        participantsSubtitle.textContent = "";
        participantsList.innerHTML = `<div class="review-item">لم يدخل أحد حتى الآن.</div>`;
        return;
    }

    const data = await loadParticipantsData(targetId);

    participantsTitle.textContent = data.ownerName
        ? `مين دخل في اختبار ${data.ownerName}`
        : "مين دخل ودرجته كام";
    participantsSubtitle.textContent = data.entries.length
        ? `عدد الأشخاص اللي دخلوا: ${data.entries.length}`
        : "";

    if (!data.entries.length) {
        participantsList.innerHTML = `<div class="review-item">لم يدخل أحد حتى الآن.</div>`;
        return;
    }

    participantsList.innerHTML = "";
    data.entries.forEach(item => {
        const row = document.createElement("div");
        row.className = "participant-row";
        row.innerHTML = `
            <div>
                <div class="participant-name">${item.name}</div>
                <div class="hint" style="margin-bottom:0;font-size:12px;">${item.timeLabel || ""}</div>
            </div>
            <span class="participant-score">${item.score} / ${item.total}</span>
        `;
        participantsList.appendChild(row);
    });
}

function encodeChallenge(id, name, answersArray) {
    const payload = JSON.stringify({ id, n: name, a: answersArray });
    const bytes = new TextEncoder().encode(payload);
    let binary = "";
    bytes.forEach(b => {
        binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeChallenge(encoded) {
    try {
        const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        const jsonStr = new TextDecoder().decode(bytes);
        const parsed = JSON.parse(jsonStr);
        if (
            parsed &&
            typeof parsed.n === "string" &&
            Array.isArray(parsed.a) &&
            parsed.a.length === questions.length
        ) {
            return {
                id: typeof parsed.id === "string" && parsed.id ? parsed.id : "legacy_ch",
                n: parsed.n,
                a: parsed.a
            };
        }
        return null;
    } catch (e) {
        return null;
    }
}

function buildShareUrl(id, name, answersArray) {
    const token = encodeChallenge(id, name, answersArray);
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    return `${baseUrl}#c=${token}`;
}

function beginQuizFlow(selectedMode) {
    mode = selectedMode;
    currentQuestionIndex = 0;
    selectedOptionIndex = null;
    pickedAnswers = [];

    showScreen(quizScreen);
    modePill.textContent = mode === "create"
        ? `اختيارات ${creatorName}`
        : `اختبار ${creatorName}`;

    renderQuestion();
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    selectedOptionIndex = null;
    nextQuestionBtn.disabled = true;
    nextQuestionBtn.textContent = currentQuestionIndex === questions.length - 1
        ? (mode === "create" ? "إنشاء اللينك" : "عرض النتيجة")
        : "السؤال التالي";

    progressText.textContent = `سؤال ${currentQuestionIndex + 1} من ${questions.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
    questionTitle.textContent = q.question;

    optionsList.innerHTML = "";

    q.options.forEach((opt, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "option-card";

        if (opt.image) {
            const img = document.createElement("img");
            img.src = opt.image;
            img.alt = opt.label;
            card.appendChild(img);
        }

        const label = document.createElement("span");
        label.className = "option-label";
        label.textContent = opt.label;
        card.appendChild(label);

        card.addEventListener("click", () => {
            document.querySelectorAll(".option-card").forEach(el => el.classList.remove("selected"));
            card.classList.add("selected");
            selectedOptionIndex = idx;
            nextQuestionBtn.disabled = false;
        });

        optionsList.appendChild(card);
    });
}

if (menuToggleBtn) menuToggleBtn.addEventListener("click", () => toggleDrawer(true));
if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", () => toggleDrawer(false));
if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

if (themeDarkBtn) themeDarkBtn.addEventListener("click", () => applyTheme("dark"));
if (themeLightBtn) themeLightBtn.addEventListener("click", () => applyTheme("light"));

if (navHomeBtn) navHomeBtn.addEventListener("click", () => showScreen(welcomeScreen));
if (navCreateBtn) navCreateBtn.addEventListener("click", () => showScreen(createScreen));
if (navParticipantsBtn) {
    navParticipantsBtn.addEventListener("click", async () => {
        showScreen(participantsScreen);
        await renderParticipantsBoard();
    });
}

document.querySelectorAll(".back-welcome-btn").forEach(btn => {
    btn.addEventListener("click", () => showScreen(welcomeScreen));
});

if (goCreateBtn) goCreateBtn.addEventListener("click", () => showScreen(createScreen));
if (goParticipantsBtn) {
    goParticipantsBtn.addEventListener("click", async () => {
        showScreen(participantsScreen);
        await renderParticipantsBoard();
    });
}

if (startCreateBtn) {
    startCreateBtn.addEventListener("click", async () => {
        const enteredName = creatorNameInput ? creatorNameInput.value.trim() : "";
        if (!enteredName) {
            alert("من فضلك اكتب اسمك الأول.");
            return;
        }

        creatorName = enteredName;
        currentChallengeId = generateChallengeId();
        try {
            localStorage.setItem("qad_eih_last_ch", currentChallengeId);
        } catch (e) {}

        await registerChallenge(currentChallengeId, creatorName);
        beginQuizFlow("create");
    });
}

if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener("click", async () => {
        if (selectedOptionIndex === null) return;

        pickedAnswers.push(selectedOptionIndex);
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            renderQuestion();
        } else if (mode === "create") {
            await registerChallenge(currentChallengeId, creatorName);
            generatedLink = buildShareUrl(currentChallengeId, creatorName, pickedAnswers);
            if (challengeLinkInput) challengeLinkInput.value = generatedLink;
            showScreen(shareLinkScreen);
        } else {
            await evaluateFriendQuiz();
        }
    });
}

if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(generatedLink);
            copyLinkBtn.textContent = "تم النسخ";
            setTimeout(() => {
                copyLinkBtn.textContent = "نسخ اللينك";
            }, 1800);
        } catch (e) {
            if (challengeLinkInput) {
                challengeLinkInput.select();
                document.execCommand("copy");
            }
        }
    });
}

if (sendLinkWaBtn) {
    sendLinkWaBtn.addEventListener("click", () => {
        const text = `جرب تختبر نفسك وتشوف قد إيه تعرفني في موقع "قد إيه تعرفني":\n${generatedLink}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    });
}

if (openParticipantsFromShare) {
    openParticipantsFromShare.addEventListener("click", async () => {
        showScreen(participantsScreen);
        await renderParticipantsBoard();
    });
}

if (newChallengeBtn) {
    newChallengeBtn.addEventListener("click", () => {
        window.location.hash = "";
        if (creatorNameInput) creatorNameInput.value = "";
        showScreen(createScreen);
    });
}

if (startFriendQuizBtn) {
    startFriendQuizBtn.addEventListener("click", () => {
        const entered = friendNameInput ? friendNameInput.value.trim() : "";
        if (!entered) {
            alert("من فضلك اكتب اسمك الأول.");
            return;
        }
        friendName = entered;
        beginQuizFlow("guess");
    });
}

async function evaluateFriendQuiz() {
    friendScore = 0;
    friendReview = [];

    questions.forEach((q, idx) => {
        const chosenIdx = pickedAnswers[idx];
        const expectedIdx = targetAnswers[idx];
        const isCorrect = chosenIdx === expectedIdx;

        if (isCorrect) {
            friendScore++;
        }

        friendReview.push({
            question: q.question,
            chosenLabel: q.options[chosenIdx].label,
            expectedLabel: q.options[expectedIdx].label,
            isCorrect
        });
    });

    const nowTime = new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
    await saveFriendResult(currentChallengeId, creatorName, {
        name: friendName,
        score: friendScore,
        total: questions.length,
        timeLabel: nowTime
    });

    showScreen(friendResultScreen);

    if (friendResultTitle) friendResultTitle.textContent = `نتيجة ${friendName} في اختبار ${creatorName}`;
    if (friendScoreText) friendScoreText.textContent = `${friendScore} / ${questions.length}`;

    if (friendResultMsg) {
        if (friendScore >= 8) {
            friendResultMsg.textContent = `ممتاز! إنت عارف ${creatorName} كويس جداً.`;
        } else if (friendScore >= 5) {
            friendResultMsg.textContent = `حلو جداً، عارف جزء كويس من اختيارات ${creatorName}.`;
        } else {
            friendResultMsg.textContent = `محتاج تعرف ${creatorName} أكتر في الأسئلة الجاية.`;
        }
    }

    if (friendReviewList) {
        friendReviewList.innerHTML = "";
        friendReview.forEach(item => {
            const row = document.createElement("div");
            row.className = "review-item";
            row.innerHTML = `
                <div><strong>${item.question}</strong></div>
                <div>إجابتك: <span class="${item.isCorrect ? "ok" : "bad"}">${item.chosenLabel}</span></div>
                ${!item.isCorrect ? `<div>اختيار ${creatorName}: <span class="ok">${item.expectedLabel}</span></div>` : ""}
            `;
            friendReviewList.appendChild(row);
        });
    }
}

if (sendResultWaBtn) {
    sendResultWaBtn.addEventListener("click", () => {
        const report = `أنا (${friendName}) خلصت اختبار "${creatorName}" في موقع "قد إيه تعرفني" وجبت ${friendScore} من ${questions.length}.`;
        window.open(`https://wa.me/?text=${encodeURIComponent(report)}`, "_blank");
    });
}

if (makeMyOwnBtn) {
    makeMyOwnBtn.addEventListener("click", async () => {
        creatorName = friendName;
        if (creatorNameInput) creatorNameInput.value = friendName;
        currentChallengeId = generateChallengeId();
        try {
            localStorage.setItem("qad_eih_last_ch", currentChallengeId);
        } catch (e) {}

        await registerChallenge(currentChallengeId, creatorName);
        window.location.hash = "";
        beginQuizFlow("create");
    });
}

if (refreshParticipantsBtn) {
    refreshParticipantsBtn.addEventListener("click", async () => {
        refreshParticipantsBtn.disabled = true;
        refreshParticipantsBtn.textContent = "جاري التحديث...";
        await renderParticipantsBoard();
        refreshParticipantsBtn.disabled = false;
        refreshParticipantsBtn.textContent = "تحديث";
    });
}

if (createFromParticipantsBtn) {
    createFromParticipantsBtn.addEventListener("click", () => {
        window.location.hash = "";
        showScreen(createScreen);
    });
}

function startWelcomeRotator() {
    let idx = 0;
    setInterval(() => {
        if (welcomeRotator) {
            idx = (idx + 1) % welcomeMessages.length;
            welcomeRotator.textContent = welcomeMessages[idx];
        }
    }, 4500);
}

function initFromUrl() {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#c=")) {
        const token = hash.slice(3);
        const decoded = decodeChallenge(token);
        if (decoded) {
            currentChallengeId = decoded.id;
            creatorName = decoded.n;
            targetAnswers = decoded.a;
            try {
                localStorage.setItem("qad_eih_last_ch", currentChallengeId);
            } catch (e) {}

            registerChallenge(currentChallengeId, creatorName);

            if (friendWelcomeTitle) friendWelcomeTitle.textContent = `تحدي ${creatorName}`;
            if (friendWelcomeDesc) friendWelcomeDesc.textContent = `اكتب اسمك واختبر نفسك وشوف هتجيب كام في أسئلة ${creatorName}.`;
            showScreen(friendIntroScreen);
            return;
        }
    }
    showScreen(welcomeScreen);
}

setHeroBackground();
let savedTheme = "dark";
try {
    savedTheme = localStorage.getItem("qad_eih_theme") || "dark";
} catch (e) {}
applyTheme(savedTheme);
startWelcomeRotator();
window.addEventListener("hashchange", initFromUrl);
initFromUrl();