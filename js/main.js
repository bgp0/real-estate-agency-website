// Harbor & Vale — demo interactions (no external dependencies)
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  function money(value) {
    return "$" + Math.round(value).toLocaleString("en-US");
  }

  // Listings with filtering and sorting
  var listings = [
    { name: "Maple Court Townhouse", where: "Maple Court, Old Town", type: "townhouse", beds: 3, baths: 2, area: 132, price: 425000, badge: "Just listed", art: 1 },
    { name: "Harbour View Apartment", where: "Quayside Parade", type: "apartment", beds: 2, baths: 2, area: 88, price: 310000, badge: "Sea view", art: 3 },
    { name: "The Old Mill House", where: "Mill Lane, Riverside", type: "house", beds: 4, baths: 3, area: 210, price: 685000, badge: "Character", art: 2 },
    { name: "Garden Studio Flat", where: "Fern Close", type: "apartment", beds: 1, baths: 1, area: 46, price: 165000, badge: "First home", art: 4 },
    { name: "Rosewood Family House", where: "Rosewood Avenue", type: "house", beds: 4, baths: 2, area: 176, price: 540000, badge: "Garden", art: 5 },
    { name: "Lighthouse Lane Cottage", where: "Lighthouse Lane", type: "house", beds: 2, baths: 1, area: 74, price: 298000, badge: "Cosy", art: 6 },
    { name: "Skyline Penthouse", where: "Vale Tower, Centre", type: "apartment", beds: 3, baths: 3, area: 154, price: 790000, badge: "Penthouse", art: 3 },
    { name: "Willow Bank Townhouse", where: "Willow Bank", type: "townhouse", beds: 2, baths: 2, area: 96, price: 355000, badge: "Riverside", art: 4 }
  ];
  var typeLabels = { apartment: "Apartment", house: "House", townhouse: "Townhouse" };

  var grid = document.getElementById("listing-grid");
  var countEl = document.getElementById("results-count");
  var emptyEl = document.getElementById("no-results");
  var typeFilter = document.getElementById("filter-type");
  var bedsFilter = document.getElementById("filter-beds");
  var sortFilter = document.getElementById("filter-sort");
  var interestSelect = document.getElementById("interest-select");
  var messageField = document.querySelector('#contact-form textarea[name="message"]');

  function renderListings() {
    var type = typeFilter.value;
    var minBeds = Number(bedsFilter.value);
    var visible = listings.filter(function (home) {
      return (type === "all" || home.type === type) && home.beds >= minBeds;
    });
    var sort = sortFilter.value;
    if (sort === "price-asc") visible.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-desc") visible.sort(function (a, b) { return b.price - a.price; });
    if (sort === "area-desc") visible.sort(function (a, b) { return b.area - a.area; });

    grid.innerHTML = "";
    visible.forEach(function (home) {
      var card = document.createElement("article");
      card.className = "listing";
      card.innerHTML =
        '<div class="listing-art art-' + home.art + '"><span class="badge"></span></div>' +
        '<div class="listing-body"><h3></h3><p class="where"></p>' +
        '<p class="meta"><span class="m-type"></span><span class="m-beds"></span>' +
        '<span class="m-baths"></span><span class="m-area"></span></p>' +
        '<div class="listing-foot"><span class="price"></span>' +
        '<button type="button" class="view-btn">Book a viewing</button></div></div>';
      card.querySelector(".badge").textContent = home.badge;
      card.querySelector("h3").textContent = home.name;
      card.querySelector(".where").textContent = home.where;
      card.querySelector(".m-type").textContent = typeLabels[home.type];
      card.querySelector(".m-beds").textContent = home.beds + (home.beds === 1 ? " bed" : " beds");
      card.querySelector(".m-baths").textContent = home.baths + (home.baths === 1 ? " bath" : " baths");
      card.querySelector(".m-area").textContent = home.area + " m²";
      card.querySelector(".price").textContent = money(home.price);
      card.querySelector(".view-btn").addEventListener("click", function () {
        interestSelect.value = "viewing";
        messageField.value = "I would like to book a viewing of " + home.name +
          " (" + home.where + ", " + money(home.price) + ").";
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
        messageField.focus({ preventScroll: true });
      });
      grid.appendChild(card);
    });

    countEl.textContent = visible.length + (visible.length === 1 ? " home" : " homes") + " found";
    emptyEl.hidden = visible.length !== 0;
  }
  [typeFilter, bedsFilter, sortFilter].forEach(function (control) {
    control.addEventListener("change", renderListings);
  });
  renderListings();

  // Mortgage calculator
  var inputs = {
    price: document.getElementById("in-price"),
    deposit: document.getElementById("in-deposit"),
    rate: document.getElementById("in-rate"),
    term: document.getElementById("in-term")
  };
  var outputs = {
    price: document.getElementById("out-price"),
    deposit: document.getElementById("out-deposit"),
    rate: document.getElementById("out-rate"),
    term: document.getElementById("out-term")
  };

  function renderMortgage() {
    var price = Number(inputs.price.value);
    var deposit = Math.min(Number(inputs.deposit.value), price);
    var annualRate = Number(inputs.rate.value);
    var years = Number(inputs.term.value);

    outputs.price.textContent = money(price);
    outputs.deposit.textContent = money(deposit) +
      " (" + Math.round((deposit / price) * 100) + "%)";
    outputs.rate.textContent = annualRate.toFixed(1) + "%";
    outputs.term.textContent = years + " years";

    var loan = price - deposit;
    var months = years * 12;
    var monthlyRate = annualRate / 100 / 12;
    var monthly = loan === 0 ? 0
      : (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    var total = monthly * months;

    document.getElementById("calc-monthly").textContent = money(monthly);
    document.getElementById("calc-loan").textContent = money(loan);
    document.getElementById("calc-interest").textContent = money(total - loan);
    document.getElementById("calc-total").textContent = money(total);
    document.getElementById("calc-note").textContent = loan === 0
      ? "No loan needed — this one is all yours."
      : "Based on borrowing " + money(loan) + " over " + years +
        " years at " + annualRate.toFixed(1) + "% fixed.";
  }
  Object.keys(inputs).forEach(function (key) {
    inputs[key].addEventListener("input", renderMortgage);
  });
  renderMortgage();

  // Contact form validation
  var form = document.getElementById("contact-form");
  var errorEl = document.getElementById("form-error");
  var successEl = document.getElementById("form-success");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    var problem = "";
    if (!name) problem = "Please tell us your name.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = "Please enter a valid email address.";
    else if (message.length < 5) problem = "Please write a short message.";
    if (problem) {
      errorEl.textContent = problem;
      errorEl.hidden = false;
      successEl.hidden = true;
      return;
    }
    errorEl.hidden = true;
    successEl.textContent = "Thanks, " + name.split(" ")[0] +
      "! An agent will be in touch shortly about your enquiry.";
    successEl.hidden = false;
    form.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
