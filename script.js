

// ================= Elements & Variables =================
var homeSec;
var step1Sec;
var step2Sec;
var resultsSec;

var verifyForm;
var verifyError;
var idFileInput;
var idPreviewBox;
var idFileName;
var idPreviewImg;

var quizForm;
var quizError;
var resultsTitle;
var resultsSubtitle;
var destinationsGrid;

var spotModal;
var closeModal;
var selectSpot;

var fallbackImg = "pictures/shutterstock_2248395735.webp";
var traveler = { fullName: "", from: "", idFileName: "" };
var previewUrl = "";
var shownSpots = [];
var activeIndex = null;

// ================= DESTINATION DATABASE BY CATEGORY =================
var destinations = {
  beaches: [
    {
      name: "Boracay Island (White Beach)",
      img: "pictures/istockphoto-533554773-612x612.jpg",
      desc: "World-famous for powder-soft white sand, crystal-clear shallow turquoise waters, and flat beach paths.",
      agency: "Boracay Island Hopping & Tours Inc. (Station 2 Office)",
      price: "₱8,500 - ₱15,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "El Nido, Palawan",
      img: "pictures/LUXURY-RESORTS-EL-NIDO-PALAWAN-69164847-2.jpg",
      desc: "Dramatic limestone cliffs, hidden lagoons, secret marine sanctuaries, and pristine coral reefs.",
      agency: "Palawan Explorer Expeditions (Corong-Corong)",
      price: "₱10,200 - ₱18,500 / person (3 Days / 2 Nights)"
    },
    {
      name: "Siargao Island",
      img: "pictures/Siargao-Island-Page-Hero-cloud9-surfer-boardwalk-perspective.webp",
      desc: "The surfing capital of the Philippines featuring iconic palm forests, tidal rock pools, and island vibes.",
      agency: "Cloud 9 Siargao Travel Ventures (General Luna)",
      price: "₱9,000 - ₱16,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Panglao Island, Bohol",
      img: "pictures/images.jpeg",
      desc: "Fine white sand beaches paired with world-class dolphin watching and easy senior-friendly coastal walks.",
      agency: "Bohol Countryside & Beach Tours (Tagbilaran)",
      price: "₱7,500 - ₱13,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Coron, Palawan",
      img: "pictures/images (1).jpeg",
      desc: "Dramatic limestone karsts, emerald lagoons, and world-famous shipwreck diving sites.",
      agency: "Coron Bay Island & Lagoon Tours",
      price: "₱9,500 - ₱17,500 / person (3 Days / 2 Nights)"
    },
    {
      name: "Siquijor Island (Paliton Beach & Cambugahay Falls)",
      img: "pictures/images (2).jpeg",
      desc: "Known for white sand beaches like Paliton, multi-tiered turquoise waterfalls at Cambugahay, cliff jumping at Salagdoong, and a laid-back island atmosphere.",
      agency: "Siquijor Coastal & Island Guides (San Juan)",
      price: "₱6,000 - ₱11,500 / person (3 Days / 2 Nights)"
    }
  ],
  mountain: [
    {
      name: "Baguio City (The Summer Capital)",
      img: "pictures/images (3).jpeg",
      desc: "Cool mountain breeze, pine-scented parks, historical landmarks, and rich local crafts and coffee shops.",
      agency: "Cordillera Highlands Travel Agency (Session Road)",
      price: "₱5,500 - ₱10,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Sagada, Mountain Province",
      img: "pictures/Sagada-44.jpg",
      desc: "Famous hanging coffins, tranquil limestone caves, sea of clouds viewpoints, and pine forests.",
      agency: "Sagada Genuine Guides Association",
      price: "₱6,500 - ₱12,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Rizal Mountain Escapes (Tanay)",
      img: "pictures/images (4).jpeg",
      desc: "Accessible weekend mountain retreats featuring cascading waterfalls, sea of clouds, and rock formations.",
      agency: "Sierra Madre Trail & Tour Services",
      price: "₱3,000 - ₱6,000 / person (2 Days / 1 Night)"
    },
    {
      name: "Mt. Apo Natural Park, Davao",
      img: "pictures/images (5).jpeg",
      desc: "The highest mountain in the Philippines boasting grand mossy forests, hot springs, and rare eagles.",
      agency: "Davao Apo Peak Expeditions",
      price: "₱8,000 - ₱14,000 / person (4 Days / 3 Nights)"
    },
    {
      name: "Banaue & Batad Rice Terraces, Ifugao",
      img: "pictures/images (6).jpeg",
      desc: "Towering highland rice terraces, scenic mountain viewpoints, and guided village trails.",
      agency: "Ifugao Highland Treks & Tours",
      price: "₱6,500 - ₱12,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Mt. Pinatubo, Zambales",
      img: "pictures/images (7).jpeg",
      desc: "Rugged volcanic valleys, 4x4 off-road rides, and a serene highland crater lake.",
      agency: "Pinatubo Crater Trail Operators",
      price: "₱3,500 - ₱6,500 / person (2 Days / 1 Night)"
    }
  ],
  culture: [
    {
      name: "Vigan Historic City, Ilocos Sur",
      img: "pictures/images (8).jpeg",
      desc: "UNESCO World Heritage site featuring cobblestone streets, preserved Spanish-colonial architecture, and horse-drawn kalesas.",
      agency: "Ilocos Heritage & Cultural Tours",
      price: "₱5,500 - ₱10,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Intramuros, Manila",
      img: "pictures/images (9).jpeg",
      desc: "The historic walled city of Manila housing centuries-old churches, museums, and Fort Santiago fortifications.",
      agency: "Manila Walled City Walk Coordinators",
      price: "₱3,000 - ₱6,500 / person (2 Days / 1 Night)"
    },
    {
      name: "Iloilo City & Guimaras Heritage",
      img: "pictures/images (10).jpeg",
      desc: "Grand neoclassical mansions, world-renowned local cuisine (La Paz Batchoy), and pristine mango orchards.",
      agency: "Panay Culinary & Heritage Bureau",
      price: "₱6,000 - ₱11,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Cebu City (Queen City of the South)",
      img: "pictures/images (11).jpeg",
      desc: "Home to Magellan's Cross, Basilica del Santo Niño, delicious local lechon, and historical museums.",
      agency: "Cebu Heritage & City Express",
      price: "₱5,000 - ₱9,500 / person (3 Days / 2 Nights)"
    },
    {
      name: "Taal Heritage Town, Batangas",
      img: "pictures/images (12).jpeg",
      desc: "Historic town featuring classic ancestral homes, grand stone churches, and local heritage crafts.",
      agency: "Taal Heritage & Cultural Walkers",
      price: "₱3,200 - ₱6,500 / person (2 Days / 1 Night)"
    },
    {
      name: "Dapitan City, Zamboanga del Norte",
      img: "pictures/images (13).jpeg",
      desc: "Historical city rich in Philippine heritage landmarks, coastal parks, and local traditions.",
      agency: "Dapitan Heritage & Coastal Tours",
      price: "₱5,000 - ₱9,500 / person (3 Days / 2 Nights)"
    }
  ],
  nature: [
    {
      name: "Pagsanjan Falls, Laguna",
      img: "pictures/images (14).jpeg",
      desc: "Thrilling dugout canoe boat ride passing through steep river gorges leading to a majestic roaring waterfall.",
      agency: "Laguna Gorge Adventure Operators",
      price: "₱4,000 - ₱7,500 / person (2 Days / 1 Night)"
    },
    {
      name: "Kawasan Falls, Badian, Cebu",
      img: "pictures/images (15).jpeg",
      desc: "Multi-tiered turquoise freshwater waterfalls nestled in lush jungle canyons with optional bamboo raft rides.",
      agency: "Cebu Canyon Eco-Adventure Services",
      price: "₱5,500 - ₱10,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Puerto Princesa Subterranean River",
      img: "pictures/images (16).jpeg",
      desc: "UNESCO World Heritage underground river flowing directly through a spectacular cave system filled with stalactites.",
      agency: "Palawan Underground River Office",
      price: "₱6,500 - ₱12,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Chocolate Hills, Bohol",
      img: "pictures/images (17).jpeg",
      desc: "Over 1,260 symmetrical cone-shaped limestone mounds that turn rich chocolate brown during dry season.",
      agency: "Bohol Countryside & Nature Tours",
      price: "₱6,000 - ₱11,000 / person (3 Days / 2 Nights)"
    },
    {
      name: "Moalboal, Cebu",
      img: "pictures/images (18).jpeg",
      desc: "Vibrant marine life with famous sardine runs, sea turtle spots, and lush coastal nature.",
      agency: "Moalboal Reef & Canyon Adventures",
      price: "₱5,500 - ₱10,500 / person (3 Days / 2 Nights)"
    },
    {
      name: "Camiguin Island",
      img: "pictures/images (19).jpeg",
      desc: "Lush volcanic island known for cascading waterfalls, hot and cold springs, and scenic nature spots.",
      agency: "Camiguin Volcano & Nature Tours",
      price: "₱6,000 - ₱11,500 / person (3 Days / 2 Nights)"
    }
  ]
};

