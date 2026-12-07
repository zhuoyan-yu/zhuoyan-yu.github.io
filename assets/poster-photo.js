const photoLink = document.getElementById("view-poster-photo");
const photoDialog = document.getElementById("poster-photo");

if (typeof photoDialog.showModal === "function") {
  photoLink.setAttribute("aria-haspopup", "dialog");
  photoLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    photoDialog.showModal();
  });

  photoDialog.addEventListener("click", (event) => {
    if (event.target === photoDialog) photoDialog.close();
  });
  photoDialog.addEventListener("close", () => photoLink.focus({ preventScroll: true }));
}
