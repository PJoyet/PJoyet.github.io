const button = document.getElementById("myBtn");
const collapsedLabel = button.textContent;

button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? button.dataset.less : collapsedLabel;
    button.closest(".description").classList.toggle("expanded", expanded);
});

function calculateAge(birthdate, today) {
    const [year, month, day] = birthdate.split("-").map(Number);
    const currentMonth = today.getMonth() + 1;
    const beforeBirthday = currentMonth < month ||
        (currentMonth === month && today.getDate() < day);
    return today.getFullYear() - year - (beforeBirthday ? 1 : 0);
}

const birthdate = document.getElementById("birthdate");
const age = calculateAge(birthdate.dateTime, new Date());
const unit = document.documentElement.lang === "fr" ? "ans" : "years old";
birthdate.before(`${age} ${unit} (`);
birthdate.after(")");