// ================= PAGE NAVIGATION & ERROR HELPERS =================

// Switches visible page section ("home", "step1", "step2", or "results")
function showSection(sectionName) {
  homeSec.className = "home-hero hidden";
  step1Sec.className = "card hidden";
  step2Sec.className = "card hidden";
  resultsSec.className = "hidden";

  if (sectionName === "home") {
    homeSec.className = "home-hero";
    document.body.className = "home-active";
  } else if (sectionName === "step1") {
    step1Sec.className = "card";
    document.body.className = "";
  } else if (sectionName === "step2") {
    step2Sec.className = "card";
    document.body.className = "";
  } else if (sectionName === "results") {
    resultsSec.className = "";
    document.body.className = "";
  }

  window.scrollTo(0, 0);
}

// Shows or clears a form validation error message
function showError(element, message) {
  if (message === "") {
    element.innerHTML = "";
    element.className = "error-msg hidden";
  } else {
    element.innerHTML = message;
    element.className = "error-msg";
  }
}

// ================= STEP 1: ID UPLOAD & VERIFICATION =================

// Releases object URL and hides the ID preview box
function clearPreview() {
  if (previewUrl !== "") {
    URL.revokeObjectURL(previewUrl);
    previewUrl = "";
  }
  idPreviewBox.className = "id-preview-box hidden";
  idPreviewImg.src = "";
  idFileName.innerHTML = "";
}

