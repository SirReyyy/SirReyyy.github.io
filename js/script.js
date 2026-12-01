const FALLBACK_THUMBNAIL = 'img/thumbnails/no-thumbnail-minimal.png';
// Always begin a fresh page view at the top instead of restoring the last scroll position.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function resetPagePosition() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  const previousScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  document.documentElement.style.scrollBehavior = previousScrollBehavior;
}

window.addEventListener("pageshow", resetPagePosition);

const featuredGames = [
    "gd-chain",
    "gd-dicey",
    "gd-2dplatformer",
    "unity-multiplayer",
    "unity-tictac",
    "unity-pocket",
    "unity-bounceandspin",
    "uefn-elevator"
];

const unityGameData = {
  "unity-multiplayer": {
    title: "Multiplayer City",
    tags: "3D | Arcade | Casual | Multiplayer",
    thumbnail: "img/thumbnails/Unity-Multiplayer.png",
    description: "Multiplayer City is a chaotic, arcade-style multiplayer showing a demo of how players create rooms and lobbys, then join and play together. It features a simple arena where players can run around, interact with objects, and have fun in a shared space. The game demonstrates the core mechanics of multiplayer connectivity and player interaction.",
    screenshots: [
      "img/screenshots/unity/unity-multicity-1.png",
      "img/screenshots/unity/unity-multicity-2.png",
      "img/screenshots/unity/unity-multicity-3.png"
    ],
    link: "https://sirreyyy.itch.io/multiplayer-city"
  },
  "unity-tictac": {
    title: "Tic Tac Tournament",
    tags: "2D | Arcade | Casual | Multiplayer",
    thumbnail: "img/thumbnails/Unity-TicTac.png",
    description: "Tic Tac Tournament is a local multiplayer game where players take turns placing 3 marks per turn, each in a different section of a 9x9 grid made of smaller boards. Win sections by forming lines, then align 3 won sections to claim victory on the big board.",
    screenshots: [
      "img/screenshots/unity/unity-tictac-1.png",
      "img/screenshots/unity/unity-tictac-2.png",
      "img/screenshots/unity/unity-tictac-3.png"
    ],
    link: "https://sirreyyy.itch.io/tictac-tournament"
  },
  "unity-pocket": {
    title: "Pocket Merge",
    tags: "2D | Arcade | Casual | Puzzle",
    thumbnail: "img/thumbnails/Unity-Pocket.png",
    description: "Pocket Merge is physics-based merging game inspired by the popular Suika Game — but with a twist! Drop and combine billiard balls to climb the numbers, rack up points, and keep the table from overflowing.",
    screenshots: [
      "img/screenshots/unity/unity-pocket-1.png",
      "img/screenshots/unity/unity-pocket-2.png",
      "img/screenshots/unity/unity-pocket-3.png"
    ],
    link: "https://sirreyyy.itch.io/pocket-merge"
  },
  "unity-bounceandspin": {
    title: "Bounce and Spin",
    tags: "3D | Arcade | Casual | Endless Runner",
    thumbnail: "img/thumbnails/Unity-BounceAndSpin.png",
    description: "Bounce and Spin lets you control a constantly bouncing ball atop a rotating hexagonal platform field. Platforms move toward you while random tiles vanish—rotate the arena to line up the next safe landing. Miss, and it’s game over.",
    screenshots: [
      "img/screenshots/unity/unity-bounceandspin-1.png",
      "img/screenshots/unity/unity-bounceandspin-2.png",
      "img/screenshots/unity/unity-bounceandspin-3.png"
    ],
    link: "https://sirreyyy.itch.io/bounceandspin"
  },
  "unity-scilab": {
    title: "Science Laboratory",
    tags: "3D | Casual | First Person | Objective",
    thumbnail: "img/thumbnails/Unity-SciLab.png",
    description: "Step into a futuristic lab in this mini quest demo! Collect essential lab equipment, race against time, and team up with your chatty flying companion, Chatty, to complete your objectives before the clock runs out.",
    screenshots: [
      "img/screenshots/unity/unity-scilab-1.png",
      "img/screenshots/unity/unity-scilab-2.png",
      "img/screenshots/unity/unity-scilab-3.png"
    ],
    link: "https://sirreyyy.itch.io/science-laboratory"
  },
  "unity-catsweeper": {
    title: "Catsweeper",
    tags: "2D | Casual | Puzzle | Objective",
    thumbnail: "img/thumbnails/Unity-Catsweeper.png",
    description: "Catsweeper is a casual puzzle game where players must clear a grid of hidden cats while avoiding traps. Inspired by the classic Minesweeper, it combines strategy and luck as players uncover tiles, gather clues, and try to avoid all the cats while uncovering the field.",
    screenshots: [
      "img/screenshots/unity/unity-catsweeper-1.png",
      "img/screenshots/unity/unity-catsweeper-2.png",
      "img/screenshots/unity/unity-catsweeper-3.png"
    ],
    link: "https://sirreyyy.itch.io/catsweeper"
  },
  "unity-cardofcats": {
    title: "Card of Cats",
    tags: "2D | Casual | Puzzle | Objective",
    thumbnail: "img/thumbnails/Unity-CardOfCats.png",
    description: "Card of Cats memory game is a fun and engaging way to test your memory skills. Players flip over cards to find matching pairs of adorable cats, all while trying to have the least guess attempts. With colorful graphics and cute sound effects, this game is perfect for players of all ages looking for a quick and enjoyable challenge.",
    screenshots: [
      "img/screenshots/unity/unity-cardofcats-1.png",
      "img/screenshots/unity/unity-cardofcats-2.png",
      "img/screenshots/unity/unity-cardofcats-3.png"
    ],
    link: "https://sirreyyy.itch.io/card-of-cats"
  },
  "unity-stackedup": {
    title: "Stacked Up",
    tags: "3D | Arcade | Casual | Puzzle",
    thumbnail: "img/thumbnails/Unity-StackedUp.png",
    description: "A fast-paced platform stacking game where timing is everything. Stack platforms as high as you can in this slick arcade challenge, inspired by a classic mobile game.",
    screenshots: [
      "img/screenshots/unity/unity-stackedup-1.png",
      "img/screenshots/unity/unity-stackedup-2.png",
      "img/screenshots/unity/unity-stackedup-3.png"
    ],
    link: "https://sirreyyy.itch.io/stackedup"
  },
  "unity-cuboid": {
    title: "Cuboid Fallout",
    tags: "2D | Arcade | Casual | Side Scroller",
    thumbnail: "img/thumbnails/Unity-Cuboid.png",
    description: "Cuboid Fallout is a fast-paced arcade game where players control a cube that must navigate through a series of obstacles and challenges. The goal is to survive as long as possible while collecting coins and avoiding hazards. With simple controls and addictive gameplay, Cuboid Fallout offers a fun and engaging experience for players of all ages.",
    screenshots: [
      "img/screenshots/unity/unity-cuboid-1.png",
      "img/screenshots/unity/unity-cuboid-2.png",
      "img/screenshots/unity/unity-cuboid-3.png"
    ],
    link: "https://sirreyyy.itch.io/cuboidfallout"
  }
};

