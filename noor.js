document.addEventListener("DOMContentLoaded", function () {

  const portalScreen = document.getElementById("portalScreen");
  const openButton = document.getElementById("openPortal");
  const mainContent = document.getElementById("mainContent");

  if (!portalScreen || !openButton || !mainContent) {
    alert("في عنصر ناقص في صفحة نور. راجع ملف HTML.");
    return;
  }

  openButton.addEventListener("click", function () {

    openButton.disabled = true;

    portalScreen.classList.add("opened");

    setTimeout(function () {
      portalScreen.style.display = "none";
      mainContent.hidden = false;
      window.scrollTo(0, 0);
    }, 1900);

  });

});