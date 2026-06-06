// ===== CONFIGURATION =====
const BUSINESS_WHATSAPP = "994773045788"; // Hədəf WhatsApp nömrəsi (077 304 57 88)

// ===== PRODUCT MODELS DATABASE =====
const models = {
  "unicorn": {
    name: "Unicorn (Mavi)",
    price: "25 AZN",
    images: [
      "images/unicorn/61LfG0isnvL._AC_SX679_.jpg",
      "images/unicorn/61pYHEDsX8L._AC_SX679_.jpg",
      "images/unicorn/71PP4qMO5qL._AC_SX679_.jpg",
      "images/unicorn/71e6gMOysVL._AC_SX679_.jpg"
    ]
  },
  "kepenek": {
    name: "Kəpənək (Çəhrayı)",
    price: "25 AZN",
    images: [
      "images/kepenek/7179DYtOtmL._SX466_.jpg",
      "images/kepenek/717COBOfqOL._SX466_.jpg",
      "images/kepenek/71OpR3QqyCL._SX466_.jpg",
      "images/kepenek/71XxS6WAIsL._SX466_.jpg",
      "images/kepenek/71rxl8thRjL._SX466_.jpg"
    ]
  },
  "ejderha": {
    name: "Əjdaha (Mavi)",
    price: "25 AZN",
    images: [
      "images/ejderha/719ghdcIVIL._SX466_.jpg",
      "images/ejderha/71Fa2SFV-dL._SX466_.jpg",
      "images/ejderha/71Y6M9Hpi3L._SX466_.jpg",
      "images/ejderha/81zhq8ybldL._SX466_.jpg"
    ]
  },
  "tisbaga": {
    name: "Tısbağa (Yaşıl)",
    price: "25 AZN",
    images: [
      "images/tisbaga/71V4Zb+VfzL._SX466_.jpg",
      "images/tisbaga/71bnYK-oGwL._SX466_.jpg",
      "images/tisbaga/71j15FgKS5L._SX466_.jpg",
      "images/tisbaga/71vF8kwrGkL._SX466_.jpg",
      "images/tisbaga/81yfqBWzZoL._SX466_.jpg"
    ]
  }
};

let activeModelKey = "unicorn";
let activeImageIndex = 0; // Tracks which image is currently selected in active model images array

// ===== SELECT PRODUCT MODEL =====
function selectModel(modelName, key) {
  if (!models[key]) return;
  activeModelKey = key;
  activeImageIndex = 0;

  // Update Highlighted Button states
  document.querySelectorAll(".model-opt-card").forEach(function(card) {
    card.classList.remove("active");
  });
  
  const activeBtn = document.getElementById("btn-" + key);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  // Update selected model name text
  document.getElementById("selectedModelName").innerText = modelName;

  // Update active model images & main viewer
  const model = models[key];
  const mainViewer = document.getElementById("mainViewer");
  mainViewer.src = model.images[0];
  mainViewer.alt = model.name;

  // Re-generate Thumbnails
  const thumbContainer = document.getElementById("thumbnailsRow");
  thumbContainer.innerHTML = "";

  model.images.forEach(function(imgSrc, index) {
    const thumb = document.createElement("div");
    thumb.className = "thumb-card" + (index === 0 ? " active" : "");
    thumb.onclick = function() {
      selectThumbnail(imgSrc, index, thumb);
    };

    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = model.name + " Thumbnail " + (index + 1);

    thumb.appendChild(img);
    thumbContainer.appendChild(thumb);
  });
}

// ===== SELECT GALLERY THUMBNAIL =====
function selectThumbnail(imgSrc, index, thumbElement) {
  activeImageIndex = index;
  document.getElementById("mainViewer").src = imgSrc;
  
  document.querySelectorAll(".thumb-card").forEach(function(t) {
    t.classList.remove("active");
  });
  thumbElement.classList.add("active");
}

// ===== LIGHTBOX SYSTEM =====
function openLightbox() {
  const model = models[activeModelKey];
  const lightboxOverlay = document.getElementById("lightboxOverlay");
  const lightboxImg = document.getElementById("lightboxImg");
  
  lightboxImg.src = model.images[activeImageIndex];
  updateLightboxCounter();
  
  lightboxOverlay.style.display = "flex";
  document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeLightbox() {
  document.getElementById("lightboxOverlay").style.display = "none";
  document.body.style.overflow = "auto"; // Re-enable background scrolling
}

function updateLightboxCounter() {
  const model = models[activeModelKey];
  const counter = document.getElementById("lightboxCounter");
  counter.innerText = `${activeImageIndex + 1} / ${model.images.length}`;
}

function nextLightboxImage() {
  const model = models[activeModelKey];
  activeImageIndex = (activeImageIndex + 1) % model.images.length;
  
  document.getElementById("lightboxImg").src = model.images[activeImageIndex];
  updateLightboxCounter();
  
  // Sync page gallery thumbnail active state
  syncPageGalleryState();
}

function prevLightboxImage() {
  const model = models[activeModelKey];
  activeImageIndex = (activeImageIndex - 1 + model.images.length) % model.images.length;
  
  document.getElementById("lightboxImg").src = model.images[activeImageIndex];
  updateLightboxCounter();
  
  // Sync page gallery thumbnail active state
  syncPageGalleryState();
}

// Syncs page main image and active thumbnail card with lightbox state
function syncPageGalleryState() {
  const model = models[activeModelKey];
  const imgSrc = model.images[activeImageIndex];
  
  document.getElementById("mainViewer").src = imgSrc;
  
  const thumbnails = document.querySelectorAll(".thumb-card");
  thumbnails.forEach(function(t, index) {
    t.classList.remove("active");
    if (index === activeImageIndex) {
      t.classList.add("active");
    }
  });
}

// ===== SWIPE GESTURES FOR MOBILE LIGHTBOX =====
let touchStartX = 0;
let touchEndX = 0;

const lightboxOverlayElement = document.getElementById("lightboxOverlay");
if (lightboxOverlayElement) {
  lightboxOverlayElement.addEventListener("touchstart", function(e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightboxOverlayElement.addEventListener("touchend", function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });
}

function handleSwipe() {
  const swipeThreshold = 50; // Minimum distance in pixels to trigger a swipe
  if (touchStartX - touchEndX > swipeThreshold) {
    // Swiped left -> Show next image
    nextLightboxImage();
  } else if (touchEndX - touchStartX > swipeThreshold) {
    // Swiped right -> Show prev image
    prevLightboxImage();
  }
}

// Close lightbox on click outside the image
lightboxOverlayElement.addEventListener("click", function(e) {
  if (e.target === this) {
    closeLightbox();
  }
});

// Close lightbox on escape key
window.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeLightbox();
  }
});

// ===== SUBMIT ORDER VIA WHATSAPP =====
function submitOrder() {
  // Format order message for WhatsApp
  const model = models[activeModelKey];
  const message = `Salam! Saytınızda gördüyüm "${model.name}" (${model.price}) modeli ilə maraqlanıram.`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodedMessage}`;

  // Redirect to WhatsApp
  window.open(whatsappUrl, "_blank");
}

// ===== INITIAL STATE SETUP =====
window.addEventListener("DOMContentLoaded", function() {
  // Load default model
  selectModel("Unicorn (Mavi)", "unicorn");
});