const godotGameData = {
  "gd-chain": {
    title: "Cubic Chain Solitaire",
    tags: "2D | Arcade | Casual | Puzzle",
    thumbnail: "img/thumbnails/GD-Chain.png",
    description: "A solitaire card puzzle with a cubic twist. Work through six stacks of cube-shaped cards, draw from the deck, and make use of the reserve as you build your chain and work toward clearing the board.",
    screenshots: [
      "img/screenshots/gd/gd-chain-1.png",
      "img/screenshots/gd/gd-chain-2.png",
      "img/screenshots/gd/gd-chain-3.png"
    ],
    link: "https://sirreyyy.itch.io/cubic-chain-solitaire"
  },
  "gd-dicey": {
    title: "Dicey Grid",
    tags: "3D | Arcade | Casual | Puzzle",
    thumbnail: "img/thumbnails/GD-Dicey.png",
    description: "Roll seven dice, set the blockers, and fit the puzzle pieces into the remaining spaces. Heavily inspired by The Genius Square, Dicey Grid is a grid-based puzzle game that challenges you to fill the board without gaps or overlaps.",
    screenshots: [
      "img/screenshots/gd/gd-dicey-1.png",
      "img/screenshots/gd/gd-dicey-2.png",
      "img/screenshots/gd/gd-dicey-3.png"
    ],
    link: "https://sirreyyy.itch.io/dicey-grid"
  },
  "gd-penguinrun": {
    title: "Penguin Run",
    tags: "2D | Arcade | Casual | Pixel Art",
    thumbnail: "img/thumbnails/GD-PenguinRun.png",
    description: "Penguin Run is an endless snowy dash inspired by Green Light, Red Light — hold to run on green, release to stop on red, and test your reflexes to beat your session high score without getting caught.",
    screenshots: [
      "img/screenshots/gd/gd-penguinrun-1.png",
      "img/screenshots/gd/gd-penguinrun-2.png",
      "img/screenshots/gd/gd-penguinrun-3.png"
    ],
    link: "https://sirreyyy.itch.io/penguin-run"
  },
  "gd-2dplatformer": {
    title: "Gembound 2D Platformer",
    tags: "2D | Arcade | Casual | Platformer",
    thumbnail: "img/thumbnails/GD-Gembound.png",
    description: "Gembound 2D Platformer is a fun, fast-paced puzzle adventure featuring five unique worlds and fifty handcrafted stages! Jump, dash, and solve platforming challenges as you collect gems and coins scattered across each level. Unlock and play as five distinct characters, each bringing their own flair to the journey.",
    screenshots: [
      "img/screenshots/gd/gd-2dplatformer-1.png",
      "img/screenshots/gd/gd-2dplatformer-2.png",
      "img/screenshots/gd/gd-2dplatformer-3.png"
    ],
    link: "https://sirreyyy.itch.io/gd-gembound"
  }
};

