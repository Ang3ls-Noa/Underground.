function directory(label, segment, children) {
  return { kind: "directory", label, segment, children };
}

function page(label, segment, text, url) {
  return { kind: "page", label, segment, text, url };
}

function messagePage() {
  return { kind: "message", label: "Message", segment: "Message" };
}

const actRoot = directory("Act", "Act", [
  directory("About Me", "About Me", [
    page("Noa", "Noa", "Yo! I'm Noa(any pronouns)! \n\nSince you're here, I assume you want to know more about me. \n\nA quick little synopsys; I love music, poetry, cats, and my Wynter. \n\nWhile i am happy to talk, I may be a little shy or quiet simply because im not that socially active. \n\nI am Q-OSDD, \n\nAnd i love my Wynter <3"),
    directory("Alters", "Alters", [
      page("Ken", "Ken", "Yo. I'm the one that typically fronts when the others are too overwhelmed. If I piss you off, git gud.\n\n I enjoy games, 'specially arcade games. If you see the space invader emoji, thats most likely me. 👾.\n\n\nOh, also, i use he/him and am taken."),
      page("Noa", "Noa", "Noa (he/it) is an alter who deals with stress by baking, loves the color orange, is monster-obsessed, and angel-obsessed. \nHe dislikes lying, feeling like he's being treated like a child, etc. His emoji is 💘"),
      page("Sue", "Sue", "Sue (he/him) is increadibly full-of-himself alter. His name is literally short for Sovereign. It is more than welcome to just ignore him."),
      directory("Next", "Next", [
        page("Zara", "Zara", "Zara (Mirror Pronouns) Their personality is about as fluid as their gender. They do enjoy \"gta 6\" by joyner lucus, sleeping, carmel sea salt pretzel flavored rice crispy treats, D&D 1e Small Mimics, and parrots. Hence, her emoji is 🦜 ."),
        page("Eira", "Eira", "Eira (He/Him Pref) Enjoys gaming, anime, Peanut butter flavored things, twwix, and anything carbonated."),
        page("Jamie", "Jamie", "Jamie (He/Any) will mimic anyone at anytime for fun or utility. likes bluish silver, geckos, and strawberry milkhakes."),
        directory("Next", "Next", [
          page("Seraphel", "Seraphel", "Seraphel (He/They) is very into politics, campfires, fire, pudding, deer, spring, and dark purple. He is a satan (as in, thats the species he's a part of) and his emoji is typically fire-related."),
          page("Zephyr", "Zephyr", "Zeph (She/They) enjoys bikes, lighters, chocolate, and butcher by vane Lily. Also pretzels, hot chocolate, fall, nurse sharks, and whale sharks. If She's fronting alone, please notify another alter :p. \n\n Their emoji is 💊"),
          page("Djinn", "Djinn", "Djinn (Pronounced \"Jyn\"(He/it)) hates nicknames, is often flirty, cant spell, likes chicken, monster, artic foxes, winter, summer, and coding. His emoji is 🎉")
        ])
      ])
    ]),
    page("DNIUC", "DNIUC", "- Wynter\n- Roxie\n- PuhPah\n- Sol\n- Eclipse.")
  ]),
  directory("Interests", "Interests", [
    page("Games", "Games", "- Undertale\n- Minecraft\n- DDLC\n- GTA\n- Lethal Company\n- PEAK\n- R.E.P.O\n- The Sims 4\n- Roblox\n- The Escapists\n- RDR 2\n- Halo:Reach\n- Shift At Midnight\n- LEGO Batman 1-2\n- Marvel Super Hero Squad: The Infinity Gauntlet"),
    page("Movies", "Movies", "- A silent Voice\n- Obsession\n- Boogyman"),
    page("Anime", "Anime", "- Tougen Anki\n- Dr. Stone\n- The Devil is a Part-Timer\n- Plunderer\n- That Time I Got Reincarnated As A Slime\n- Jujutsu Kaisen\n- Hell's Paradise\n- Erased\n- Magi\n- Kuroko's Basketball\n- Bartenders Glass\n- Love Is War\n- Assassination Classroom\n- Danganronpa\n Hero X (specifically the animation)"),
    page("Music", "Music", "- Euphoria (Kendrick Lamar)\n- No Kings (Earth to Eve)\n- Ashes (Steller)\n- Greed (Marino)\n- Don't Say No To Hitler (Seb Lowe)\n- Affection Addiction (VocaloKAT)\n- Lust (Marino & Alexandria)\n- Hideaway (Marino)\n- Squabble Up (K-dot)")
  ]),
  directory("Projects", "Projects", [
    page("Minecraft", "Minecraft", "Immersive Backpacks is a Minecraft sidemod I'm working on. its an extension to Travelers backpack, with 3 new \"Immersive Ores\"-dependent tiers, alongside 6 new backpacks and a handful of new models, textures, and other tweaks :P.\n\n I also made a handful of other small minecraft projects, such as Hitblocks, which helps with editing the hitbox of blocks by being able to see the values real-time in-game\n\n Theres also a sidemod for parallel players that helped it fit my personal use-case, making the characters no-longer carry inventory from world-to-world and also be able to be in multiple game-mode worlds\n\nTheres also one that adds a recipe display Block to more easily show off crafting recipes\n\nAnd lastly, a tiny mod that allows you to tame axolotls"),
    directory("Writing", "Writing", [
      page("Don't scream, Don't shout", "Don't scream, Don't shout", "Don't scream, don't shout\nDon't say what its about\nShut your mouth, drown it out\nCan't let them be filled with doubt\n\nShush shush, cover up\nCan't show this dirty rut\nWhere my mind dreads its life\nWhere I keep all my strife\n\nWhere my thoughts run free\nWhere I keep the worst of me\nThis little place, you wont see\nNot again, the worst of me.\n\nI know how much it hurt\nTo hear the feelings I assert\nSo I wont show again\n\"Oh, if you don't talk we can't mend\"\n\nShush shush, that wont fix\ncan't fall for those dirty tricks\nYou'll just get mad once more\nleave and slam the door\n\nUntil you start to have enough\nUntil you decide it's too much\nWhile I watch you pull back\nWhile I sit and repeat the past\n\nShush shush, cover me\nThere's not a chance you can see\nThis little rut inside my head\nThis little place that wants me dead\n\nYou'll yell, you'll scream\nIt'll be the death of me\nThis little place, you wont see\nNot again, the death of me."),
      page("Build-A-Sham", "Build-A-Sham", "I'd rip my personality apart,\nJust so you could build it how you like.\nLay every piece of me down like shattered art,\nAll so you can sculpt and shape my psych.\n\nI'd clip my wings if they offend,\nRewrite my truths, pretend they end.\nMy personality? It's not worth it—if I'm honest.\nYour love is all I need, I promise.\n\nI'll bite my tongue until it bleeds,\nI like the pain, if it meets your needs.\nYou say you love me, no matter the circumstance-\nYet still, I can vision my grave and on it you dance.\n\nI can't tell if it's delusion or truth I'm seeing,\nBut I ache to reshape my entire being.\nI just want to be the one you choose,\nNo matter who else is in the room.\n\nOnce you see how broken I am-\nHow the glue is thinning, how I’m just a sham-\nMaybe you'll decide I'm not what you want.\nMaybe you'll see I'm not what you thought.\n\nAfter that truth, will you help me rebuild,\nOr let the love we shared be stilled?\nWill you stay with this fractured mess I am,\nOr chase someone more than just this sham?\n\nOne last thing--I know this is getting old.\nYou didn’t get what you were sold.\nBut that can be fixed, I’ll tear myself through;\nThis Build-A-Bear’s last stitch is just for you.")
    ]),
    directory("Social Media", "Social Media", [
      page("Gaming", "Gaming", "My gaming YouTube channel is coming soon."),
      page("Politics", "Politics", "My politics debate videos are on TikTok.", "https://www.tiktok.com/@mrweeb002")
    ])
  ]),
  messagePage()
]);

