/*==============================
  1. SHOW ONE PAGE AT A TIME
==============================*/

const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".main-nav a");

function showPage(id) {
    const page = document.getElementById(id);
    if (!page) return;

    // hide every page, then show the one we want
    pages.forEach((p) => p.classList.remove("active"));
    page.classList.add("active");

    // light up the matching nav button
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });

    // tells the CSS which page is open (used for the footer photo)
    document.body.dataset.page = id;
}


/*==============================
  2. CLICKS ON ANY # LINK
==============================*/

document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute("href");

    // back-to-top button: just scroll up
    if (href === "#") {
        event.preventDefault();
        window.scrollTo({ top: 0 });
        return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    // which page holds the target? (#gear lives inside #studios)
    const page = target.closest(".page");
    if (!page) return;

    event.preventDefault();
    showPage(page.id);

    // the equipment list is a <details>: open it when someone links to it
    if (target.id === "gear") {
        target.open = true;
    }

    // a nav click goes to the top of the page, other links go to their spot
    if (target === page) {
        window.scrollTo({ top: 0 });
    } else {
        target.scrollIntoView();
    }

    // update the address bar, so back/forward and shared links work
    history.pushState(null, "", href);
});


/*==============================
  3. OPEN THE RIGHT PAGE FROM THE ADDRESS
  (shared links like .../#rates, and the back button)
==============================*/

function showFromAddress() {
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;
    const page = target ? target.closest(".page") : null;

    if (!page) {
        showPage("home");
        return;
    }

    showPage(page.id);

    if (target.id === "gear") {
        target.open = true;
    }

    if (target !== page) {
        target.scrollIntoView();
    }
}

window.addEventListener("popstate", showFromAddress);
showFromAddress();


/*==============================
  4. GEAR: "SHOW MORE" ON LONG CATEGORIES
==============================*/

const gear = document.getElementById("gear");

// taller than this (in px) = gets a button. About one phone screen.
const GEAR_LIMIT = 640;

function setupGearCategories() {
    const categories = gear.querySelectorAll(".gear-category");

    categories.forEach((category) => {
        // already done, or not visible yet (can't measure it): skip
        if (category.dataset.ready || category.offsetParent === null) return;
        category.dataset.ready = "yes";

        if (category.scrollHeight <= GEAR_LIMIT) return;

        category.classList.add("is-collapsible", "is-collapsed");

        const button = document.createElement("button");
        button.type = "button";
        button.className = "gear-toggle";
        button.textContent = "Show more";
        button.setAttribute("aria-expanded", "false");
        category.append(button);

        button.addEventListener("click", () => {
            // toggle returns true when the class is now ON
            const collapsed = category.classList.toggle("is-collapsed");
            button.textContent = collapsed ? "Show more" : "Show less";
            button.setAttribute("aria-expanded", String(!collapsed));

            // closing a long list: bring its title back into view
            if (collapsed) {
                category.scrollIntoView({ block: "start" });
            }
        });
    });
}

if (gear) {
    // runs every time the list opens or closes
    gear.addEventListener("toggle", () => {
        if (gear.open) setupGearCategories();
    });
}


/*==============================
  5. CONTACT POP-UP
  name link -> form -> opens the email app, already filled in
==============================*/

const dialog = document.getElementById("contact-dialog");
const form = document.getElementById("contact-form");
const contactTo = document.getElementById("contact-to");
const cancelButton = dialog.querySelector(".contact-cancel");

let currentEmail = "";

document.querySelectorAll(".contact-link").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        currentEmail = link.dataset.email;
        contactTo.textContent = link.dataset.name;
        form.reset();
        dialog.showModal();
    });
});

cancelButton.addEventListener("click", () => {
    dialog.close();
});

// click on the dark backdrop closes the pop-up
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(form.subject.value);
    const message = encodeURIComponent(form.message.value);

    window.location.href = `mailto:${currentEmail}?subject=${subject}&body=${message}`;
    dialog.close();
});