const phaserGameData = {
  "ph-alien": {
    title: "Illegaliens",
    tags: "2D | Arcade | Slots | Web",
    thumbnail: "img/thumbnails/PH-Alien.png",
    description: "Maximum Security has been breached! Join the frontlines of intergalactic border patrol and help the Warden face a gang of escaped aliens in this outrageous planet.<br>Illegaliens is a 3x3 slot game featuring wild triggers, owned by Dijoker.",
    screenshots: [
      "img/screenshots/ph/ph-alien-1.png",
      "img/screenshots/ph/ph-alien-2.png",
  "img/screenshots/ph/ph-alien-3.png"
    ],
    link: "https://dijoker.com/games/00310126"
  },
  "ph-fortune": {
    title: "Book of Fortune",
    tags: "2D | Arcade | Slots | Web",
    thumbnail: "img/thumbnails/PH-Fortune.png",
    description: "Venture into a dark realm ruled by five ancient gods, drawn by the promise of unimaginable riches. Every spin brings you closer to their hidden powers, where fortune may come at a price.<br>Book of Fortune is a 5x5 slot game featuring expanding wilds, owned by Dijoker.",
    screenshots: [
      "img/screenshots/ph/ph-fortune-1.png",
      "img/screenshots/ph/ph-fortune-2.png",
      "img/screenshots/ph/ph-fortune-3.png"
    ],
    link: "https://dijoker.com/games/00441026"
  },
  "ph-gnome": {
    title: "Gnome Man's Land",
    tags: "2D | Arcade | Slots | Web",
    thumbnail: "img/thumbnails/PH-Gnome.png",
    description: "Join Soy in discovering a hidden gathering of magical creatures guarding an old forest house. Meet mysterious gnomes, shadow wraiths, trolls, and spirits in a whimsical world filled with secrets and wonder.<br>Gnome Man's Land is a slot game featuring a tumble mechanic, owned by Dijoker.",
    screenshots: [
      "img/screenshots/ph/ph-gnome-1.png",
      "img/screenshots/ph/ph-gnome-2.png",
      "img/screenshots/ph/ph-gnome-3.png"
    ],
    link: "https://dijoker.com/games/00290426"
  },
  "ph-sugar": {
    title: "Sugar Pals",
    tags: "2D | Arcade | Slots | Web",
    thumbnail: "img/thumbnails/PH-Sugar.png",
    description: "Escape to a tropical paradise where candy dunes meet crystal-blue waves and the mischievous Sugar Pals rule a sandcastle kingdom. Catch a sweet wave of frosting-coated treats and rainbow surprises along the sunny shore.<br>Sugar Pals is a 5x5 slot game featuring expanding wilds, owned by Dijoker.",
    screenshots: [
      "img/screenshots/ph/ph-sugar-1.png",
      "img/screenshots/ph/ph-sugar-2.png",
      "img/screenshots/ph/ph-sugar-3.png"
    ],
    link: "https://dijoker.com/games/00360126"
  },
  "ph-necro": {
    title: "Necronomicoin",
    tags: "2D | Arcade | Slots | Web",
    thumbnail: "img/thumbnails/PH-Necro.png",
    description: "Descend into a shadowy underworld of forbidden magic and ancient rituals, watched over by a tentacled deity beneath crimson lightning. Uncover occult secrets and channel dark spells in search of cosmic riches hidden in the abyss.<br>Necronomicoin is a 5x5 slot game featuring expanding wilds, owned by Dijoker.",
    screenshots: [
      "img/screenshots/ph/ph-necro-1.png",
      "img/screenshots/ph/ph-necro-2.png",
      "img/screenshots/ph/ph-necro-3.png"
    ],
    link: "https://dijoker.com/games/00280326"
  },
  "ph-mad": {
    title: "Mad Freaks",
    tags: "2D | Arcade | Slots | Web",
    thumbnail: "img/thumbnails/PH-Mad.png",
    description: "Enter a desert battleground where rogue mercenaries clash with heavy firepower and larger-than-life personalities. From a minigun-wielding titan to an angel-winged soldier, this unlikely crew brings chaos to a gritty comic-book world.<br>Mad Freaks is a 5x5 slot game featuring expanding wilds, owned by Dijoker.",
    screenshots: [
      "img/screenshots/ph/ph-mad-1.png",
      "img/screenshots/ph/ph-mad-2.png",
      "img/screenshots/ph/ph-mad-3.png"
    ],
    link: "https://dijoker.com/games/00300126"
  },

};