const quoteLines = [
  "it's a beautiful day outside.",
  "birds are singing.",
  "flowers are blooming...",
  "on days like these, kids like you...",
  "should be burning in hell."
];

const screen = document.querySelector("#battle-screen");
const encounter = document.querySelector("#encounter");
const speech = document.querySelector("#speech");
const quote = document.querySelector("#quote");
const arena = document.querySelector("#arena");
const directoryView = document.querySelector("#directory-view");
const sectionList = document.querySelector("#section-list");
const contentView = document.querySelector("#content-view");
const contentTitle = document.querySelector("#content-title");
const returnHint = document.querySelector("#return-hint");
const mobileLayout = window.matchMedia("(max-width: 640px)");
const typedContent = document.querySelector("#typed-content");
const soul = document.querySelector("#soul");
const battleUI = document.querySelector("#battle-ui");
const actionButtons = [...document.querySelectorAll(".battle-action")];
const fightAction = document.querySelector("#fight-action");
const actAction = document.querySelector("#act-action");
const skip = document.querySelector("#skip");
const soundToggle = document.querySelector("#sound-toggle");
const musicPlayer = document.querySelector("#music-player");
const musicEmbed = document.querySelector("#music-embed");
const timers = new Set();
let introComplete = false;
let currentMode = "actions";
let currentDirectoryStack = [actRoot];
let selectedDirectoryIndex = 0;
let selectedAction = fightAction;
let soulFlight = null;
let lastPointerPosition = null;

