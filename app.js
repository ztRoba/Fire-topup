function initFireTopupPage() {
  const toast = document.querySelector("#toast");
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }
  
  const selectionPanel = document.querySelector("#selectionPanel");
  const selectionTitle = document.querySelector("#selectionTitle");
  const clearSelection = document.querySelector("#clearSelection");
  if (selectionPanel && selectionTitle && clearSelection) {
    let selectedPackage = "";
    function makeStagePanel(id, eyebrowText, headingText, bodyText, buttonText) {
      const panel = document.createElement("section");
      panel.className = "selection-panel demo-stage";
      panel.id = id;
      panel.hidden = true;
      const copy = document.createElement("div");
      const eyebrow = document.createElement("span");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = eyebrowText;
      const heading = document.createElement("h3");
      heading.textContent = headingText;
      const body = document.createElement("p");
      body.textContent = bodyText;
      copy.append(eyebrow, heading, body);
      const action = document.createElement("button");
      action.className = "secondary-button";
      action.type = "button";
      action.textContent = buttonText;
      panel.append(copy, action);
      return { panel, heading, body, action };
    }
    const continueButton = document.createElement("button");
    continueButton.className = "demo-next";
    continueButton.type = "button";
    continueButton.textContent = "Continue to demo review →";
    selectionPanel.querySelector("div")?.append(continueButton);
    const review = makeStagePanel("reviewPanel","STEP 2 · REVIEW","Demo order review","This is a visual walkthrough only. No personal or payment details are requested.","Show demo confirmation");
    selectionPanel.after(review.panel);
    const confirmation = makeStagePanel("confirmationPanel","STEP 3 · COMPLETE","Demo walkthrough complete","Nothing was submitted. No order or payment was created.","Start again");
    review.panel.after(confirmation.panel);
    function resetFlow() {
      selectionPanel.hidden = true;
      review.panel.hidden = true;
      confirmation.panel.hidden = true;
      selectedPackage = "";
    }
    document.querySelectorAll(".select-package").forEach((button) => {
      button.addEventListener("click", () => {
        selectedPackage = button.dataset.package || "Sample";
        selectionTitle.textContent = selectedPackage + " sample package";
        selectionPanel.hidden = false;
        review.panel.hidden = true;
        confirmation.panel.hidden = true;
        selectionPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
    continueButton.addEventListener("click", () => {
      if (!selectedPackage) return;
      review.heading.textContent = selectedPackage + " sample package";
      review.body.textContent = "Illustrative package only · Sample quantity · No price · No player details collected. This review does not create an order.";
      review.panel.hidden = false;
      confirmation.panel.hidden = true;
      review.panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    review.action.addEventListener("click", () => {
      confirmation.body.textContent = "You previewed the " + selectedPackage + " sample package. Nothing was submitted: no order, payment, account change, or fulfillment took place.";
      confirmation.panel.hidden = false;
      confirmation.panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    confirmation.action.addEventListener("click", () => {
      resetFlow();
      showToast("Demo walkthrough reset. No order was created.");
    });
    clearSelection.addEventListener("click", () => {
      resetFlow();
      showToast("Demo selection cleared.");
    });
  }
  
  const packageDetailPage = document.querySelector("#packageDetail");
  if (packageDetailPage) {
    const samples = {
      Starter: { name: "Starter", quantity: 100, label: "SAMPLE A", description: "An illustrative small bundle for the storefront concept." },
      Popular: { name: "Popular", quantity: 300, label: "SAMPLE B", description: "An illustrative medium bundle for the storefront concept." },
      Premium: { name: "Premium", quantity: 600, label: "SAMPLE C", description: "An illustrative large bundle for the storefront concept." }
    };
    const requested = new URLSearchParams(location.search).get("package");
    const sample = samples[requested] || samples.Starter;
    const name = document.querySelector("#detailPackageName");
    const quantity = document.querySelector("#detailPackageQuantity");
    const label = document.querySelector("#detailPackageLabel");
    const description = document.querySelector("#detailPackageDescription");
    const heading = document.querySelector("#packageDetailHeading");
    const previewButton = document.querySelector("#previewDetailPackage");
    if (name) name.textContent = sample.name;
    if (quantity) quantity.textContent = sample.quantity + " DEMO UNITS";
    if (label) label.textContent = sample.label;
    if (description) description.textContent = sample.description;
    if (heading) heading.innerHTML = sample.name + " <span>sample.</span>";
    if (previewButton) previewButton.dataset.package = sample.name;
    document.title = sample.name + " — Package Details | Fire Top-up Demo";
  }

  /* Phase 2A — local-only demo interactions */
  (() => {
    const packageGrid = document.querySelector("#catalogPackageGrid");
    if (packageGrid) {
      const search = document.querySelector("#packageSearch");
      const sort = document.querySelector("#packageSort");
      const feedback = document.querySelector("#packageResults");
      const cards = [...packageGrid.querySelectorAll(".package-card")];
      const render = () => {
        const term = (search?.value || "").trim().toLowerCase();
        const ordered = [...cards].sort((a,b) => {
          if (sort?.value === "low" || sort?.value === "high") {
            const av = Number((a.querySelector(".pack-amount")?.textContent || "").match(/\d+/)?.[0] || 0);
            const bv = Number((b.querySelector(".pack-amount")?.textContent || "").match(/\d+/)?.[0] || 0);
            return sort.value === "low" ? av-bv : bv-av;
          }
          return cards.indexOf(a)-cards.indexOf(b);
        });
        ordered.forEach(card => packageGrid.append(card));
        let visible = 0;
        cards.forEach(card => {
          const match = card.textContent.toLowerCase().includes(term);
          card.hidden = !match;
          if (match) visible++;
        });
        if (feedback) feedback.textContent = visible ? `Showing ${visible} of 3 fictional sample packages.` : "No sample packages match that search.";
      };
      search?.addEventListener("input", render);
      sort?.addEventListener("change", render);
    }
  
    const accountButton = document.querySelector("#accountPreview");
    const dashboard = document.querySelector("#dashboardPreview");
    if (accountButton && dashboard) {
      accountButton.addEventListener("click", () => {
        const open = dashboard.hidden;
        dashboard.hidden = !open;
        accountButton.textContent = open ? "Hide dashboard preview" : "Preview account dashboard";
        const message = document.querySelector("#accountMessage");
        if (message) message.textContent = open ? "Sample dashboard opened. No account was created or signed in." : "Dashboard preview closed. No account data was saved.";
        if (open) dashboard.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    }
  
    const orderList = document.querySelector("#orderList");
    if (orderList) {
      const cards = [...orderList.querySelectorAll("[data-order-status]")];
      const feedback = document.querySelector("#orderResults");
      document.querySelectorAll("[data-order-filter]").forEach(button => {
        button.addEventListener("click", () => {
          const filter = button.dataset.orderFilter;
          let count = 0;
          cards.forEach(card => {
            const show = filter === "all" || card.dataset.orderStatus === filter;
            card.hidden = !show;
            if (show) count++;
            const id = card.querySelector(".order-id b")?.textContent?.replace("#","");
            const link = card.querySelector(".order-side a");
            if (link && id) link.href = "order-details.html?order=" + encodeURIComponent(id);
          });
          document.querySelectorAll("[data-order-filter]").forEach(item => {
            const active = item === button;
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-pressed", String(active));
          });
          if (feedback) feedback.textContent = `Showing ${count} fictional sample record${count === 1 ? "" : "s"}.`;
        });
      });
    }
  
    const faqSearch = document.querySelector("#faqSearch");
    const faqList = document.querySelector("#faqList");
    if (faqSearch && faqList) {
      const entries = [...faqList.querySelectorAll("details")];
      const feedback = document.querySelector("#faqResults");
      faqSearch.addEventListener("input", () => {
        const term = faqSearch.value.trim().toLowerCase();
        let count = 0;
        entries.forEach(entry => {
          const match = entry.textContent.toLowerCase().includes(term);
          entry.hidden = !match;
          if (match) count++;
        });
        if (feedback) feedback.textContent = `${count} of 4 sample answers match.`;
      });
    }
  
    const picker = document.querySelector("#sampleOrderPicker");
    if (picker) {
      const samples = {
        "FT-0003": {name:"Popular package",qty:"300 demo units",status:"Illustrative status",statusClass:"status-pending",steps:[["Sample created","Example event · No order submitted","done"],["Awaiting review","Illustrative status only","active"],["Fulfillment","Not connected or available",""]]},
        "FT-0002": {name:"Starter package",qty:"100 demo units",status:"Example completed",statusClass:"status-complete",steps:[["Sample created","Example event · No order submitted","done"],["Review example","Illustrative review step","done"],["Completed example","No delivery took place","done"]]},
        "FT-0001": {name:"Premium package",qty:"600 demo units",status:"Example cancelled",statusClass:"status-cancelled",steps:[["Sample created","Example event · No order submitted","done"],["Cancelled example","Illustrative status only","active"],["Fulfillment","Not connected or available",""]]}
      };
      const render = () => {
        const id = picker.value, sample = samples[id];
        const title = document.querySelector("#detailPackageName");
        const status = document.querySelector("#detailStatus");
        const quantity = document.querySelector("#detailQuantity");
        const reference = document.querySelector("#detailReference");
        const heading = document.querySelector(".page-title");
        const timeline = document.querySelector("#detailTimeline");
        if (title) title.textContent = sample.name;
        if (status) { status.textContent = sample.status; status.className = "order-status " + sample.statusClass; }
        if (quantity) quantity.textContent = sample.qty;
        if (reference) reference.textContent = id + " (fictional)";
        if (heading) heading.innerHTML = "Order <span>#" + id + ".</span>";
        if (timeline) timeline.replaceChildren(...sample.steps.map(([name,desc,state]) => {
          const item=document.createElement("div"); item.className="timeline-item "+state;
          const b=document.createElement("b"); b.textContent=name;
          const small=document.createElement("small"); small.textContent=desc;
          item.append(b,small); return item;
        }));
        history.replaceState(null,"","?order="+encodeURIComponent(id));
      };
      const requested = new URLSearchParams(location.search).get("order");
      if (requested && samples[requested]) picker.value=requested;
      picker.addEventListener("change",render);
      render();
    }
  })();
}

initFireTopupPage();

/* Fast same-origin navigation: cache destination documents and swap the page body. */
(() => {
  const pageCache = new Map();
  const pending = new Map();
  let navigationId = 0;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const canWarm = !connection?.saveData && !/(^|-)2g$/.test(connection?.effectiveType || "");

  function isLocalPage(url) {
    return url.origin === location.origin && /\.html$/.test(url.pathname);
  }

  function cacheKey(url) {
    return url.pathname + url.search;
  }

  function fetchPage(url) {
    const key = cacheKey(url);
    if (pageCache.has(key)) return Promise.resolve(pageCache.get(key));
    if (pending.has(key)) return pending.get(key);

    const request = fetch(url.href, {
      credentials: "same-origin",
      cache: "force-cache"
    }).then(response => {
      if (!response.ok) throw new Error("Page request failed: " + response.status);
      return response.text();
    }).then(html => {
      const parsed = new DOMParser().parseFromString(html, "text/html");
      const main = parsed.querySelector("main");
      if (!main) throw new Error("Destination page has no main content");
      const page = { main, title: parsed.title };
      pageCache.set(key, page);
      if (pageCache.size > 12) pageCache.delete(pageCache.keys().next().value);
      return page;
    }).finally(() => pending.delete(key));

    pending.set(key, request);
    return request;
  }

  function warmLinks() {
    if (!canWarm) return;
    const urls = new Map();
    document.querySelectorAll("a[href]").forEach(link => {
      try {
        const url = new URL(link.href, location.href);
        if (isLocalPage(url) && url.pathname !== location.pathname) {
          urls.set(cacheKey(url), url);
        }
      } catch {}
    });
    urls.forEach(url => fetchPage(url).catch(() => {}));
  }

  function updateActiveNavigation(url) {
    document.querySelectorAll(".site-header a[aria-current='page']").forEach(link => {
      link.removeAttribute("aria-current");
    });
    const active = [...document.querySelectorAll(".site-header a[href]")].find(link => {
      try { return new URL(link.href, location.href).pathname === url.pathname; }
      catch { return false; }
    });
    if (active) active.setAttribute("aria-current", "page");
    if (url.pathname.endsWith("order-details.html")) {
      document.querySelector('.site-header a[href$="orders.html"]')?.setAttribute("aria-current", "page");
    }
    if (url.pathname.endsWith("package-details.html")) {
      document.querySelector('.site-header a[href$="catalog.html"]')?.setAttribute("aria-current", "page");
    }
  }

  async function navigate(url, push = true) {
    const thisNavigation = ++navigationId;
    const currentMain = document.querySelector("main");
    if (!currentMain) { location.href = url.href; return; }

    try {
      const page = await fetchPage(url);
      if (thisNavigation !== navigationId) return;

      const freshMain = page.main.cloneNode(true);
      const swap = () => {
        const oldMain = document.querySelector("main");
        if (!oldMain) { location.href = url.href; return; }
        oldMain.replaceWith(freshMain);
        document.title = page.title;
        updateActiveNavigation(url);

        if (push) history.pushState({ fireTopup: true }, "", url.pathname + url.search + url.hash);
        else history.replaceState({ fireTopup: true }, "", url.pathname + url.search + url.hash);

        initFireTopupPage();
        window.scrollTo(0, 0);
        if (canWarm) requestAnimationFrame(warmLinks);
      };

      if (document.startViewTransition) {
        document.startViewTransition(swap);
      } else {
        swap();
      }
    } catch (error) {
      location.href = url.href;
    }
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        link.target === "_blank" || link.hasAttribute("download")) return;

    const url = new URL(link.href, location.href);
    if (!isLocalPage(url)) return;

    event.preventDefault();
    navigate(url);
  });

  window.addEventListener("popstate", () => navigate(new URL(location.href), false));

  // Start warming all internal HTML destinations immediately, not after an idle callback.
  warmLinks();
})();