const unrealGameData = {
  "ue-tpdemo": {
    title: "3rd Person Demo",
    tags: "3D | Casual | First Person | Third Person",
    thumbnail: "img/thumbnails/no-thumbnail-minimal.png",
    description: "Upward is a fast-paced competitive experience where players face off in 5 unique rounds, each testing different skills. Hone your mechanics in the Building Practice Arena, race upward in a vertical build challenge, survive the deadly rising lava, and unleash chaos in the elimination rounds. Every match is a new chance to dominate the arena!",
    screenshots: [
      "img/screenshots/ue/ue-tpdemo-1.png",
      "img/screenshots/ue/ue-tpdemo-2.png",
      "img/screenshots/ue/ue-tpdemo-3.png"
    ],
    link: "https://sirreyyy.itch.io/thirdperson-demo"
  }
};

const uefnGameData = {
  "uefn-hotel": {
    title: "The Endless Hotel",
    tags: "Arcade | Casual | Horror | Single Player",
    thumbnail: "img/thumbnails/UEFN-Hotel.png",
    description: "The Endless Hotel is a surreal, atmospheric experience that plunges players into an infinite hotel filled with eerie corridors, shifting rooms, and haunting mysteries. With its unsettling ambiance, anomalies, and ever-changing layout, it offers a unique blend of exploration and psychological horror.",
    screenshots: [
      "img/screenshots/uefn/uefn-hotel-1.png",
      "img/screenshots/uefn/uefn-hotel-2.png",
      "img/screenshots/uefn/uefn-hotel-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/1910-8664-1172"
  },
  "uefn-elevator": {
    title: "1 vs. 100",
    tags: "Arcade | Casual | Single Player | Shooter",
    thumbnail: "img/thumbnails/UEFN-Elevator.png",
    description: "Elevator Tower Escape lets you race against time in this arcade-inspired shooter! Armed with your trusty Mammoth Pistol and unlimited ammo, search for keycards hidden throughout a guard-infested tower. Outmaneuver 100 enemies, collect the keys, and escape before the timer hits zero.",
    screenshots: [
      "img/screenshots/uefn/uefn-elevator-1.png",
      "img/screenshots/uefn/uefn-elevator-2.png",
      "img/screenshots/uefn/uefn-elevator-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/7919-4258-3271"
  },
  "uefn-deathmatch": {
    title: "Deathmatch Classic",
    tags: "Arcade | Arena | Casual | Teams",
    thumbnail: "img/thumbnails/UEFN-Deathmatch.png",
    description: "Deathmatch Classic is a fast-paced, team-based shooter inspired by a classic cs map. With unlimited ammo, quick loadouts, and no room for hesitation, it’s chaos at its finest—perfect for settling old scores in a hail of bullets.",
    screenshots: [
      "img/screenshots/uefn/uefn-deathmatch-1.png",
      "img/screenshots/uefn/uefn-deathmatch-2.png",
      "img/screenshots/uefn/uefn-deathmatch-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/7984-3984-6041"
  },
  "uefn-wmtissue": {
    title: "Where's My Tissue?",
    tags: "Arcade | Casual | Objective | Teams",
    thumbnail: "img/thumbnails/UEFN-WMTissue.png",
    description: "Where’s My Tissue is a chaotic, arcade-inspired multiplayer game where players switch between two roles: Roll Raiders, who race around collecting tissue rolls, and Wipe Warriors, who hunt them down with scythes. Navigate an upgraded map, outsmart your opponents, and switch sides after each round to keep the action fresh.",
    screenshots: [
      "img/screenshots/uefn/uefn-wmtissue-1.png",
      "img/screenshots/uefn/uefn-wmtissue-2.png",
      "img/screenshots/uefn/uefn-wmtissue-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/9942-6114-0517"
  },
  "uefn-kots": {
    title: "King of the Swords",
    tags: "1v1 | Arena | Competitive | Melee",
    thumbnail: "img/thumbnails/UEFN-Kots.png",
    description: "King of the Sword is the ultimate sword-fighting tournament, where players battle through intense 1v1 duels in a high-stakes, bracket-style format. No guns—just blades, reflexes, and pure skill. Start as a novice, climb your way through the ranks, and claim the throne as the Grand Champion. Only one can wear the crown.",
    screenshots: [
      "img/screenshots/uefn/uefn-kots-1.png",
      "img/screenshots/uefn/uefn-kots-2.png",
      "img/screenshots/uefn/uefn-kots-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/3202-1287-6622"
  },
  "uefn-pachunt": {
    title: "PacHunt",
    tags: "Battle | Competitive | Free for All | Gunfight",
    thumbnail: "img/thumbnails/UEFN-PacHunt.png",
    description: "Pachunt drops you into a wild Free-For-All arena with no building, just pure survival instinct. Navigate a massive maze, adapt to random weapons on each respawn, and fight to control unlocking weapon caches. It’s fast, it’s unpredictable, and it’s every player for themselves. Be the PAC — hunt or be hunted.",
    screenshots: [
      "img/screenshots/uefn/uefn-pachunt-1.png",
      "img/screenshots/uefn/uefn-pachunt-2.png",
      "img/screenshots/uefn/uefn-pachunt-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/7123-4441-8086"
  },
  "uefn-labescape": {
    title: "Lab Escape",
    tags: "Casual | Just for Fun | Melee | Teams",
    thumbnail: "img/thumbnails/UEFN-LabEscape.png",
    description: "Lab Escape is a high-stakes team challenge set inside a mysterious Laboratory Arena. Work together to call in supply drops, unlock gates, and retrieve the keycard—but beware: you’ll need to decide whether to fight or flee. Will your team escape... or be eliminated trying?",
    screenshots: [
      "img/screenshots/uefn/uefn-labescape-1.png",
      "img/screenshots/uefn/uefn-labescape-2.png",
      "img/screenshots/uefn/uefn-labescape-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/7623-7293-7581"
  },
  "uefn-boxfight": {
    title: "Melee Boxfight",
    tags: "Arena | Boxfight | Free for All | Melee",
    thumbnail: "img/thumbnails/UEFN-BoxFight.png",
    description: "Melee Weapons Only Boxfight Arena drops players into a classic box fight arena—but with a twist: it’s melee weapons only. Battle in a fast-paced free-for-all, dodge the incoming storm, and fight to be the last one standing. No guns, just grit.",
    screenshots: [
      "img/screenshots/uefn/uefn-boxfight-1.png",
      "img/screenshots/uefn/uefn-boxfight-2.png",
      "img/screenshots/uefn/uefn-boxfight-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/0630-7567-1391"
  },
  "uefn-upward": {
    title: "Upward",
    tags: "Arena | Building | Casual | Free for All",
    thumbnail: "img/thumbnails/UEFN-Upward.png",
    description: "Upward is a fast-paced competitive experience where players face off in 5 unique rounds, each testing different skills. Hone your mechanics in the Building Practice Arena, race upward in a vertical build challenge, survive the deadly rising lava, and unleash chaos in the elimination rounds. Every match is a new chance to dominate the arena!",
    screenshots: [
      "img/screenshots/uefn/uefn-upward-1.png",
      "img/screenshots/uefn/uefn-upward-2.png",
      "img/screenshots/uefn/uefn-upward-3.png"
    ],
    link: "https://www.fortnite.com/@sirreyyy/3511-2783-0218"
  }
};

// Helper
function extractMapCode(link) {
  const parts = link.split("/");
  return parts.pop();
}

const galleryImageTransitions = new WeakMap();
function crossfadeGalleryImage(image, source) {
  source = themedThumbnail(source);
  const previous = galleryImageTransitions.get(image);
  previous?.outgoing?.remove();
  const state = {};
  galleryImageTransitions.set(image, state);

  if (image.parentElement && image.complete && image.naturalWidth &&
      image.getAttribute('src') !== source &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const outgoing = image.cloneNode(false);
    outgoing.removeAttribute('id');
    outgoing.classList.add('gallery-image-outgoing');
    outgoing.alt = '';
    outgoing.setAttribute('aria-hidden', 'true');
    Object.assign(outgoing.style, {
      position: 'absolute', left: `${image.offsetLeft}px`, top: `${image.offsetTop}px`,
      width: `${image.offsetWidth}px`, height: `${image.offsetHeight}px`,
      transform: 'none', transition: 'none'
    });
    image.after(outgoing);
    state.outgoing = outgoing;
  }

  image.src = source;
  if (state.outgoing) {
    image.decode().catch(() => {}).then(() => {
      if (galleryImageTransitions.get(image) !== state || !image.isConnected) {
        state.outgoing.remove();
        return;
      }
      const fade = state.outgoing.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 300, easing: 'ease-in-out', fill: 'forwards'
      });
      fade.finished.catch(() => {}).finally(() => state.outgoing.remove());
    });
  }
}

function openImageLightbox(imageList, startIndex, gameTitle) {
  document.querySelector(".image-lightbox")?.remove();

  let currentIndex = startIndex;
  const previousOverflow = document.body.style.overflow;

  const overlay = document.createElement("div");
  overlay.className = "image-lightbox";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", `${gameTitle} image viewer`);

  const content = document.createElement("div");
  content.className = "image-lightbox-content";

  const image = document.createElement("img");
  image.className = "image-lightbox-image";
  image.alt = gameTitle;

  const previousButton = document.createElement("button");
  previousButton.type = "button";
  previousButton.className = "image-lightbox-arrow previous";
  previousButton.setAttribute("aria-label", "Previous image");
  previousButton.textContent = "‹";

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "image-lightbox-arrow next";
  nextButton.setAttribute("aria-label", "Next image");
  nextButton.textContent = "›";

  function updateLightboxImage() {
    crossfadeGalleryImage(image, imageList[currentIndex]);
  }

  function showPreviousImage() {
    currentIndex = (currentIndex - 1 + imageList.length) % imageList.length;
    updateLightboxImage();
  }

  function showNextImage() {
    currentIndex = (currentIndex + 1) % imageList.length;
    updateLightboxImage();
  }

  function closeLightbox() {
    document.removeEventListener("keydown", handleLightboxKeydown);
    document.body.style.overflow = previousOverflow;
    overlay.remove();
  }

  function handleLightboxKeydown(event) {
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPreviousImage();
    if (event.key === "ArrowRight") showNextImage();
  }

  previousButton.addEventListener("click", showPreviousImage);
  nextButton.addEventListener("click", showNextImage);
  overlay.addEventListener("click", event => {
    if (!event.target.closest(".image-lightbox-content")) closeLightbox();
  });
  document.addEventListener("keydown", handleLightboxKeydown);

  updateLightboxImage();
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "image-lightbox-close";
  closeButton.textContent = "Close ×";
  closeButton.addEventListener("click", closeLightbox);
  content.append(previousButton, image, nextButton, closeButton);
  overlay.appendChild(content);
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";
}

// Card creation
function createCard(game, gameId) {
  const card = document.createElement("div");
  card.className = "card";
  card.id = `game-${gameId}`;

  // =========================
  // IMAGE CAROUSEL WRAPPER
  // =========================
  const media = document.createElement("div");
  media.className = "card-media";

  const imageList = game.screenshots?.length
    ? [game.thumbnail || FALLBACK_THUMBNAIL, ...game.screenshots]
    : [game.thumbnail || FALLBACK_THUMBNAIL];

  let currentIndex = 0;

  const img = document.createElement("img");
  img.src = themedThumbnail(imageList[0]);
  img.alt = game.title;
  img.loading = "lazy";
  img.addEventListener("click", () => {
    openImageLightbox(imageList, currentIndex, game.title);
  });

  media.appendChild(img);

  // LEFT ARROW
  const left = document.createElement("button");
  left.className = "media-arrow left";
  left.setAttribute("aria-label", "Previous screenshot");
  left.innerHTML = "‹";

  // RIGHT ARROW
  const right = document.createElement("button");
  right.className = "media-arrow right";
  right.setAttribute("aria-label", "Next screenshot");
  right.innerHTML = "›";

  function updateImage() {
    crossfadeGalleryImage(img, imageList[currentIndex]);
  }

  left.onclick = (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + imageList.length) % imageList.length;
    updateImage();
  };

  right.onclick = (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % imageList.length;
    updateImage();
  };

  media.appendChild(left);
  media.appendChild(right);

  // =========================
  // INFO SECTION
  // =========================
  const info = document.createElement("div");
  info.className = "card-info";

  info.innerHTML = `
    <h3 class="game-title">${game.title}</h3>
    <p class="game-tags">${game.tags}</p>
    <p class="description">${game.description}</p>
  `;

  // PLAY BUTTON
  const playBtn = document.createElement("a");
  playBtn.href = game.link;
  playBtn.target = "_blank";
  playBtn.rel = "noopener noreferrer";
  playBtn.className = "play-btn";
  playBtn.textContent = "Play";

  playBtn.addEventListener("click", () => {
    achievementManager.unlock("play");
  });

  info.appendChild(playBtn);

  // BUILD CARD
  card.appendChild(media);
  card.appendChild(info);

  // =========================
  // HOVER RESET BEHAVIOR
  // =========================
  card.addEventListener("mouseleave", () => {
    currentIndex = 0;
    updateImage();
  });

  return card;
}

// Gallery builder
function buildGallery(galleryId, gameData) {
  const gallery = document.getElementById(galleryId);
  if (!gallery) return;

  Object.entries(gameData).forEach(([gameId, game]) => {
    gallery.appendChild(createCard(game, gameId));
  });
}

// Build all galleries
buildGallery("unityGameGallery", unityGameData);
buildGallery("godotGameGallery", godotGameData);
buildGallery("unrealGameGallery", unrealGameData);
buildGallery("phaserGameGallery", phaserGameData);
buildGallery("uefnGameGallery", uefnGameData);

// Screenshot zoom effect (kept as-is)
document.addEventListener('mouseover', function(e) {
  if (e.target.matches('.screenshot-strip img')) {
    const cardDetails = e.target.closest('.card-details');
    const existingZoom = cardDetails.querySelector('.zoomed-center');
    if (existingZoom) existingZoom.remove();

    const zoomed = e.target.cloneNode(true);
    zoomed.classList.add('zoomed-center');
    cardDetails.appendChild(zoomed);
  }
});

document.addEventListener('mouseleave', function(e) {
  if (e.target.classList && e.target.classList.contains('card-details')) {
    const zoomed = e.target.querySelector('.zoomed-center');
    if (zoomed) zoomed.remove();
  }
}, true);

// UI helpers
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const allGames = {
    ...uefnGameData,
    ...unityGameData,
    ...godotGameData,
    ...unrealGameData,
    ...phaserGameData
};

function getEngine(gameID){
    if(gameID.startsWith("phaser-") || gameID.startsWith("ph-"))
        return "Phaser";
    if(gameID.startsWith("uefn"))
        return "Unreal Editor for Fortnite";
    if(gameID.startsWith("unity"))
        return "Unity";
    if(gameID.startsWith("gd"))
        return "Godot";
    if(gameID.startsWith("ue"))
        return "Unreal Engine";
    return "";
}

let featuredIndex = 0;
let featuredTimer;
let featuredProgressFrame;
let featuredPaused = false;

let featuredImageVersion = 0;
function updateFeaturedImage(image, game) {
    const version = ++featuredImageVersion;
    const source = themedThumbnail(game.thumbnail || FALLBACK_THUMBNAIL);
    const previous = image.parentElement.querySelector('.featured-image-outgoing');
    previous?.remove();

    let outgoing;
    if (image.complete && image.naturalWidth && image.getAttribute('src') !== source &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        outgoing = image.cloneNode(false);
        outgoing.removeAttribute('id');
        outgoing.className = 'featured-image-outgoing';
        outgoing.alt = '';
        outgoing.setAttribute('aria-hidden', 'true');
        outgoing.style.height = `${image.getBoundingClientRect().height}px`;
        image.after(outgoing);
    }

    image.src = source;
    image.alt = game.title;
    if (outgoing) {
        // Keep the previous image visible until the incoming image is decoded.
        image.decode().catch(() => {}).then(() => {
            if (version !== featuredImageVersion) { outgoing.remove(); return; }
            const fade = outgoing.animate([{ opacity: 1 }, { opacity: 0 }], {
                duration: 300, easing: 'ease-in-out', fill: 'forwards'
            });
            fade.finished.catch(() => {}).finally(() => outgoing.remove());
        });
    }
}

function showFeatured(id) {

    const game = allGames[id];
    if (!game) return;

    // Hero content
    const image = document.getElementById("featuredImage");
    const title = document.getElementById("featuredTitle");
    const description = document.getElementById("featuredDescription");
    const engine = document.getElementById("featuredEngine");

    if (image) updateFeaturedImage(image, game);
    if (title) title.textContent = game.title;
    if (description) description.textContent = game.description;
    if (engine) engine.textContent = getEngine(id);

    const currentIndex = featuredGames.indexOf(id);
    document.getElementById("featuredCounter").textContent = `${currentIndex + 1} / ${featuredGames.length}`;
    document.querySelectorAll(".featured-dot").forEach((dot, index) => {
        dot.setAttribute("aria-pressed", String(index === currentIndex));
    });

}

function scrollToGame(id) {
    const card = document.getElementById(`game-${id}`);
    if (!card) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    card.scrollIntoView({ behavior, block: "center" });
}
function getEngineLogo(id){
    if(id.startsWith("phaser-") || id.startsWith("ph-"))
        return "img/logo/browser.png";

    if(id.startsWith("uefn"))
        return "img/logo/uefn.png";

    if(id.startsWith("unity"))
        return "img/logo/unity.png";

    if(id.startsWith("gd"))
        return "img/logo/godot.png";

    if(id.startsWith("ue"))
        return "img/logo/ue.png";

}

function createFeatured(){
    showFeatured(featuredGames[0]);
    restartFeaturedTimer();
}

function restartFeaturedTimer(){

    clearTimeout(featuredTimer);
    cancelAnimationFrame(featuredProgressFrame);
    if (featuredPaused || document.hidden) return;

    featuredTimer=setTimeout(()=>{

        featuredIndex++;

        if(featuredIndex>=featuredGames.length)
            featuredIndex=0;

        showFeatured(featuredGames[featuredIndex]);

        restartFeaturedTimer();

    },6000);

}

createFeatured();



//---- Achievements ----

// Welcome
window.addEventListener("load",()=>{
    setTimeout(()=>{
        unlockAchievement(
          "welcome",
          "Welcome!",
          "Started exploring my portfolio."
      );
    },800);
});

// Responsive navigation and featured controls.
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("siteNav");
navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") !== "true";
  navToggle.setAttribute("aria-expanded", String(expanded));
  siteNav.classList.toggle("open", expanded);
});
siteNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});
const pauseButton = document.getElementById("featuredPause");
function updateFeaturedPause() {
  pauseButton.textContent = featuredPaused ? "Resume rotation" : "Pause rotation";
  pauseButton.setAttribute("aria-pressed", String(featuredPaused));
  restartFeaturedTimer();
}
pauseButton.addEventListener("click", () => {
  featuredPaused = !featuredPaused;
  updateFeaturedPause();
});
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  featuredPaused = true;
  updateFeaturedPause();
}



