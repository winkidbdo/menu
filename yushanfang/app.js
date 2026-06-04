(function () {
  var activeCategory = 0;
  var categories = MENU_DATA.categories;
  var selectedItems = [];
  var SENDKEY = "SCT359663Twtm9wkUAUVEJvEk148zxHOfu";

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
        '" data-index="' + i + '">' + cat.name + "</div>";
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
        var key = ci + "-" + ii;
        var isSelected = selectedItems.indexOf(key) !== -1;
        html += '<div class="menu-card' + (isSelected ? " selected" : "") + '" data-cat="' + ci + '" data-item="' + ii + '">';
        html += '<div class="menu-card-img-wrap">';
        html += '<img class="menu-card-img" src="' + item.image + '" alt="' + item.name + '" loading="lazy" referrerpolicy="no-referrer" onload="this.classList.add(\'img-loaded\')" onerror="this.style.opacity=0">';
        html += '<div class="img-fallback">🍽</div>';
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

  function toggleSelect(ci, ii) {
    var key = ci + "-" + ii;
    var idx = selectedItems.indexOf(key);
    if (idx === -1) {
      selectedItems.push(key);
    } else {
      selectedItems.splice(idx, 1);
    }
    var card = document.querySelector('.menu-card[data-cat="' + ci + '"][data-item="' + ii + '"]');
    if (card) {
      card.classList.toggle("selected", selectedItems.indexOf(key) !== -1);
    }
    updateFooter();
  }

  function updateFooter() {
    var count = selectedItems.length;
    var countEl = document.getElementById("footerCount");
    var submitBtn = document.getElementById("submitBtn");
    if (count === 0) {
      countEl.textContent = "未选择";
      countEl.classList.remove("has-items");
      submitBtn.disabled = true;
    } else {
      var totalPrice = 0;
      selectedItems.forEach(function (key) {
        var parts = key.split("-");
        var item = categories[parseInt(parts[0], 10)].items[parseInt(parts[1], 10)];
        if (item) totalPrice += item.price;
      });
      countEl.textContent = "已选" + count + "道 ¥" + totalPrice;
      countEl.classList.add("has-items");
      submitBtn.disabled = false;
    }
  }

  function getSelectedInfo() {
    var names = [];
    var totalPrice = 0;
    selectedItems.forEach(function (key) {
      var parts = key.split("-");
      var ci = parseInt(parts[0], 10);
      var ii = parseInt(parts[1], 10);
      var item = categories[ci].items[ii];
      if (item) {
        names.push(item.name + " ¥" + item.price);
        totalPrice += item.price;
      }
    });
    return { names: names, totalPrice: totalPrice };
  }

  function showToast(msg, duration) {
    var existing = document.querySelector(".toast");
    if (existing) existing.remove();
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(function () { toast.classList.add("show"); }, 10);
    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () { toast.remove(); }, 300);
    }, duration || 2000);
  }

  function submitSelection() {
    if (selectedItems.length === 0) return;

    var info = getSelectedInfo();
    var title = "🍽 新订单：" + info.names.length + "道菜 ¥" + info.totalPrice;
    var desp = "### 订单详情\n\n";
    info.names.forEach(function (name, i) {
      desp += (i + 1) + ". " + name + "\n";
    });
    desp += "\n**合计：¥" + info.totalPrice + "**\n";
    desp += "\n---\n提交时间：" + new Date().toLocaleString("zh-CN");

    var submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "提交中...";

    var xhr = new XMLHttpRequest();
    xhr.open("POST", "https://sctapi.ftqq.com/" + SENDKEY + ".send", true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          try {
            var res = JSON.parse(xhr.responseText);
            if (res.code === 0) {
              showToast("✓ 下单成功！");
              selectedItems = [];
              document.querySelectorAll(".menu-card.selected").forEach(function (el) {
                el.classList.remove("selected");
              });
              updateFooter();
            } else {
              showToast("提交失败，请重试");
            }
          } catch (e) {
            showToast("提交失败，请重试");
          }
        } else {
          showToast("网络错误，请重试");
        }
        submitBtn.disabled = selectedItems.length === 0;
        submitBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg> 提交订单';
      }
    };
    xhr.send("title=" + encodeURIComponent(title) + "&desp=" + encodeURIComponent(desp));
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

    var item = document.querySelector('.category-item[data-index="' + index + '"]');
    if (item) {
      item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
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
    document.getElementById("modalImg").onerror = function () { this.style.opacity = 0; };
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
      if (item) scrollToCategory(parseInt(item.dataset.index, 10));
    });

    document.getElementById("menuList").addEventListener("click", function (e) {
      var card = e.target.closest(".menu-card");
      if (card) toggleSelect(parseInt(card.dataset.cat, 10), parseInt(card.dataset.item, 10));
    });

    document.getElementById("submitBtn").addEventListener("click", submitSelection);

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
