/* ============================================================
   HUSSNAIN RAZA — PORTFOLIO
   HR Assistant · guided project intake
   ============================================================ */

(function () {
  "use strict";

  const FORMSPREE_URL = "https://formspree.io/f/xbdeeroo";

  let chatState = "idle";
  let chatOpened = false;
  let isTyping = false;
  let messageQueue = [];
  let generation = 0;
  let lastFocused = null;

  const client = {
    name: "",
    email: "",
    phone: "",
    projectType: "",
    technology: "",
    budget: "",
    description: "",
  };

  const el = {};

  document.addEventListener("DOMContentLoaded", boot);

  function boot() {
    el.toggle = document.getElementById("chatToggle");
    el.badge = document.getElementById("chatBadge");
    el.window = document.getElementById("chatWindow");
    el.closeBtn = document.getElementById("chatClose");
    el.leaveBtn = document.getElementById("chatLeaveBtn");
    el.newBtn = document.getElementById("chatNewBtn");
    el.overlay = document.getElementById("chatOverlay");
    el.messages = document.getElementById("chatMessages");
    el.quickReplies = document.getElementById("chatQuickReplies");
    el.inputArea = document.getElementById("chatInputArea");
    el.input = document.getElementById("chatInput");
    el.sendBtn = document.getElementById("chatSend");

    if (!el.toggle || !el.window) return;

    el.toggle.addEventListener("click", toggleChat);
    el.closeBtn.addEventListener("click", closeChat);
    el.leaveBtn.addEventListener("click", closeChat);
    el.newBtn.addEventListener("click", newChat);
    el.overlay.addEventListener("click", closeChat);
    el.sendBtn.addEventListener("click", handleTextInput);
    el.input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleTextInput();
      }
    });

    document.addEventListener("keydown", handleGlobalKeydown);
  }

  /* ----------------------------------------------------------
     Open / close / reset
  ---------------------------------------------------------- */
  function toggleChat() {
    el.window.classList.contains("open") ? closeChat() : openChat();
  }

  function openChat() {
    lastFocused = document.activeElement;
    el.window.classList.add("open");
    el.toggle.classList.add("is-open");
    el.toggle.setAttribute("aria-expanded", "true");
    el.toggle.setAttribute("aria-label", "Close project assistant");
    el.overlay.classList.add("active");
    document.body.classList.add("chat-open");

    hideBadge();
    window.setTimeout(() => el.closeBtn.focus(), 180);

    if (!chatOpened) {
      chatOpened = true;
      window.setTimeout(startGreeting, 420);
    }
  }

  function closeChat() {
    el.window.classList.remove("open");
    el.toggle.classList.remove("is-open");
    el.toggle.setAttribute("aria-expanded", "false");
    el.toggle.setAttribute("aria-label", "Open project assistant");
    el.overlay.classList.remove("active");
    document.body.classList.remove("chat-open");

    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    } else {
      el.toggle.focus();
    }
  }

  function newChat() {
    generation += 1;
    messageQueue = [];
    isTyping = false;
    chatState = "idle";
    Object.keys(client).forEach((key) => {
      client[key] = "";
    });

    el.messages.innerHTML = "";
    clearReplies();
    hideInput();
    chatOpened = true;
    window.setTimeout(startGreeting, 320);
  }

  function hideBadge() {
    if (el.badge) el.badge.style.display = "none";
  }

  function handleGlobalKeydown(event) {
    if (!el.window.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeChat();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = Array.from(
      el.window.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    ).filter((node) => node.offsetParent !== null);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ----------------------------------------------------------
     Conversation starts
  ---------------------------------------------------------- */
  function startGreeting() {
    chatState = "greeting";

    botSay(
      "Hi there — I'm the **HR Assistant**. I can tell you about Hussnain Raza or help you start a project.",
      () => {
        botSay("What would you like to do?", () => {
          showReplies([
            { label: "About Hussnain", value: "about" },
            { label: "Start a project", value: "start_project" },
            { label: "Hire Hussnain", value: "start_project" },
          ]);
        });
      }
    );
  }

  function showMainMenu() {
    botSay("Anything else I can help you with?", () => {
      showReplies([
        { label: "About Hussnain", value: "about" },
        { label: "Start a project", value: "start_project" },
        { label: "Hire Hussnain", value: "start_project" },
      ]);
    });
  }

  function showAbout() {
    chatState = "about";
    botSay("Here's a quick introduction.");
    botSay(
      "**Location:** Pakistan\n" +
        "**Role:** Full-Stack Web Developer & Laravel Specialist\n" +
        "**Experience:** 1+ year\n" +
        "**Email:** hussnainrazajaat163@gmail.com",
      () => {
        showReplies([
          { label: "View skills", value: "about_skills" },
          { label: "View projects", value: "about_projects" },
          { label: "Start a project", value: "start_project" },
          { label: "Main menu", value: "main_menu" },
        ]);
      }
    );
  }

  function showSkills() {
    chatState = "about_skills";
    botSay("Here's Hussnain's technical toolkit.");
    botSay(
      "**Frontend** — HTML5 95%, CSS3 90%, JavaScript 80%\n" +
        "**Frameworks** — Bootstrap 90%, Laravel 72%\n" +
        "**Backend** — PHP 78%, MySQL\n" +
        "**Motion** — GSAP 75%\n" +
        "**Tools** — Git / GitHub 70%",
      () => {
        showReplies([
          { label: "View projects", value: "about_projects" },
          { label: "Start a project", value: "start_project" },
          { label: "Main menu", value: "main_menu" },
        ]);
      }
    );
  }

  function showProjects() {
    chatState = "about_projects";
    botSay("Here are some of Hussnain's selected projects.");
    botSay(
      "**Netflix Clone** — HTML · CSS · JavaScript\n\n" +
        "**SkillVerse Institute Clone** — HTML · CSS · Bootstrap\n\n" +
        "**Charity Website** — HTML · CSS · JavaScript\n\n" +
        "**Building Management System** — Laravel · PHP · MySQL\n\n" +
        "**Plaza Management System** — Laravel · PHP · Bootstrap",
      () => {
        showReplies([
          { label: "View skills", value: "about_skills" },
          { label: "Start a project", value: "start_project" },
          { label: "Main menu", value: "main_menu" },
        ]);
      }
    );
  }

  /* ----------------------------------------------------------
     Project flow
  ---------------------------------------------------------- */
  function askProjectType() {
    chatState = "project_type";
    botSay("Great — let's build something useful.", () => {
      botSay("**What type of project** do you need?", () => {
        showReplies([
          { label: "Website", value: "type_website" },
          { label: "Web application", value: "type_webapp" },
          { label: "E-commerce store", value: "type_ecommerce" },
          { label: "Admin dashboard", value: "type_dashboard" },
          { label: "Something else", value: "type_other" },
        ]);
      });
    });
  }

  function askProjectTech() {
    chatState = "project_tech";
    botSay(`A **${client.projectType}** — exciting.`, () => {
      botSay("**Which technology** do you prefer?", () => {
        showReplies([
          { label: "Laravel & PHP", value: "tech_laravel" },
          { label: "HTML · CSS · JS", value: "tech_html" },
          { label: "Bootstrap", value: "tech_bootstrap" },
          { label: "A mix", value: "tech_mix" },
          { label: "No preference", value: "tech_nopref" },
        ]);
      });
    });
  }

  function askProjectBudget() {
    chatState = "project_budget";
    botSay("**What's your approximate budget?**", () => {
      showReplies([
        { label: "Under $500", value: "budget_low" },
        { label: "$500 – $1,500", value: "budget_mid" },
        { label: "$1,500 – $3,000", value: "budget_high" },
        { label: "$3,000+", value: "budget_premium" },
        { label: "Let's discuss", value: "budget_discuss" },
      ]);
    });
  }

  function askClientName() {
    chatState = "client_name";
    botSay("Perfect. I just need a few details to pass on to Hussnain.", () => {
      botSay("What is your **full name**?", () => {
        showInput("Your full name…");
      });
    });
  }

  function askClientEmail() {
    chatState = "client_email";
    botSay(`Nice to meet you, **${escapeHtml(client.name)}**.`, () => {
      botSay("What is your **email address**?", () => {
        showInput("your@email.com");
      });
    });
  }

  function askClientPhone() {
    chatState = "client_phone";
    botSay("What is your **phone number**?", () => {
      botSay("Type **skip** if you'd rather not share it.", () => {
        showInput("Phone number or 'skip'…");
      });
    });
  }

  function askClientDesc() {
    chatState = "client_desc";
    botSay("Almost done.", () => {
      botSay(
        "Please **describe your project** — what should it do, and are there any must-have features?",
        () => {
          showInput("Describe your project idea…");
        }
      );
    });
  }

  function showSummary() {
    chatState = "summary";

    const projectSection = client.projectType
      ? `\n\n**Project type:** ${client.projectType}` +
        `\n**Technology:** ${client.technology}` +
        `\n**Budget:** ${client.budget}`
      : "";

    botSay("Here's a summary before I send it to Hussnain.");
    botSay(
      `**Name:** ${client.name}\n` +
        `**Email:** ${client.email}\n` +
        `**Phone:** ${client.phone || "Not provided"}` +
        projectSection +
        `\n\n**Description:** ${client.description}`,
      () => {
        botSay("Shall I send this to **Hussnain**?", () => {
          showReplies([
            { label: "Yes, send it", value: "confirm_send" },
            { label: "Start over", value: "start_project" },
          ]);
        });
      }
    );
  }

  async function sendToEmail() {
    chatState = "sending";
    clearReplies();
    botSay("Sending your details to Hussnain…");

    const data = {
      email: client.email,
      name: client.name,
      phone: client.phone || "Not provided",
      project_type: client.projectType || "Not specified",
      tech: client.technology || "Not specified",
      budget: client.budget || "Not specified",
      message: client.description,
      _subject: `New project inquiry — ${client.name}`,
      _source: "Portfolio Chatbot",
    };

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error("Formspree error");

      chatState = "done";
      botSay("**Message sent successfully.**", () => {
        botSay(
          `Hussnain will review your project and contact you at **${escapeHtml(
            client.email
          )}** soon. Thanks for reaching out.`,
          showMainMenu
        );
      });
    } catch (error) {
      chatState = "done";
      botSay("Something went wrong with the delivery.", () => {
        botSay(
          "Please email Hussnain directly at **hussnainrazajaat163@gmail.com** and I'll make sure it gets seen.",
          () => {
            showReplies([{ label: "Main menu", value: "main_menu" }]);
          }
        );
      });
    }
  }

  /* ----------------------------------------------------------
     Quick reply handling
  ---------------------------------------------------------- */
  function handleReplyClick(value, label) {
    addUserMsg(label);
    clearReplies();
    hideInput();

    switch (value) {
      case "main_menu":
        showMainMenu();
        break;
      case "about":
        showAbout();
        break;
      case "about_skills":
        showSkills();
        break;
      case "about_projects":
        showProjects();
        break;
      case "start_project":
        client.projectType = "";
        client.technology = "";
        client.budget = "";
        askProjectType();
        break;

      case "type_website":
      case "type_webapp":
      case "type_ecommerce":
      case "type_dashboard":
      case "type_other":
        client.projectType = stripEmoji(label);
        askProjectTech();
        break;

      case "tech_laravel":
      case "tech_html":
      case "tech_bootstrap":
      case "tech_mix":
      case "tech_nopref":
        client.technology = stripEmoji(label);
        askProjectBudget();
        break;

      case "budget_low":
      case "budget_mid":
      case "budget_high":
      case "budget_premium":
      case "budget_discuss":
        client.budget = stripEmoji(label);
        askClientName();
        break;

      case "confirm_send":
        sendToEmail();
        break;

      default:
        showMainMenu();
    }
  }

  function stripEmoji(text) {
    return text.replace(/^[^\w$]+/, "").trim();
  }

  /* ----------------------------------------------------------
     Free-text input
  ---------------------------------------------------------- */
  function handleTextInput() {
    const text = el.input.value.trim();
    if (!text) return;

    addUserMsg(text);
    el.input.value = "";
    hideInput();

    switch (chatState) {
      case "client_name":
        if (text.length < 2) {
          botSay("Please enter a valid name (at least 2 characters).", () =>
            showInput("Your full name…")
          );
          return;
        }
        client.name = text;
        askClientEmail();
        break;

      case "client_email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
          botSay("That doesn't look like a valid email address. Please try again.", () =>
            showInput("your@email.com")
          );
          return;
        }
        client.email = text;
        askClientPhone();
        break;

      case "client_phone":
        client.phone = text.toLowerCase() === "skip" ? "" : text;
        askClientDesc();
        break;

      case "client_desc":
        if (text.length < 5) {
          botSay("Please add a little more detail about your project.", () =>
            showInput("Describe your project idea…")
          );
          return;
        }
        client.description = text;
        showSummary();
        break;

      default:
        botSay("Choose one of the options above, or tell me what you'd like to do.");
    }
  }

  /* ----------------------------------------------------------
     Message queue
  ---------------------------------------------------------- */
  function botSay(text, callback) {
    messageQueue.push({ text, callback, gen: generation });
    processQueue();
  }

  function processQueue() {
    if (isTyping || !messageQueue.length) return;

    const item = messageQueue.shift();
    if (item.gen !== generation) {
      processQueue();
      return;
    }

    isTyping = true;

    const typingElement = document.createElement("div");
    typingElement.className = "msg bot";
    typingElement.innerHTML =
      '<div class="msg-avatar">HR</div>' +
      '<div class="typing-indicator">' +
      '<span class="typing-dot"></span>' +
      '<span class="typing-dot"></span>' +
      '<span class="typing-dot"></span>' +
      "</div>";
    el.messages.appendChild(typingElement);
    scrollToBottom();

    const delay = Math.min(420 + item.text.length * 8, 1500);

    window.setTimeout(() => {
      typingElement.remove();
      isTyping = false;

      if (item.gen !== generation) {
        processQueue();
        return;
      }

      addBotMsg(item.text);

      if (typeof item.callback === "function") {
        window.setTimeout(() => {
          if (item.gen === generation) item.callback();
        }, 240);
      }

      processQueue();
    }, delay);
  }

  /* ----------------------------------------------------------
     DOM helpers
  ---------------------------------------------------------- */
  function addBotMsg(text) {
    const node = document.createElement("div");
    node.className = "msg bot";

    const avatar = document.createElement("div");
    avatar.className = "msg-avatar";
    avatar.textContent = "HR";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.innerHTML = formatText(text);

    node.appendChild(avatar);
    node.appendChild(bubble);
    el.messages.appendChild(node);
    scrollToBottom();
  }

  function addUserMsg(text) {
    const node = document.createElement("div");
    node.className = "msg user";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.textContent = text;

    node.appendChild(bubble);
    el.messages.appendChild(node);
    scrollToBottom();
  }

  function formatText(text) {
    return escapeHtml(text)
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });
  }

  function showReplies(options) {
    el.quickReplies.innerHTML = "";
    el.quickReplies.style.display = "flex";

    options.forEach(({ label, value }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "qr-btn";
      button.textContent = label;
      button.addEventListener("click", () => handleReplyClick(value, label));
      el.quickReplies.appendChild(button);
    });

    scrollToBottom();
  }

  function clearReplies() {
    el.quickReplies.innerHTML = "";
    el.quickReplies.style.display = "none";
  }

  function showInput(placeholder) {
    el.inputArea.style.display = "flex";
    el.input.placeholder = placeholder || "Type here…";
    window.setTimeout(() => el.input.focus(), 100);
  }

  function hideInput() {
    el.inputArea.style.display = "none";
    el.input.value = "";
  }

  function scrollToBottom() {
    window.setTimeout(() => {
      el.messages.scrollTop = el.messages.scrollHeight;
    }, 60);
  }
})();