// Use the portfolio placeholder if a game image is unavailable.
document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  if (!image.matches(".card-media img, .featured-image, .featured-item img, .image-lightbox-image")) return;
  const fallback = themedThumbnail(FALLBACK_THUMBNAIL);
  if (image.getAttribute("src") !== fallback) image.src = fallback;
}, true);


// Featured carousel: buttons, direct selection, and horizontal touch swipes.
function selectFeatured(index) {
  featuredIndex = (index + featuredGames.length) % featuredGames.length;
  showFeatured(featuredGames[featuredIndex]);
  document.getElementById("featuredAnnouncement").textContent = `${allGames[featuredGames[featuredIndex]].title}, game ${featuredIndex + 1} of ${featuredGames.length}`;
  restartFeaturedTimer();
}
const featuredDots = document.getElementById("featuredDots");
featuredGames.forEach((id, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "featured-dot";
  dot.setAttribute("aria-label", `Show ${allGames[id].title}`);
  dot.setAttribute("aria-pressed", String(index === featuredIndex));
  dot.addEventListener("click", () => selectFeatured(index));
  featuredDots.appendChild(dot);
});
document.getElementById("featuredPrevious").addEventListener("click", () => selectFeatured(featuredIndex - 1));
document.getElementById("featuredNext").addEventListener("click", () => selectFeatured(featuredIndex + 1));
const featuredHero = document.querySelector(".featured-hero");
let swipeStart;
featuredHero.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch" && !event.target.closest("button, a")) {
    swipeStart = { x: event.clientX, y: event.clientY };
  }
});
featuredHero.addEventListener("pointerup", event => {
  if (!swipeStart) return;
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    selectFeatured(featuredIndex + (dx < 0 ? 1 : -1));
  }
});
featuredHero.addEventListener("pointercancel", () => { swipeStart = null; });
document.addEventListener("visibilitychange", restartFeaturedTimer);
document.addEventListener("visibilitychange", restartFeaturedTimer);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.focus();
  }
});