// Validates selected ID file and renders an image preview
function onIdChange() {
  var file = idFileInput.files[0];
  if (!file) {
    clearPreview();
    return;
  }

  if (file.type.indexOf("image/") !== 0) {
    clearPreview();
    idFileInput.value = "";
    showError(verifyError, "Please upload a valid image (JPG, PNG, or WEBP).");
    return;
  }

  showError(verifyError, "");
  if (previewUrl !== "") {
    URL.revokeObjectURL(previewUrl);
  }
  previewUrl = URL.createObjectURL(file);
  idFileName.innerHTML = "Uploaded ID: " + file.name;
  idPreviewImg.src = previewUrl;
  idPreviewBox.className = "id-preview-box";
}

// Validates Step 1 inputs, saves traveler info, and advances to Step 2
function onVerifySubmit(e) {
  e.preventDefault();
  var fullName = document.getElementById("traveler-name").value.trim();
  var from = document.getElementById("traveler-from").value.trim();
  var file = idFileInput.files[0];

  if (fullName === "" || from === "") {
    showError(verifyError, "Please enter your full name and where you are from.");
    return;
  }

  if (!file || file.type.indexOf("image/") !== 0) {
    showError(verifyError, "Please upload a valid picture ID.");
    return;
  }

  showError(verifyError, "");
  traveler.fullName = fullName;
  traveler.from = from;
  traveler.idFileName = file.name;
  showSection("step2");
}

// ================= STEP 2 & 3: QUIZ MATCHING & RESULTS =================

// Maps Question 1 value to destination key and display label
function getCategoryInfo(q1Value) {
  switch (q1Value) {
    case "1":
      return { key: "beaches", label: "Tropical Beaches & Islands" };
    case "2":
      return { key: "mountain", label: "Mountains & Highlands" };
    case "3":
      return { key: "culture", label: "Heritage Towns & Culture" };
    case "4":
      return { key: "nature", label: "Nature, Waterfalls & Adventure" };
    default:
      return { key: "beaches", label: "Tropical Beaches & Islands" };
  }
}

// Validates quiz answers and builds the top 6 destination cards
function onQuizSubmit(e) {
  e.preventDefault();
  var q1 = document.getElementById("q1").value;
  var q2 = document.getElementById("q2").value;
  var q3 = document.getElementById("q3").value;
  var q4 = document.getElementById("q4").value;

  if (q1 === "" || q2 === "" || q3 === "" || q4 === "") {
    showError(quizError, "Please answer all 4 questions.");
    return;
  }

  showError(quizError, "");
  var chosen = getCategoryInfo(q1);
  shownSpots = destinations[chosen.key].slice(0, 6);
  activeIndex = null;

  resultsTitle.innerHTML = "Top 6 " + chosen.label + " Destinations";
  resultsSubtitle.innerHTML =
    "Prepared for " + traveler.fullName + " (from " + traveler.from + ") &bull; Verified ID: " + traveler.idFileName;

  var cardsHtml = "";
  for (var i = 0; i < shownSpots.length; i++) {
    var place = shownSpots[i];
    var imgSrc = place.img ? place.img : fallbackImg;

    cardsHtml +=
      '<article class="destination-card" data-index="' + i + '">' +
        '<img src="' + imgSrc + '" alt="' + place.name + '" onerror="this.onerror=null;this.src=\'' + fallbackImg + '\';" />' +
        '<div class="card-body">' +
          '<span class="badge">#' + (i + 1) + " Pick</span>" +
          "<h3>" + place.name + "</h3>" +
          "<p>" + place.desc + "</p>" +
          "<p><strong>Partner Agency:</strong> " + place.agency + "</p>" +
          '<div class="price-tag">' + place.price + "</div>" +
        "</div>" +
      "</article>";
  }

  destinationsGrid.innerHTML = cardsHtml;
  showSection("results");
}

