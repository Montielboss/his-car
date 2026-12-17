const ideaForm = document.getElementById("idea-form");
const ideaField = document.getElementById("idea");

if (ideaForm && ideaField) {
    ideaField.addEventListener("input", () => ideaField.setCustomValidity(""));
    ideaForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const idea = ideaField.value.trim();

        if (!idea) {
            ideaField.setCustomValidity("Escribe tu idea antes de enviarla.");
            ideaField.reportValidity();
            return;
        }

        const message = ` Hola quiero que sepas que:\n\n${idea}`;
        window.location.href = `https://wa.me/524451418524?text=${encodeURIComponent(message)}`;
    });
}