// Discard the mobile menu state when crossing between mobile and desktop.
const mobileNavigationQuery = window.matchMedia("(max-width: 760px)");
mobileNavigationQuery.addEventListener("change", () => {
  siteNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});



// Persist a manual theme choice without changing gallery or logo assets.
const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme) {
  const selected = theme === "sol" ? "sol" : "luna";
  document.documentElement.dataset.theme = selected;
  document.querySelector(".brand-logo").src = selected === "luna" ? "img/SirReyyy-luna.png" : "img/SirReyyy-light.png";
  document.querySelectorAll("img").forEach(image => {
    const source = image.getAttribute("src");
    if (source === FALLBACK_THUMBNAIL || source === "img/thumbnails/no-thumbnail-luna.png") {
      image.src = themedThumbnail(source);
    }
  });
  document.getElementById("themeName").textContent = selected === "sol" ? "Sol" : "Luna";
  document.getElementById("themeSymbol").textContent = selected === "sol" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", `Switch to ${selected === "sol" ? "Luna" : "Sol"} theme`);
  themeToggle.setAttribute("title", `Current theme: ${selected === "sol" ? "Sol" : "Luna"}`);
}
applyTheme(document.documentElement.dataset.theme);
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "luna" ? "sol" : "luna";
  applyTheme(theme);
  try { localStorage.setItem("project-z-theme", theme); } catch (_) { /* Storage may be disabled. */ }
});

function themedThumbnail(source) {
  if (source !== FALLBACK_THUMBNAIL && source !== "img/thumbnails/no-thumbnail-luna.png") return source;
  return document.documentElement.dataset.theme === "sol" ? "img/thumbnails/no-thumbnail-luna.png" : FALLBACK_THUMBNAIL;
}