// ================= DESTINATION MODAL & SELECTION =================

// Opens modal with full details for the clicked destination card
function onGridClick(e) {
  var card = e.target.closest(".destination-card");
  if (!card) {
    return;
  }

  activeIndex = parseInt(card.getAttribute("data-index"), 10);
  var spot = shownSpots[activeIndex];
  if (!spot) {
    return;
  }

  var modalImg = document.getElementById("modal-img");
  modalImg.src = spot.img ? spot.img : fallbackImg;
  modalImg.alt = spot.name;
  modalImg.onerror = function () {
    modalImg.onerror = null;
    modalImg.src = fallbackImg;
  };

  document.getElementById("modal-title").innerHTML = spot.name;
  document.getElementById("modal-desc").innerHTML = spot.desc;
  document.getElementById("modal-agency").innerHTML = spot.agency;
  document.getElementById("modal-price").innerHTML = spot.price;
  spotModal.className = "spot-modal";
}

// Marks the currently opened destination as selected and closes modal
function onSelectSpot() {
  if (activeIndex === null) {
    return;
  }

  var cards = document.querySelectorAll(".destination-card");
  for (var i = 0; i < cards.length; i++) {
    if (i === activeIndex) {
      cards[i].className = "destination-card selected";
    } else {
      cards[i].className = "destination-card";
    }
  }

  spotModal.className = "spot-modal hidden";
}

// Closes the destination modal without changing selection
function closeSpotModal() {
  spotModal.className = "spot-modal hidden";
}

// ================= RESET & INITIALIZATION =================

// Resets forms, state, and errors back to the Home screen
function onRestart() {
  verifyForm.reset();
  quizForm.reset();
  clearPreview();
  showError(verifyError, "");
  showError(quizError, "");
  traveler = { fullName: "", from: "", idFileName: "" };
  shownSpots = [];
  activeIndex = null;
  spotModal.className = "spot-modal hidden";
  showSection("home");
}

// Grabs DOM elements and binds navigation, form, and modal event handlers
function initPage() {
  homeSec = document.getElementById("home");
  step1Sec = document.getElementById("step1");
  step2Sec = document.getElementById("step2");
  resultsSec = document.getElementById("results");

  verifyForm = document.getElementById("verify-form");
  verifyError = document.getElementById("verify-error");
  idFileInput = document.getElementById("traveler-id-file");
  idPreviewBox = document.getElementById("id-preview-box");
  idFileName = document.getElementById("id-file-name");
  idPreviewImg = document.getElementById("id-preview-img");

  quizForm = document.getElementById("quiz-form");
  quizError = document.getElementById("quiz-error");
  resultsTitle = document.getElementById("results-title");
  resultsSubtitle = document.getElementById("results-subtitle");
  destinationsGrid = document.getElementById("destinations-grid");

  spotModal = document.getElementById("spot-modal");
  closeModal = document.querySelector(".close-modal");
  selectSpot = document.querySelector(".select-spot");

  document.getElementById("logoHome").onclick = function () { showSection("home"); };
  document.getElementById("navHomeBtn").onclick = function () { showSection("home"); };
  document.getElementById("navPlanBtn").onclick = function () { showSection("step1"); };
  document.getElementById("heroPlanBtn").onclick = function () { showSection("step1"); };
  document.getElementById("backHomeBtn").onclick = function () { showSection("home"); };
  document.getElementById("backStep1Btn").onclick = function () { showSection("step1"); };
  document.getElementById("restartBtn").onclick = onRestart;

  idFileInput.onchange = onIdChange;
  verifyForm.onsubmit = onVerifySubmit;
  quizForm.onsubmit = onQuizSubmit;
  destinationsGrid.onclick = onGridClick;
  selectSpot.onclick = onSelectSpot;
  closeModal.onclick = closeSpotModal;

  spotModal.onclick = function (e) {
    if (e.target === spotModal) {
      closeSpotModal();
    }
  };
}

window.onload = initPage;