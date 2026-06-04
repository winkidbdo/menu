(function () {
  var activeCategory = 0;
  var categories = MENU_DATA.categories;

  function init() {
    renderCategories();
    renderMenu();
    bindEvents();
  }

  function renderCategories() {
    var scroll = document.getElementById("categoryScroll");
    var html = "";
    categories.forEach(function (cat, i) {
      html +=
        '<div class="category-item' +
        (i === 0 ? " active" : "") +
        '" data-index="' +
        i +
        '">' +
        cat.name +
        "</div>";
    });
    scroll.innerHTML = html;
  }

  function renderMenu() {
    var list = document.getElementById("menuList");
    var html = "";
    categories.forEach(function (cat, ci) {
      html += '<div class="category-section" id="section-' + ci + '">';
      html += '<h2 class="category-title">' + cat.name + "</h2>";
      html += '<div class="menu-grid">';
      cat.items.forEach(function (item, ii) {
        html += '<div class="menu-card" data-cat="' + ci + '" data-item="' + ii + '">';
        html += '<div class="menu-card-img-wrap">';
        html += '<img class="menu-card-img" src="' + item.image + '" alt="' + item.name + '" loading="lazy" referrerpolicy="no-referrer" onload="this.classList.add(\'img-loaded\')" onerror="this.style.opacity=0">';
        html += '<div class="img-fallback">♪</div>';
        html += '</div>';
        html += '<div class="menu-card-body">';
        html += '<div class="menu-card-name">' + item.name + "</div>";
        html += '<div class="menu-card-desc">' + item.desc + "</div>";
        html += '<div class="menu-card-footer">';
        html += '<span class="menu-card-price">' + item.price + "</span>";
        if (item.tags && item.tags.length) {
          html += '<div class="menu-card-tags">';
          item.tags.forEach(function (tag) {
            html += '<span class="tag">' + tag + "</span>";
          });
          html += "</div>";
        }
        html += "</div></div></div>";
      });
      html += "</div></div>";
    });
    list.innerHTML = html;
  }

  function scrollToCategory(index) {
    activeCategory = index;
    updateCategoryActive();

    var section = document.getElementById("section-" + index);
    if (section) {
      var navHeight = document.getElementById("categoryNav").offsetHeight;
      var top = section.offsetTop - navHeight;
      window.scrollTo({ top: top, behavior: "smooth" });
    }

    var item = document.querySelector(
      '.category-item[data-index="' + index + '"]'
    );
    if (item) {
      item.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }

  function updateCategoryActive() {
    var items = document.querySelectorAll(".category-item");
    items.forEach(function (el, i) {
      el.classList.toggle("active", i === activeCategory);
    });
  }

  function showModal(catIndex, itemIndex) {
    var item = categories[catIndex].items[itemIndex];
    if (!item) return;

    document.getElementById("modalImg").src = item.image;
    document.getElementById("modalImg").alt = item.name;
    document.getElementById("modalImg").onerror = function() { this.style.opacity = 0; };
    document.getElementById("modalImg").referrerPolicy = "no-referrer";
    document.getElementById("modalName").textContent = item.name;
    document.getElementById("modalPrice").textContent = item.price;
    document.getElementById("modalDesc").textContent = item.desc;

    var tagsHtml = "";
    if (item.tags && item.tags.length) {
      item.tags.forEach(function (tag) {
        tagsHtml += '<span class="tag">' + tag + "</span>";
      });
    }
    document.getElementById("modalTags").innerHTML = tagsHtml;
    document.getElementById("modalOverlay").classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function hideModal() {
    document.getElementById("modalOverlay").classList.remove("show");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    document.getElementById("categoryScroll").addEventListener("click", function (e) {
      var item = e.target.closest(".category-item");
      if (item) {
        scrollToCategory(parseInt(item.dataset.index, 10));
      }
    });

    document.getElementById("menuList").addEventListener("click", function (e) {
      var card = e.target.closest(".menu-card");
      if (card) {
        showModal(
          parseInt(card.dataset.cat, 10),
          parseInt(card.dataset.item, 10)
        );
      }
    });

    document.getElementById("modalClose").addEventListener("click", hideModal);
    document.getElementById("modalOverlay").addEventListener("click", function (e) {
      if (e.target === this) hideModal();
    });

    var scrollTimer;
    window.addEventListener("scroll", function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        var navHeight = document.getElementById("categoryNav").offsetHeight;
        var scrollTop = window.pageYOffset + navHeight + 20;
        var sections = document.querySelectorAll(".category-section");
        sections.forEach(function (sec, i) {
          if (scrollTop >= sec.offsetTop && scrollTop < sec.offsetTop + sec.offsetHeight) {
            if (activeCategory !== i) {
              activeCategory = i;
              updateCategoryActive();
            }
          }
        });
      }, 50);
    }, { passive: true });
  }

  init();
})();
