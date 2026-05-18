/**
 * Common Navigation System (Fixed Version)
 * Provides consistent navigation and back button functionality
 * across all pages with controlled history stack.
 *
 * FIXES APPLIED:
 *  1. Removed window.history.length > 1 check — it always bypassed the nav map
 *  2. Removed duplicate keys from navigationMap
 *  3. Exempted 3_voice_chat.html from inactivity timer
 *  4. Exposed pauseInactivityTimer / resumeInactivityTimer for voice chat page use
 */

/* ==============================
   Configuration
============================== */

const DEFAULT_FALLBACK_PAGE = '2_home.htm';
const MAX_HISTORY_ITEMS = 10;

/* ==============================
   Utility Functions
============================== */

function getCurrentPage() {
    let page = window.location.pathname.split('/').pop();
    if (!page || page.trim() === '') {
        page = 'index.html';
    }
    return page.split('?')[0];
}

/* ==============================
   Navigation History Manager
============================== */

const navigationHistory = {

    getStack() {
        try {
            const stored = sessionStorage.getItem('navHistory');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.warn('Error reading navigation history:', e);
            return [];
        }
    },

    saveStack(stack) {
        try {
            const limitedStack = stack.slice(-MAX_HISTORY_ITEMS);
            sessionStorage.setItem('navHistory', JSON.stringify(limitedStack));
        } catch (e) {
            console.warn('Error saving navigation history:', e);
        }
    },

    push(page) {
        const stack = this.getStack();

        // Prevent duplicate consecutive entries
        if (stack[stack.length - 1] !== page) {
            stack.push(page);
            this.saveStack(stack);
        }
    },

    pop() {
        const stack = this.getStack();
        const removed = stack.pop();
        this.saveStack(stack);
        return removed;
    },

    clear() {
        try {
            sessionStorage.removeItem('navHistory');
        } catch (e) {
            console.warn('Error clearing navigation history:', e);
        }
    }
};

/* ==============================
   Navigation Logic
============================== */

function navigateTo(page, addToHistory = true) {

    const currentPage = getCurrentPage();

    if (addToHistory && currentPage !== page) {
        navigationHistory.push(currentPage);
    }

    // Add fade-out animation
    document.body.classList.add('fade-out');

    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

function goBack() {

    const stack = navigationHistory.getStack();

    // FIX 1: Removed `window.history.length > 1` check.
    // It was almost always true, causing window.history.back() to fire
    // instead of the navigation map — potentially navigating out of the app.

    // If we have previous history in our own stack
    if (stack.length > 1) {
        stack.pop(); // remove current page
        const previousPage = stack.pop(); // get previous
        navigationHistory.saveStack(stack);
        navigateTo(previousPage, false);
        return;
    }

    // Final fallback — use the navigation map for the correct page
    const currentPage = getCurrentPage();
    navigateTo(getDefaultBackPage(currentPage), false);
}

/* ==============================
   Default Fallback Map
============================== */

function getDefaultBackPage(currentPage) {

    // FIX 2: Removed duplicate keys ('index.html' and '2_home.htm' were each listed twice).
    // In JavaScript objects, duplicate keys are silently dropped — only the last value survives.
    const navigationMap = {
        'index.html':                       'index.html',
        '2_home.htm':                       'index.html',
        '3_voice_chat.html':               '2_home.htm',
        '4_language_select.html':          '2_home.htm',
        '5_documentation_english.html':    '4_language_select.html',
        '5_documentation_urdu.html':       '4_language_select.html',
        '6_english_ui.html':               '5_documentation_english.html',
        '6_urdu_ui.html':                  '5_documentation_urdu.html',
        '7_transcript.html':               '6_english_ui.html',
        '7_urdu_transcript.html':          '6_urdu_ui.html',
        '7_BSc_Final_Transcript.html':     '7_transcript.html',
        '7_BSc_Interim_Transcript.html':   '7_transcript.html',
        '7_BSc_Final_Transcript_urdu.html':   '7_urdu_transcript.html',
        '7_BSc_Interim_Transcript_urdu.html': '7_urdu_transcript.html',
        '7_MSc_Final_Transcript.html':     '7_transcript.html',
        '7_MSc_Interim_Transcript.html':   '7_transcript.html',
        '7_MSc_Final_Transcript_urdu.html':   '7_urdu_transcript.html',
        '7_MSc_Interim_Transcript_urdu.html': '7_urdu_transcript.html',
        '7_PHD_Final_Transcript.html':     '7_transcript.html',
        '7_PHD_Interim_Transcript.html':   '7_transcript.html',
        '7_PHD_Final_Transcript_urdu.html':   '7_urdu_transcript.html',
        '7_PHD_Interim_Transcript_urdu.html': '7_urdu_transcript.html',
        '8_Navigation.html':               '5_documentation_english.html',
    };

    return navigationMap[currentPage] || DEFAULT_FALLBACK_PAGE;
}

/* ==============================
   Back Button Setup
============================== */

function setupBackButtons() {

    document.querySelectorAll('.back-button').forEach(button => {

        if (button.dataset.navSetup === 'true') return;

        button.dataset.navSetup = 'true';

        button.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            goBack();
        });
    });
}

/* ==============================
   Initialization
============================== */

function initNavigation() {

    const currentPage = getCurrentPage();
    const stack = navigationHistory.getStack();

    // Add current page only if different from last
    if (stack[stack.length - 1] !== currentPage) {
        navigationHistory.push(currentPage);
    }

    setupBackButtons();

    // Fade-in effect
    document.body.classList.add('fade-in');
}

/* ==============================
   Kiosk Inactivity Timeout
   Returns to welcome screen after 30s of no interaction.

   FIX 3: Exempted 3_voice_chat.html from the timer so a speaking user
   is not redirected mid-conversation. The voice chat page can also call
   pauseInactivityTimer() when the mic opens and resumeInactivityTimer()
   when it closes, for fine-grained control.
============================== */

const INACTIVITY_TIMEOUT_MS = 30000; // 30 seconds
let inactivityTimer = null;
let inactivityPaused = false;

// Pages that should never trigger the redirect
const INACTIVITY_EXEMPT_PAGES = new Set([
    'index.html',
    '1_index.html',
    '3_voice_chat.html',   // FIX 3: voice chat added here
]);

function resetInactivityTimer() {
    if (inactivityPaused) return;
    if (inactivityTimer) clearTimeout(inactivityTimer);

    const currentPage = getCurrentPage();
    if (INACTIVITY_EXEMPT_PAGES.has(currentPage)) return;

    inactivityTimer = setTimeout(() => {
        navigationHistory.clear();
        window.location.href = 'index.html';
    }, INACTIVITY_TIMEOUT_MS);
}

/**
 * Call this from 3_voice_chat.html when the mic becomes active.
 * Prevents inactivity redirect while the user is speaking.
 */
function pauseInactivityTimer() {
    inactivityPaused = true;
    if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
    }
}

/**
 * Call this from 3_voice_chat.html when the mic becomes inactive.
 * Re-enables the inactivity redirect countdown.
 */
function resumeInactivityTimer() {
    inactivityPaused = false;
    resetInactivityTimer();
}

function initInactivityMonitor() {
    ['click', 'touchstart', 'mousemove', 'keydown'].forEach(event => {
        document.addEventListener(event, resetInactivityTimer, { passive: true });
    });
    resetInactivityTimer();
}

/* ==============================
   DOM Ready Initialization
============================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initInactivityMonitor();
});

/* ==============================
   Optional: Module Export
============================== */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        navigateTo,
        goBack,
        navigationHistory,
        pauseInactivityTimer,
        resumeInactivityTimer,
    };
}