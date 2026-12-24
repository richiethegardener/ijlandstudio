// Show one page, hide the others, and light up its nav button
function showPage(page) {
    document.querySelectorAll(".page").forEach(function (p) {
        p.classList.remove("active");
    });
    page.classList.add("active");

    document.querySelectorAll(".main-nav a").forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + page.id);
    });
}

// When any #link is clicked
document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const id = link.getAttribute("href").slice(1);
    if (!id) return; // the "back to top" button: let the browser handle it

    const target = document.getElementById(id);
    if (!target) return;

    const page = target.closest(".page");
    if (!page) return;

    event.preventDefault();
    showPage(page);

    if (target.tagName === "DETAILS") {
        target.open = true; // opens the equipment list when you jump to #gear
    }

    target.scrollIntoView();
    history.pushState(null, "", "#" + id);
});

// Open the right page on load, and when using the Back button
function showFromAddress() {
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    const page = target ? target.closest(".page") : document.getElementById("home");
    showPage(page || document.getElementById("home"));
}

showFromAddress();
window.addEventListener("popstate", showFromAddress);



































// ===== CONTACT POP-UP =====
const dialog = document.getElementById("contact-dialog");
const form = document.getElementById("contact-form");
const toLabel = document.getElementById("contact-to");
let recipient = "";

// Open the pop-up when a contact link is clicked
document.querySelectorAll(".contact-link").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        recipient = link.dataset.email;
        toLabel.textContent = link.dataset.name;
        form.reset();
        dialog.showModal();
    });
});

// Send: open the mail app with everything filled in
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject.value);
    const body = encodeURIComponent(form.message.value);
    window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
    dialog.close();
});

// Cancel button
document.querySelector(".contact-cancel").addEventListener("click", function () {
    dialog.close();
});