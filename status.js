// PK the Skillers runs on a computer that isn't always on. Its stylesheet only
// loads while the game is up, so ask for that, without letting it style this page.
{
  const note = document.getElementById("pk");
  const link = document.createElement("link");
  let done = false;
  const say = (open) => {
    if (done) return;
    done = true;
    note.dataset.open = open ? "yes" : "no";
    note.textContent = open ? "Open right now" : "Closed right now. It opens when the host is online.";
    link.remove();
  };
  link.rel = "stylesheet";
  link.media = "not all";
  link.onload = () => say(true);
  link.onerror = () => say(false);
  link.href = "https://pk.astroferrous.dev/static/style.css";
  setTimeout(say, 10000, false);
  document.head.append(link);
}