function updateReturnHint() {
  if (mobileLayout.matches) {
    returnHint.textContent = "TAP TO RETURN";
    returnHint.setAttribute("role", "button");
    returnHint.tabIndex = 0;
    returnHint.setAttribute("aria-label", "Tap to return to the previous menu");
  } else {
    returnHint.textContent = "ESC TO RETURN";
    returnHint.removeAttribute("role");
    returnHint.removeAttribute("aria-label");
    returnHint.removeAttribute("tabindex");
  }
}
updateReturnHint();
mobileLayout.addEventListener("change", updateReturnHint);

function later(callback, delay) {
  const timer = window.setTimeout(() => {
    timers.delete(timer);
    callback();
  }, delay);
  timers.add(timer);
  return timer;
}

function cancelPending() {
  timers.forEach(timer => window.clearTimeout(timer));
  timers.clear();
}

function typeText(element, text, speed, complete) {
  let index = 0;
  const chunkSize = text.length > 280 ? 4 : 1;
  const tickDelay = text.length > 280 ? 10 : speed;
  element.textContent = "";
  function typeNext() {
    index = Math.min(index + chunkSize, text.length);
    element.textContent = text.slice(0, index);
    if (index < text.length) later(typeNext, tickDelay);
    else if (complete) complete();
  }
  if (text.length) typeNext();
  else if (complete) complete();
}

function typeQuoteLine(index) {
  typeText(quote, quoteLines[index], 38, () => {
    if (index < quoteLines.length - 1) later(() => typeQuoteLine(index + 1), 620);
    else later(playImpact, 800);
  });
}

function playImpact() {
  screen.classList.add("shaking");
  later(() => {
    screen.classList.remove("shaking");
    encounter.classList.add("blue-on");
    later(beginBattleMenu, 1150);
  }, 480);
}

function placeSoulAt(x, y) {
  const bounds = screen.getBoundingClientRect();
  soul.style.left = `${x - bounds.left}px`;
  soul.style.top = `${y - bounds.top}px`;
}

function soulToElement(element, duration, complete) {
  const bounds = screen.getBoundingClientRect();
  const target = element.getBoundingClientRect();
  const fromX = Number.parseFloat(soul.style.left);
  const fromY = Number.parseFloat(soul.style.top);
  const toX = target.left + target.width / 2 - bounds.left;
  const toY = target.top + target.height / 2 - bounds.top;
  const flight = soul.animate(
    [{ left: `${fromX}px`, top: `${fromY}px` }, { left: `${toX}px`, top: `${toY}px` }],
    { duration, easing: "cubic-bezier(.2,.72,.25,1)", fill: "forwards" }
  );
  soulFlight = flight;
  flight.onfinish = () => {
    soul.style.left = `${toX}px`;
    soul.style.top = `${toY}px`;
    flight.cancel();
    if (soulFlight === flight) soulFlight = null;
    if (!introComplete && complete) complete();
  };
}

function selectBattleAction(button) {
  selectedAction = button;
  for (const action of actionButtons) {
    const selected = action === button;
    action.classList.toggle("selected", selected);
    action.setAttribute("aria-pressed", String(selected));
    action.querySelector(".action-sprite").src = selected ? action.dataset.selected : action.dataset.idle;
  }
}

