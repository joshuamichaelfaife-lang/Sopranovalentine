/**
 * SOPRANOS-INSPIRED VALENTINE'S DAY EXPERIENCE
 * Interactive Behavior & Logic
 */

// ============================================
// DOM ELEMENTS
// ============================================
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Transition from Page 1 to Page 2
 */
function transitionToPage2() {
    // Fade out Page 1
    page1.classList.remove('active');

    // Wait for fade out, then switch pages
    setTimeout(() => {
        page1.classList.add('hidden');
        page2.classList.remove('hidden');

        // Fade in Page 2
        setTimeout(() => {
            page2.classList.add('active');
        }, 50);
    }, 800);
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Yes Button - Accept the invitation
 */
btnYes.addEventListener('click', () => {
    transitionToPage2();
});

// ============================================
// ACCESSIBILITY
// ============================================

/**
 * Keyboard navigation support
 */
document.addEventListener('keydown', (e) => {
    // Enter or Space on Yes button
    if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement === btnYes) {
            e.preventDefault();
            transitionToPage2();
        }
    }
});

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the experience
 */
function init() {
    // Ensure Page 1 is visible on load
    page1.classList.add('active');

    // Log initialization (can be removed in production)
    console.log('Valentine\'s Day experience initialized');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