function beginBattleMenu() {
  battleUI.classList.add("visible");
  arena.classList.add("visible");
  const bounds = arena.getBoundingClientRect();
  placeSoulAt(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  soul.classList.add("visible");
  later(() => {
    arena.classList.add("wide");
    soulToElement(fightAction.querySelector(".action-heart"), 920, () => {
      selectBattleAction(fightAction);
      later(moveToAct, 700);
    });
  }, 420);
}

function moveToAct() {
  soulToElement(actAction.querySelector(".action-heart"), 620, () => {
    selectBattleAction(actAction);
    later(() => {
      introComplete = true;
      skip.hidden = true;
      openActRoot();
    }, 600);
  });
}

function renderDirectory() {
  cancelPending();
  currentMode = "directory";
  screen.classList.remove("reader-mode");
  arena.classList.remove("content-mode", "message-mode", "battle-mode");
  arena.classList.add("visible", "wide", "options-open");
  directoryView.hidden = false;
  contentView.hidden = true;
  sectionList.replaceChildren();
  selectedDirectoryIndex = 0;
  const children = currentDirectoryStack.at(-1).children;

  function addOption(index) {
    if (index >= children.length) return;
    const entry = children[index];
    const option = document.createElement("button");
    option.className = `section-option${index === 0 ? " selected" : ""}`;
    option.type = "button";
    option.setAttribute("aria-pressed", String(index === 0));
    option.setAttribute("aria-label", `${entry.kind === "directory" ? "Open directory" : "Open"} ${entry.label}`);
    const heart = document.createElement("img");
    heart.className = "option-heart";
    heart.src = "assets/buttons/red-heart.png";
    heart.alt = "";
    heart.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "option-label";
    option.append(heart, label);
    const selectThis = () => selectDirectoryOption([...sectionList.children].indexOf(option));
    option.addEventListener("mouseenter", selectThis);
    option.addEventListener("focus", selectThis);
    option.addEventListener("click", () => openEntry(entry));
    sectionList.append(option);
    typeText(label, `* ${entry.label}`, 42, () => later(() => addOption(index + 1), 130));
  }

  addOption(0);
}

function selectDirectoryOption(index, focus = false) {
  const options = [...sectionList.querySelectorAll(".section-option")];
  if (!options.length) return;
  selectedDirectoryIndex = (index + options.length) % options.length;
  options.forEach((option, optionIndex) => {
    const selected = optionIndex === selectedDirectoryIndex;
    option.classList.toggle("selected", selected);
    option.setAttribute("aria-pressed", String(selected));
  });
  if (focus) options[selectedDirectoryIndex].focus({ preventScroll: true });
}

function openEntry(entry) {
  if (entry.kind === "directory") {
    currentDirectoryStack.push(entry);
    renderDirectory();
  } else if (entry.kind === "message") {
    openMessagePage(entry);
  } else {
    openPage(entry);
  }
}

function openMessagePage(entry) {
  cancelPending();
  currentMode = "content";
  directoryView.hidden = true;
  contentView.hidden = false;
  screen.classList.add("reader-mode");
  arena.classList.remove("options-open", "message-mode", "battle-mode");
  arena.classList.add("wide", "content-mode");
  contentTitle.textContent = entry.label;
  contentView.scrollTop = 0;
  typedContent.replaceChildren();
  contentView.focus({ preventScroll: true });
  typeText(typedContent, "Leave me an anonymous message! Its cool!", 22, () => {
    const form = document.createElement("form");
    form.className = "message-form";
    const label = document.createElement("label");
    label.htmlFor = "visitor-message";
    label.textContent = "* Your message";
    const textarea = document.createElement("textarea");
    textarea.id = "visitor-message";
    textarea.name = "message";
    textarea.rows = 5;
    textarea.maxLength = 1200;
    textarea.required = true;
    textarea.placeholder = "Type here...";
    const honeypot = document.createElement("input");
    honeypot.className = "message-honeypot";
    honeypot.type = "text";
    honeypot.name = "website";
    honeypot.tabIndex = -1;
    honeypot.autocomplete = "off";
    honeypot.setAttribute("aria-hidden", "true");
    const controls = document.createElement("div");
    controls.className = "message-controls";
    const send = document.createElement("button");
    send.type = "submit";
    send.className = "message-send";
    send.textContent = "SEND";
    const count = document.createElement("span");
    count.className = "message-count";
    count.textContent = "0 / 1200";
    controls.append(send, count);
    const status = document.createElement("p");
    status.className = "message-status";
    status.setAttribute("aria-live", "polite");
    form.append(label, textarea, honeypot, controls, status);
    typedContent.append(document.createElement("br"), form);
    textarea.addEventListener("input", () => {
      count.textContent = `${textarea.value.length} / 1200`;
    });
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const message = textarea.value.trim();
      if (!message) return;
      if (!window.MESSAGE_API_URL) {
        status.textContent = "THE MESSAGE LINE ISN'T CONNECTED YET.";
        return;
      }
      send.disabled = true;
      status.textContent = "SENDING...";
      try {
        const response = await fetch(`${window.MESSAGE_API_URL.replace(/\/$/, "")}/api/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, website: honeypot.value })
        });
        if (!response.ok) throw new Error("Message could not be delivered");
        textarea.value = "";
        count.textContent = "0 / 1200";
        status.textContent = "MESSAGE SENT. THANK YOU.";
      } catch {
        status.textContent = "THE MESSAGE COULDN'T GET THROUGH. TRY AGAIN LATER.";
      } finally {
        send.disabled = false;
      }
    });
  });
}

function openPage(entry) {
  cancelPending();
  currentMode = "content";
  directoryView.hidden = true;
  contentView.hidden = false;
  screen.classList.add("reader-mode");
  arena.classList.remove("options-open", "message-mode", "battle-mode");
  arena.classList.add("wide", "content-mode");
  contentTitle.textContent = entry.label;
  contentView.scrollTop = 0;
  typedContent.replaceChildren();
  contentView.focus({ preventScroll: true });
  typeText(typedContent, entry.text, 16, () => {
    if (entry.url) {
      const link = document.createElement("a");
      link.href = entry.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open TikTok profile";
      typedContent.append(document.createElement("br"), document.createElement("br"), link);
    }
  });
}

function openActRoot() {
  soul.classList.remove("visible");
  currentDirectoryStack = [actRoot];
  selectBattleAction(actAction);
  renderDirectory();
}

function returnToActions() {
  cancelPending();
  currentMode = "actions";
  currentDirectoryStack = [actRoot];
  directoryView.hidden = true;
  contentView.hidden = true;
  screen.classList.remove("reader-mode");
  arena.classList.remove("content-mode", "message-mode", "options-open", "wide");
  arena.classList.add("battle-mode");
  const screenBounds = screen.getBoundingClientRect();
  const boxSize = Number.parseFloat(getComputedStyle(arena).getPropertyValue("--battle-box-size")) || 240;
  placeSoulAt(screenBounds.left + screenBounds.width / 2, screenBounds.top + arena.offsetTop + boxSize / 2);
  soul.classList.add("visible");
  selectBattleAction(actAction);
  if (lastPointerPosition) moveBattleSoulToPointer(lastPointerPosition.x, lastPointerPosition.y);
}

function goBack() {
  if (currentMode === "content") {
    renderDirectory();
  } else if (currentMode === "message") {
    cancelPending();
    openActRoot();
  } else if (currentMode === "directory") {
    if (currentDirectoryStack.length > 1) {
      currentDirectoryStack.pop();
      renderDirectory();
    } else {
      returnToActions();
    }
  }
}

function showNoUseMessage() {
  cancelPending();
  currentMode = "message";
  currentDirectoryStack = [actRoot];
  soul.classList.remove("visible");
  screen.classList.remove("reader-mode");
  arena.classList.remove("content-mode", "options-open", "battle-mode");
  arena.classList.add("visible", "wide", "message-mode");
  directoryView.hidden = true;
  contentView.hidden = false;
  contentTitle.textContent = "";
  typedContent.textContent = "";
  typeText(typedContent, "that can't be used now.", 38, () => {
    later(() => {
      if (currentMode === "message") openActRoot();
    }, 850);
  });
}

function activateAction(button) {
  if (!introComplete) return;
  selectBattleAction(button);
  if (button.dataset.action === "act") openActRoot();
  else showNoUseMessage();
}

function jumpToMenu() {
  if (introComplete) return;
  cancelPending();
  if (soulFlight) soulFlight.cancel();
  soulFlight = null;
  screen.classList.remove("shaking");
  encounter.classList.add("blue-on");
  quote.textContent = "should be burning in hell.";
  battleUI.classList.add("visible");
  arena.classList.add("visible", "wide");
  selectBattleAction(actAction);
  introComplete = true;
  skip.hidden = true;
  openActRoot();
}

for (const button of actionButtons) {
  button.addEventListener("mouseenter", () => {
    if (introComplete) selectBattleAction(button);
  });
  button.addEventListener("focus", () => {
    if (introComplete) selectBattleAction(button);
  });
  button.addEventListener("click", () => activateAction(button));
}

document.addEventListener("keydown", event => {
  if (mobileLayout.matches && event.target === returnHint && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    goBack();
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    goBack();
    return;
  }
  if (currentMode === "content" || currentMode === "message") return;

  if (currentMode === "directory") {
    if (event.target.closest?.(".battle-action")) return;
    const options = [...sectionList.querySelectorAll(".section-option")];
    if (!options.length) return;
    if (event.key === "ArrowRight") { event.preventDefault(); selectDirectoryOption(selectedDirectoryIndex + 1, true); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); selectDirectoryOption(selectedDirectoryIndex - 1, true); }
    else if (event.key === "ArrowDown") { event.preventDefault(); selectDirectoryOption(selectedDirectoryIndex + 2, true); }
    else if (event.key === "ArrowUp") { event.preventDefault(); selectDirectoryOption(selectedDirectoryIndex - 2, true); }
    else if (event.key === "Enter" && !event.target.closest?.(".section-option")) {
      event.preventDefault();
      openEntry(currentDirectoryStack.at(-1).children[selectedDirectoryIndex]);
    }
  } else if (currentMode === "actions") {
    if (event.target.closest?.(".battle-action")) return;
    const index = actionButtons.indexOf(selectedAction);
    if (event.key === "ArrowRight") { event.preventDefault(); selectBattleAction(actionButtons[(index + 1) % actionButtons.length]); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); selectBattleAction(actionButtons[(index - 1 + actionButtons.length) % actionButtons.length]); }
    else if (event.key === "Enter") { event.preventDefault(); activateAction(selectedAction); }
  }
});

returnHint.addEventListener("click", () => {
  if (mobileLayout.matches) goBack();
});

skip.addEventListener("click", jumpToMenu);

const megalovaniaVideoId = "KK3KXAECte4";
soundToggle.addEventListener("click", () => {
  const playing = soundToggle.getAttribute("aria-pressed") === "true";
  if (playing) {
    musicEmbed.replaceChildren();
    musicPlayer.hidden = true;
    musicPlayer.setAttribute("aria-hidden", "true");
    soundToggle.setAttribute("aria-pressed", "false");
    soundToggle.textContent = "MUSIC: MEGALOVANIA OFF";
    soundToggle.setAttribute("aria-label", "Play Megalovania by Toby Fox");
    return;
  }

  const player = document.createElement("iframe");
  player.title = "Megalovania by Toby Fox";
  player.allow = "autoplay; encrypted-media; picture-in-picture";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.src = `https://www.youtube-nocookie.com/embed/${megalovaniaVideoId}?autoplay=1&loop=1&playlist=${megalovaniaVideoId}&controls=1&playsinline=1`;
  musicEmbed.replaceChildren(player);
  musicPlayer.hidden = false;
  musicPlayer.setAttribute("aria-hidden", "false");
  soundToggle.setAttribute("aria-pressed", "true");
  soundToggle.textContent = "MUSIC: MEGALOVANIA ON";
  soundToggle.setAttribute("aria-label", "Stop Megalovania by Toby Fox");
});

function moveBattleSoulToPointer(x, y) {
  const bounds = arena.getBoundingClientRect();
  const screenBounds = screen.getBoundingClientRect();
  const border = arena.clientLeft;
  const halfWidth = soul.offsetWidth / 2;
  const halfHeight = soul.offsetHeight / 2;
  const boxSize = Number.parseFloat(getComputedStyle(arena).getPropertyValue("--battle-box-size")) || 240;
  const inset = border;
  const targetLeft = screenBounds.left + (screenBounds.width - boxSize) / 2 + inset;
  const targetTop = screenBounds.top + arena.offsetTop + inset;
  const targetRight = targetLeft + boxSize - inset * 2;
  const targetBottom = targetTop + boxSize - inset * 2;
  const minX = Math.max(bounds.left + inset, targetLeft) + halfWidth;
  const maxX = Math.min(bounds.right - inset, targetRight) - halfWidth;
  const minY = Math.max(bounds.top + inset, targetTop) + halfHeight;
  const maxY = Math.min(bounds.bottom - inset, targetBottom) - halfHeight;
  placeSoulAt(Math.max(minX, Math.min(x, maxX)), Math.max(minY, Math.min(y, maxY)));
}

document.addEventListener("pointermove", event => {
  lastPointerPosition = { x: event.clientX, y: event.clientY };
  if (introComplete && currentMode === "actions" && arena.classList.contains("battle-mode")) {
    moveBattleSoulToPointer(event.clientX, event.clientY);
  }
});

later(() => {
  speech.classList.add("visible");
  typeQuoteLine(0);
}, 900);
