/* ==========================================================================
   Solo Desk Kit — storefront app (vanilla JS, no dependencies)

   - Reads products.json and links.json when served over http(s), so the owner
     can edit either file without touching code.
   - Falls back to copies embedded below (between the fallback markers) when
     the page is opened straight from disk via file://, where browsers block
     fetch(). Run "node build-embed.mjs" after editing the JSON while using
     file://, or use verify.mjs to check that the copies still match.
   - Checkout: links.json holds { links: { "<slug>": { "checkoutUrl": "" } } }.
     An empty checkoutUrl never renders a Buy button. Instead the detail view
     shows a "Checkout link not configured yet" state (see checkoutStateFor).
   ========================================================================== */
(function () {
  'use strict';

  /* fallback:start — generated from products.json + links.json by build-embed.mjs */
  const FALLBACK_PRODUCTS = {
    "store": {
      "name": "Solo Desk Kit",
      "tagline": "Practical digital tools for work, home and life",
      "currency": "USD",
      "currencySymbol": "$",
      "priceNote": "One-time payment · USD"
    },
    "categories": [
      {
        "id": "spreadsheets",
        "label": "Spreadsheets"
      },
      {
        "id": "printables",
        "label": "Printables"
      },
      {
        "id": "obsidian",
        "label": "Obsidian"
      },
      {
        "id": "icons",
        "label": "Icons"
      },
      {
        "id": "bundle",
        "label": "Bundle"
      }
    ],
    "products": [
      {
        "slug": "freelance-income-tax-tracker",
        "title": "Freelance Income & Tax Tracker",
        "subtitle": "Income, invoices, expenses and quarterly tax set-aside in one Excel workbook.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 50397,
        "cover": "covers/freelance-income-tax-tracker.svg",
        "coverAlt": "Freelance Income & Tax Tracker cover — Excel workbook, $12",
        "accent": "#0f766e",
        "accentSoft": "#e2f3ef",
        "facts": [
          "7 sheets",
          "1,033 live formulas",
          "1,000 income rows",
          "2 charts"
        ],
        "description": [
          "Freelance income arrives in lumps, and tax bills do not wait. This workbook keeps the whole year in view: what you have been paid, what clients still owe you, which costs are deductible, and how much to set aside for each quarter's estimated tax.",
          "Add rows to the Income, Invoices and Expenses sheets and the Dashboard recalculates. The Quarterly Tax Set-aside sheet applies your chosen rate to each quarter's taxable profit and shows whether you are funded or still saving. Example data is included so you can see how every formula behaves before you swap in your own numbers."
        ],
        "bestFor": "Freelancers, contractors and solo consultants who invoice clients and pay their own estimated taxes.",
        "includes": [
          "Dashboard with income, expenses, net profit, margin, invoice status and tax progress at a glance",
          "Income sheet with 1,000 formula-ready rows: date, client, invoice #, category, method, amount and notes",
          "Invoices sheet where balance, days late and status calculate themselves from today's date",
          "Expenses sheet with deductible and receipt flags, so only deductible costs reach the tax plan",
          "Quarterly Tax Set-aside sheet with Q1–Q4 targets, amounts saved and still-to-save gaps",
          "Reporting-year selector that refreshes the Dashboard, charts and quarterly targets",
          "Instructions sheet, dropdown lists, data validation and print-ready layouts"
        ],
        "deliverables": [
          "../catalog/freelance-income-tax-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Year-at-a-glance figures, a month-by-month cash flow table and two charts. Change the reporting year and it all refreshes."
          },
          {
            "name": "Income",
            "detail": "One row per payment received: date, client, invoice #, income category, payment method, amount and notes."
          },
          {
            "name": "Invoices",
            "detail": "Every invoice with amount, paid to date, balance, days late and status, refreshed from today's date."
          },
          {
            "name": "Expenses",
            "detail": "Every business cost with deductible? and receipt? flags, so the tax plan counts only what qualifies."
          },
          {
            "name": "Quarterly Tax Set-aside",
            "detail": "Q1–Q4 income, deductible expenses, taxable profit, set-aside target, saved so far and still to save."
          },
          {
            "name": "Instructions",
            "detail": "How to set your reporting year and set-aside rate, and how to add data without breaking a formula."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns. Edit the categories, payment methods and options to fit your business."
          }
        ],
        "fileSize": "49 KB"
      },
      {
        "slug": "home-inventory-tracker",
        "title": "Home Inventory & Warranty Tracker",
        "subtitle": "A room-by-room record of what you own, what it is worth and which warranties expire next.",
        "price": 9,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 41702,
        "cover": "covers/home-inventory-tracker.svg",
        "coverAlt": "Home Inventory & Warranty Tracker cover — Excel workbook, $9",
        "accent": "#9a3412",
        "accentSoft": "#fcece1",
        "facts": [
          "5 sheets",
          "500 item rows",
          "Warranty alerts",
          "2 charts"
        ],
        "description": [
          "Most people only think about a home inventory after a break-in, a flood or a claim. This workbook makes building one painless: list each item once, and it works out what the item is worth now, when its warranty ends and whether it is still covered.",
          "The Dashboard and Value Summary sheets roll everything up by room and by category, giving you a clean record for insurance, a move, or a household that simply owns more than it can remember. 26 example items show how the value and warranty columns behave before you replace them with your own."
        ],
        "bestFor": "Homeowners and renters who want an insurance-ready record of their belongings and an early warning before warranties lapse.",
        "includes": [
          "Inventory sheet with 500 item rows: room, category, purchase date and price, current value, warranty length, serial or model number, receipt flag and notes",
          "Warranty end date and status calculated from purchase date and warranty months, refreshed daily",
          "Dashboard with items tracked, total purchase cost, current value, value retained and a warranty watch list",
          "Value Summary with totals and share of value by room and by category",
          "Example data, dropdown lists and data validation that keep rooms and categories consistent",
          "Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../catalog/home-inventory-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Items tracked, purchase cost, current value, value retained, a warranty watch list and two charts."
          },
          {
            "name": "Inventory",
            "detail": "One row per item: item ID, room, category, purchase date and price, current value, warranty months, warranty end and status, serial or model number, receipt flag and notes."
          },
          {
            "name": "Value Summary",
            "detail": "Purchase cost, current value and share of value by room, by category and across both — a clear snapshot for insurance records."
          },
          {
            "name": "Instructions",
            "detail": "How warranty dates and statuses are calculated, and how to keep the list tidy as it grows."
          },
          {
            "name": "Lists",
            "detail": "The dropdown options for rooms, categories and purchase settings. Edit them to match your home."
          }
        ],
        "fileSize": "41 KB"
      },
      {
        "slug": "client-project-tracker",
        "title": "Client Project & Invoice Tracker",
        "subtitle": "Projects, time, invoices and clients in one workbook that shows what you are owed.",
        "price": 9,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 73950,
        "cover": "covers/client-project-tracker.svg",
        "coverAlt": "Client Project & Invoice Tracker cover — Excel workbook, $9",
        "accent": "#1d4ed8",
        "accentSoft": "#e6ecfb",
        "facts": [
          "7 sheets",
          "3,277 live formulas",
          "Time log to invoice",
          "2 charts"
        ],
        "description": [
          "Running client work from memory gets expensive: hours go unbilled, invoices slip, and it is hard to say which project actually pays. This workbook connects the dots. Log each work session in Time Log, and the Projects sheet shows hours logged, billable value, what has been invoiced and what is still to invoice.",
          "The Invoices sheet tracks every payment against its due date, flags overdue balances and feeds the Dashboard, where open projects, unbilled work and invoice status sit in one view. The Clients sheet keeps your client directory and default rates, and project rows pull client names straight from that list. Example data covers 5 clients, 8 projects, 36 time entries and 6 invoices."
        ],
        "bestFor": "Freelancers, designers, developers and small studios juggling several client projects with a mix of hourly and fixed-fee billing.",
        "includes": [
          "Projects sheet with billing type, rate or fee, estimated and logged hours, billable value, invoiced and to-invoice columns",
          "Time Log that turns work sessions into billable hours for each project",
          "Invoices sheet where balance, days late and status calculate themselves from today's date",
          "Clients sheet with your client directory, default rates and active-client count",
          "Dashboard with open projects, billable hours and value, unbilled work, invoice status and deadline days",
          "Example data for 5 clients, 8 projects, 36 time entries and 6 invoices",
          "Instructions sheet, dropdown lists, data validation and print-ready layouts"
        ],
        "deliverables": [
          "../catalog/client-project-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Open projects, billable hours and value, unbilled work, invoice status, deadlines and two charts."
          },
          {
            "name": "Projects",
            "detail": "Every engagement: project, client, status, billing type, rate or fee, estimated and logged hours, billable value, invoiced, to invoice, start date and deadline."
          },
          {
            "name": "Time Log",
            "detail": "One row per work session: date, project, task, hours, billable? and the billable hours that feed project values."
          },
          {
            "name": "Invoices",
            "detail": "Invoice #, project, client, issue and due dates, amount, paid to date, balance, days late and status."
          },
          {
            "name": "Clients",
            "detail": "Your client directory and default rates; project rows pull client names from here."
          },
          {
            "name": "Instructions",
            "detail": "How to set up clients, projects and billing types, and how the calculations flow between sheets."
          },
          {
            "name": "Lists",
            "detail": "Dropdown options for statuses, billing types and other fields."
          }
        ],
        "fileSize": "72 KB"
      },
      {
        "slug": "obsidian-life-os",
        "title": "Obsidian Life OS Vault",
        "subtitle": "A plain-Markdown vault for daily notes, projects, goals and reviews — no plugins required.",
        "price": 15,
        "category": "obsidian",
        "format": "Obsidian vault",
        "formatLong": "Obsidian vault (.zip) — 32 Markdown notes, 6 templates",
        "bytes": 49024,
        "cover": "covers/obsidian-life-os.svg",
        "coverAlt": "Obsidian Life OS Vault cover — Obsidian vault, $15",
        "accent": "#5b21b6",
        "accentSoft": "#eee7fb",
        "facts": [
          "32 notes",
          "6 templates",
          "8 folders",
          "No community plugins"
        ],
        "description": [
          "Life OS is a ready-to-use Obsidian vault that connects your days, projects, goals and reviews in one place. Unzip it, open the folder as a vault in Obsidian, and start with the Start Here note: a five-minute setup points Templates and Daily notes at the right folders. Both are built-in Obsidian features, so there is nothing to install and no subscription.",
          "Inside are 26 worked example notes and 6 templates covering daily notes, a projects board, areas of life, goals, weekly, monthly and yearly reviews, meeting notes, a reading list and a decision log. Every note is plain Markdown that stays readable in any text editor, and every internal link already resolves — all 295 of them."
        ],
        "bestFor": "Obsidian users — or anyone curious about it — who want a thought-through structure instead of a blank vault and a folder full of half-finished notes.",
        "includes": [
          "Start Here guide with a five-minute setup and a short maintenance routine",
          "8 numbered folders: Inbox, Daily, Projects, Areas, Goals, Templates, Reviews and Resources",
          "6 templates: Daily Note, Weekly Review, Project, Goal, Meeting Notes and Area",
          "26 example notes, including 4 projects, 5 areas, a worked goal, and weekly, monthly and yearly reviews",
          "Built-in Obsidian features only — Templates, Daily notes, links, tags and properties; no community plugins",
          "A zip that extracts to one Life OS folder"
        ],
        "deliverables": [
          "../catalog/obsidian-life-os.zip"
        ],
        "contentsLabel": "The folders",
        "contents": [
          {
            "name": "Start Here",
            "detail": "Setup in five minutes, a map of the vault and a short maintenance routine."
          },
          {
            "name": "00 Inbox",
            "detail": "A capture point for notes that do not have a home yet."
          },
          {
            "name": "01 Daily",
            "detail": "A daily notes index plus two filled-in example days."
          },
          {
            "name": "02 Projects",
            "detail": "A projects board and four worked projects, from a personal website to a first 10K."
          },
          {
            "name": "03 Areas",
            "detail": "Five ongoing areas: Career & Work, Finances, Health & Fitness, Home & Environment, Relationships."
          },
          {
            "name": "04 Goals",
            "detail": "A yearly goals note and one fully worked goal with milestones and linked notes."
          },
          {
            "name": "05 Templates",
            "detail": "Daily Note, Weekly Review, Project, Goal, Meeting Notes and Area templates."
          },
          {
            "name": "06 Reviews",
            "detail": "A review index plus example weekly, monthly and yearly reviews."
          },
          {
            "name": "07 Resources",
            "detail": "Reading list, book notes, decision log, a sample meeting note and the maintenance guide."
          }
        ],
        "fileSize": "48 KB"
      },
      {
        "slug": "travel-planner-pack",
        "title": "Travel Planner Printable Pack",
        "subtitle": "An 8-page printable kit to plan the trip, pack the bag and keep the memories.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 8 pages, US Letter (8.5 × 11 in)",
        "bytes": 156839,
        "cover": "covers/travel-planner-pack.svg",
        "coverAlt": "Travel Planner Printable Pack cover — 8-page printable PDF, $7",
        "accent": "#0369a1",
        "accentSoft": "#e1f1fb",
        "facts": [
          "8 pages",
          "US Letter",
          "56-item packing list",
          "Print at home"
        ],
        "description": [
          "This is the trip-planning kit you print once and fill in by hand: a trip-at-a-glance summary, a seven-day itinerary grid, a 56-item packing list grouped into eight panels, a travel budget, a pre-flight checklist with 30 tasks across five stages, a journal page and an emergency contacts sheet.",
          "Every page is set as a form with room to write, laid out for US Letter paper with fonts embedded so it prints the same on any printer. Print the whole pack for each trip, or just the pages you need — the packing list and budget earn their place on every long weekend."
        ],
        "bestFor": "Anyone who plans trips by hand and wants a tidy, printable record of the details — especially useful for multi-stop holidays and family travel.",
        "includes": [
          "Page 1 — Cover with contents and a how-to-use strip",
          "Page 2 — Trip at a Glance",
          "Page 3 — 7-Day Itinerary",
          "Page 4 — Packing List: 56 items in 8 panels",
          "Page 5 — Travel Budget",
          "Page 6 — Pre-Flight Checklist: 30 tasks in 5 stages",
          "Page 7 — Travel Journal",
          "Page 8 — Emergency Contacts"
        ],
        "deliverables": [
          "../catalog/travel-planner-pack.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Contents at a glance and a short how-to strip."
          },
          {
            "name": "2 · Trip at a Glance",
            "detail": "The essentials of your trip collected on one page."
          },
          {
            "name": "3 · 7-Day Itinerary",
            "detail": "A day-by-day grid for a week of plans."
          },
          {
            "name": "4 · Packing List",
            "detail": "56 items in 8 panels, so nothing gets left on the bed."
          },
          {
            "name": "5 · Travel Budget",
            "detail": "Plan and total what the trip will cost."
          },
          {
            "name": "6 · Pre-Flight Checklist",
            "detail": "30 tasks across 5 stages, from booking to boarding."
          },
          {
            "name": "7 · Travel Journal",
            "detail": "A page for the moments worth remembering."
          },
          {
            "name": "8 · Emergency Contacts",
            "detail": "Key numbers and contacts, all on one sheet."
          }
        ],
        "fileSize": "153 KB"
      },
      {
        "slug": "budget-debt-payoff-pack",
        "title": "Budget & Debt Payoff Planner",
        "subtitle": "An 8-page printable planner for a zero-based budget, a debt payoff plan and a month of spending you can see.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 8 pages, US Letter (8.5 × 11 in)",
        "bytes": 148311,
        "cover": "covers/budget-debt-payoff-pack.svg",
        "coverAlt": "Budget & Debt Payoff Planner cover — 8-page printable PDF, $7",
        "accent": "#166534",
        "accentSoft": "#e2f2e7",
        "facts": [
          "8 pages",
          "US Letter",
          "30-day challenge",
          "Print at home"
        ],
        "description": [
          "A budget only works if you can see it. This 8-page printable pack works one month at a time: give every dollar a job on the zero-based Monthly Budget, list your debts and watch the payoff tally shrink on the Debt Payoff Tracker, then keep the plan visible with a bill calendar and a weekly spending log.",
          "Alongside the core pages you get a 30-Day No-Spend Challenge, a Savings Goals sheet and a Monthly Progress Review to close the loop. Print a fresh set each month, keep it in a binder and let the paper do the reminding."
        ],
        "bestFor": "Anyone paying down debt or building a first real budget who would rather write it down than juggle another app.",
        "includes": [
          "Page 1 — Cover with contents and a four-step start-here strip",
          "Page 2 — Monthly Budget with a zero-based check",
          "Page 3 — Debt Payoff Tracker with a payoff tally",
          "Page 4 — Bill Calendar",
          "Page 5 — Savings Goals",
          "Page 6 — 30-Day No-Spend Challenge",
          "Page 7 — Weekly Spending Log",
          "Page 8 — Monthly Progress Review"
        ],
        "deliverables": [
          "../catalog/budget-debt-payoff-pack.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Contents at a glance and a four-step start-here strip."
          },
          {
            "name": "2 · Monthly Budget",
            "detail": "Plan the month's income and spending, with a zero-based check that every dollar has a job."
          },
          {
            "name": "3 · Debt Payoff Tracker",
            "detail": "List each debt and follow the payoff tally as payments land."
          },
          {
            "name": "4 · Bill Calendar",
            "detail": "Every bill on one calendar, so due dates stop surprising you."
          },
          {
            "name": "5 · Savings Goals",
            "detail": "Name your goals, set targets and track what you have put aside."
          },
          {
            "name": "6 · 30-Day No-Spend Challenge",
            "detail": "A month of small no-spend days to reset your habits."
          },
          {
            "name": "7 · Weekly Spending Log",
            "detail": "Record what you actually spent, week by week."
          },
          {
            "name": "8 · Monthly Progress Review",
            "detail": "Look back at the month, note what worked and set up the next one."
          }
        ],
        "fileSize": "145 KB"
      },
      {
        "slug": "minimal-ui-icons",
        "title": "Minimal UI Icon Pack",
        "subtitle": "60 original stroke icons on a 24px grid, ready to paste into sites, apps, slides and dashboards.",
        "price": 9,
        "category": "icons",
        "format": "SVG icon pack",
        "formatLong": "SVG icon pack (.zip) — 60 icons, manifest, README",
        "bytes": 23157,
        "cover": "covers/minimal-ui-icons.svg",
        "coverAlt": "Minimal UI Icon Pack cover — 60 SVG icons, $9",
        "accent": "#334155",
        "accentSoft": "#e8edf3",
        "facts": [
          "60 icons",
          "8 groups",
          "24 × 24 grid",
          "Commercial use"
        ],
        "description": [
          "A consistent set of 60 hand-drawn interface icons in one style: a 24 × 24 grid, a 1.75 px rounded stroke, no fills, gradients or transforms, and a currentColor stroke so every icon takes on the text colour of whatever it sits in.",
          "Each icon is a plain SVG file you can open in a text editor and paste inline, or load as an image. A manifest.json groups the set by purpose and tags every icon, so finding the right one — home, receipt, bell, umbrella — takes seconds. Use them in personal and commercial work; no attribution required."
        ],
        "bestFor": "Indie developers, designers and founders who want a coherent icon set for a landing page, dashboard, presentation deck or README without subscribing to an icon service.",
        "includes": [
          "60 SVG icons in 8 groups: navigation (8), actions (9), files (7), media (6), commerce (8), communication (6), status (9) and weather (7)",
          "24 × 24 viewBox, stroke-based, currentColor, rounded caps and joins — scales cleanly from 16 px to 48 px and beyond",
          "manifest.json with the name, group and tags of every icon",
          "README with paste-in examples plus sizing and stroke-weight tips",
          "Personal and commercial licence: use them in client work, products and slides, no attribution required"
        ],
        "deliverables": [
          "../catalog/minimal-ui-icons.zip"
        ],
        "contentsLabel": "The icon groups",
        "contents": [
          {
            "name": "Navigation · 8",
            "detail": "home, compass, map-pin, menu, arrow-left, arrow-right, arrow-up, arrow-down"
          },
          {
            "name": "Actions · 9",
            "detail": "search, edit, trash, plus, check, copy, download, refresh, settings"
          },
          {
            "name": "Files · 7",
            "detail": "folder, file, file-text, clipboard, paperclip, archive, save"
          },
          {
            "name": "Media · 6",
            "detail": "image, camera, video, music, play, volume"
          },
          {
            "name": "Commerce · 8",
            "detail": "cart, bag, credit-card, tag, gift, package, receipt, trending-up"
          },
          {
            "name": "Communication · 6",
            "detail": "mail, message-circle, phone, send, bell, share"
          },
          {
            "name": "Status · 9",
            "detail": "check-circle, alert-triangle, info, x-circle, help-circle, lock, unlock, star, eye"
          },
          {
            "name": "Weather · 7",
            "detail": "sun, moon, cloud, cloud-rain, zap, umbrella, wind"
          }
        ],
        "licenseNote": "Licence: personal and commercial use, no attribution. You may not resell or redistribute the icon files themselves as an icon pack or competing download.",
        "fileSize": "23 KB"
      },
      {
        "slug": "adhd-home-cleaning-pack",
        "title": "ADHD-Friendly Home & Cleaning Hub",
        "subtitle": "A 14-page US Letter printable reset planner — 10-minute resets, room-by-room cards, gentle energy plans and simple trackers, fill in by hand or annotate on a tablet.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 14 pages, US Letter",
        "bytes": 176218,
        "cover": "covers/adhd-home-cleaning-pack.svg",
        "coverAlt": "ADHD-Friendly Home & Cleaning Hub cover — printable PDF, 14 pages, $9",
        "accent": "#4f7a5f",
        "accentSoft": "#e2efe3",
        "facts": [
          "14 pages",
          "US Letter",
          "10-minute resets",
          "Print or annotate"
        ],
        "description": [
          "A calm, practical set of printable tools for days when the house feels loud and starting feels impossible. Each page lowers the bar enough to begin: a 10-minute reset, one room card with an \"if you only do one thing\" fallback, a 5-item declutter rule, or a low-energy plan that still counts.",
          "It is written in short, clear prompts with generous space to write — a daily reset, a weekly reset by room, a 12-week schedule with a streak grid that treats restarts as normal, laundry and dishes rescue pages, and a brain-dump page that ends in one next tiny step. It is not medical advice, diagnosis or therapy."
        ],
        "bestFor": "Adults with ADHD or executive-function challenges, anyone overwhelmed by housework after burnout, illness or a busy season, and coaches, organisers or support workers who want a low-pressure printable tool.",
        "includes": [
          "How to use: the 2-minute reset, body doubling and the timer method",
          "Daily 10-minute reset checklist and weekly reset by room",
          "Monthly deep-clean rotation for all 12 months",
          "12-week rotating cleaning schedule with a monthly habit and streak grid",
          "Six room reset cards: kitchen and bathroom, bedroom and living room, laundry and entryway",
          "Laundry system (three-basket rule, weekly load board) and dishes rescue with 2, 10 and 20-minute options",
          "Declutter page with the 5-item rule, low- vs high-energy day plans, and a brain dump page"
        ],
        "deliverables": [
          "../products-v2/adhd-home-cleaning-pack/ADHD-Friendly-Home-Cleaning-Hub.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Title page in a muted sage, cream and charcoal palette."
          },
          {
            "name": "2 · How to use this pack",
            "detail": "The 2-minute reset, body doubling and the timer method."
          },
          {
            "name": "3 · Daily 10-minute reset",
            "detail": "A short checklist of 10 small tasks."
          },
          {
            "name": "4 · Weekly reset by room",
            "detail": "A gentle weekly pass through each room."
          },
          {
            "name": "5 · Monthly deep-clean rotation",
            "detail": "One focus area for each of the 12 months."
          },
          {
            "name": "6 · 12-week cleaning schedule",
            "detail": "Rotating weekly schedule with a monthly habit and streak grid."
          },
          {
            "name": "7 · Room reset cards: Kitchen & Bathroom",
            "detail": "Each card includes an \"if you only do one thing\" fallback."
          },
          {
            "name": "8 · Room reset cards: Bedroom & Living room",
            "detail": "Two more room cards with the same low-bar format."
          },
          {
            "name": "9 · Room reset cards: Laundry & Entryway",
            "detail": "Two more room cards for the busiest drop zones."
          },
          {
            "name": "10 · Laundry system",
            "detail": "The three-basket rule and a weekly load board."
          },
          {
            "name": "11 · Dishes & kitchen rescue",
            "detail": "2, 10 and 20-minute options for the sink and counters."
          },
          {
            "name": "12 · Declutter page",
            "detail": "The 5-item rule, one small area at a time."
          },
          {
            "name": "13 · Energy day plans",
            "detail": "Low-energy day plan vs high-energy day plan."
          },
          {
            "name": "14 · Brain dump",
            "detail": "Empty your head, then choose one next tiny step."
          }
        ],
        "fileSize": "172 KB"
      },
      {
        "slug": "moving-planner-workbook",
        "title": "Moving Planner Workbook",
        "subtitle": "A 14-page US Letter printable moving binder — 8-week timeline, budget tracker, box log, room-by-room checklists, utilities tracker and first-week plan.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 14 pages, US Letter",
        "bytes": 216573,
        "cover": "covers/moving-planner-workbook.svg",
        "coverAlt": "Moving Planner Workbook cover — printable PDF, 14 pages, $9",
        "accent": "#26385c",
        "accentSoft": "#e1e7f3",
        "facts": [
          "14 pages",
          "US Letter",
          "8-week timeline",
          "Undated"
        ],
        "description": [
          "A move is dozens of small decisions wearing one big label. This workbook turns that list into a clear route: what to do eight weeks out, what to pack this weekend, what to confirm the night before, and how to make the new place feel manageable in the first seven days.",
          "It is a clean, modern printable binder with structured fields, checkboxes and comparison grids: an 8-week timeline with four tasks per week, a budget table with estimate and actual columns, a 20-row box log, eight room packing cards, utilities and address changes, a three-home comparison sheet, rental and landlord tracker, move-day schedule and a day-by-day first-week checklist. It is undated and filled in by hand or with tablet annotation."
        ],
        "bestFor": "Renters, first-time movers and homeowners planning a local or long-distance move — and families, couples, roommates or professional organisers who want one shared place for boxes, costs and tasks.",
        "includes": [
          "8-week moving timeline checklist, working from week 8 down to week 1",
          "Moving budget tracker with estimate, actual, paid and notes columns",
          "Box inventory and labelling log: 20 numbered rows plus a label template",
          "Room-by-room packing checklist with eight room cards",
          "Utilities and address change tracker: 17 rows in three groups",
          "House-hunting comparison sheet for three homes (40-point scoring) and a rental application / landlord tracker",
          "Move-day schedule with bag and final walk-through checklists, plus a first-week in the new home plan"
        ],
        "deliverables": [
          "../products-v2/moving-planner-workbook/Moving-Planner-Workbook.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Title page in deep navy, warm grey and coral."
          },
          {
            "name": "2 · 8-week timeline",
            "detail": "Four clear tasks for each week from week 8 to week 1."
          },
          {
            "name": "3 · Moving budget tracker",
            "detail": "Estimate, actual, paid and notes columns with space for contingency."
          },
          {
            "name": "4 · Box inventory log",
            "detail": "20 numbered rows for number, room, contents, fragile and unpack-first priority, plus a label template."
          },
          {
            "name": "5 · Room-by-room packing",
            "detail": "Eight focused room checklists."
          },
          {
            "name": "6 · Utilities & address changes",
            "detail": "17 rows in three groups for utilities, mail forwarding and address updates."
          },
          {
            "name": "7 · House-hunting comparison",
            "detail": "Compare three homes on the same 40-point scoring sheet."
          },
          {
            "name": "8 · Rental applications & landlords",
            "detail": "Log applications, landlord contacts and questions to ask before you apply."
          },
          {
            "name": "9 · Move-day schedule",
            "detail": "Hour-by-hour plan with a move-day bag and final walk-through checklist."
          },
          {
            "name": "10 · First week in the new home",
            "detail": "Days 1–7 checklist plus a first-night box list."
          },
          {
            "name": "11 · Maintenance & service providers",
            "detail": "Log providers, home essentials and seasonal reminders."
          },
          {
            "name": "12 · Donation & sale log",
            "detail": "Track what leaves the house and what it raised."
          },
          {
            "name": "13 · Contacts & important numbers",
            "detail": "Four groups of contacts plus a new-address strip."
          },
          {
            "name": "14 · Notes & next steps",
            "detail": "Dot-grid page with a \"remember three things\" strip."
          }
        ],
        "fileSize": "211 KB"
      },
      {
        "slug": "baby-first-year-tracker",
        "title": "Baby's First Year Tracker & Memory Book",
        "subtitle": "A 14-page US Letter fill-in keepsake for milestones, feeding, sleep, growth and all the little firsts of baby's first year — print at home and write by hand.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 14 pages, US Letter",
        "bytes": 190843,
        "cover": "covers/baby-first-year-tracker.svg",
        "coverAlt": "Baby's First Year Tracker & Memory Book cover — printable PDF, 14 pages, $9",
        "accent": "#4f78a0",
        "accentSoft": "#e2ecf5",
        "facts": [
          "14 pages",
          "US Letter",
          "Print at home",
          "Keepsake pages"
        ],
        "description": [
          "One calm, beautiful place to record the everyday rhythm of baby's first year and the once-in-a-lifetime moments you never want to forget. Spacious logs cover the practical things — feeds, sleep, diapers, medicine, growth and appointments — and keepsake pages hold the tender ones: your birth story, first holidays, handprints and a birthday wish.",
          "Designed in soft dusty blue, sage, warm cream and blush with rounded cards and gentle serif type, every page is made to be written in and kept. There is no rigid schedule — print all 14 pages or only the ones you need. This is a printable PDF for printing and handwriting; it is not a hyperlinked or editable digital planner, and no physical book is shipped."
        ],
        "bestFor": "New and expecting parents, second- or later-time parents who want a fresh book for the newest little one, and grandparents or friends looking for a thoughtful baby shower or new-baby gift.",
        "includes": [
          "Cover (\"Welcome, little one\") plus a before-baby-arrives page with hospital bag and birth preferences",
          "Birth story page and a milestones checklist from first smile to first birthday, with date lines",
          "Monthly growth log (12 rows: weight, length, head, clothing size) and a vaccination & appointment record",
          "Feeding log (13 rows), sleep log with a colour-in 24-hour band (10 rows), and a diaper & medicine log",
          "First holidays & visitors page and an \"all about me\" favourites time capsule",
          "Handprint & footprint keepsake frames and a first birthday page",
          "Photos & keepsake notes page with two photo spaces and a keepsake checklist"
        ],
        "deliverables": [
          "../products-v2/baby-first-year-tracker/baby-first-year-tracker.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "\"Welcome, little one\" with space for baby's name, birth date, weight, length and home."
          },
          {
            "name": "2 · Before baby arrives",
            "detail": "Hospital bag checklist, birth preferences and a before-the-big-day checklist."
          },
          {
            "name": "3 · Birth story",
            "detail": "Birth details at a glance, the story of your arrival, first moments, first outfit, first song and the meaning of baby's name."
          },
          {
            "name": "4 · Milestones checklist",
            "detail": "First smile, laugh, rolling, sitting, crawling, first tooth, first foods, first word, first steps and first birthday, each with a date line."
          },
          {
            "name": "5 · Monthly growth log",
            "detail": "12 rows for month, date, weight, length, head, clothing size and notes."
          },
          {
            "name": "6 · Feeding log",
            "detail": "Feed-type tick boxes, a tally strip and a 13-row log for time, feed type, amount, side or minutes, diaper and notes."
          },
          {
            "name": "7 · Sleep log",
            "detail": "Night and nap totals, a colour-in 24-hour sleep band and a 10-row sleep log."
          },
          {
            "name": "8 · Diaper & medicine log",
            "detail": "8 diaper rows and a 4-row medicine and vitamin log with space for reactions or questions."
          },
          {
            "name": "9 · Vaccination & appointment record",
            "detail": "Care-team details and 10 rows for date, age, appointment or vaccine, done tick, next due and notes."
          },
          {
            "name": "10 · First holidays & visitors",
            "detail": "10 occasion rows with date and memory lines, a visitor list and five traditions-and-firsts prompts."
          },
          {
            "name": "11 · All about me",
            "detail": "A little time capsule of nicknames, favourites, giggles, words, tricks and personality notes, plus a spot for a photo or drawing."
          },
          {
            "name": "12 · Handprint & footprint keepsake",
            "detail": "Two large framed print areas with date and age fields and a short how-to."
          },
          {
            "name": "13 · First birthday",
            "detail": "The big day, weight, length, theme, how you celebrated, guests, the cake and a birthday wish."
          },
          {
            "name": "14 · Photos & keepsake notes",
            "detail": "Two photo spaces, a keepsake checklist, storage notes and a memory-you-never-want-to-forget page."
          }
        ],
        "fileSize": "186 KB"
      },
      {
        "slug": "hyperlinked-tablet-planner",
        "title": "Undated Digital Planner for GoodNotes, Notability & Xodo",
        "subtitle": "A calm terracotta-toned yearly planner PDF with 34 undated landscape pages and 438 real internal links — tabs on every page, reusable every year.",
        "price": 12,
        "category": "printables",
        "format": "Hyperlinked PDF",
        "formatLong": "Hyperlinked PDF (.pdf) — 34 pages, A4 landscape",
        "bytes": 588227,
        "cover": "covers/hyperlinked-tablet-planner.svg",
        "coverAlt": "Undated Digital Planner for GoodNotes, Notability & Xodo cover — 34 hyperlinked pages, $12",
        "accent": "#b4532a",
        "accentSoft": "#f6e4d8",
        "facts": [
          "34 pages",
          "438 internal links",
          "Undated",
          "A4 landscape"
        ],
        "description": [
          "A calm, undated digital planner with enough structure to keep the big picture in view and enough white space to actually use on a busy Tuesday. Warm terracotta, sand, cream and olive pages hold a year overview, months, weeks, days, goals, habits, self-care, meals, finances and notes — written on with a stylus rather than typed.",
          "Eleven right-edge tabs (Home, Year, Month, Week, Day, Goals, Habits, Self-care, Meals, Finance, Notes) sit on every page, including the cover and index, and a clickable page-number marker on every page returns you to the index. Nothing is dated, so you can start any day and reuse it next year. It is a finished PDF with real internal links, not a blank template or a text-editable file; links were validated at PDF level, not inside each app."
        ],
        "bestFor": "GoodNotes, Notability and Xodo users — students, freelancers, small-business owners and busy households — who want a complete, good-looking planner PDF without building one from scratch.",
        "includes": [
          "Cover (\"A year, your way\") and an index page with eleven section cards plus ten quick links to the most-used pages",
          "Home dashboard, year-at-a-glance with twelve mini-calendars, and a year compass page",
          "Month at a glance, monthly goals and a monthly reset & reflection page",
          "Weekly spread and weekly reset; daily page, daily focus and daily reflection",
          "Goal map and 90-day goal planner; 31-day habit tracker (10 habits) and habit builder",
          "Self-care pages (sleep & wind-down, self-care menu, mood & energy check-in) and meal planner with grocery list",
          "Monthly budget, savings & sinking funds, bills & subscriptions, Cornell and lined notes, brain dump, contacts, four dot-grid pages and project notes"
        ],
        "deliverables": [
          "../products-v2/hyperlinked-tablet-planner/hyperlinked-tablet-planner.pdf"
        ],
        "contentsLabel": "The sections",
        "contents": [
          {
            "name": "Start · pages 1–2",
            "detail": "Cover with an \"Open the planner\" button, then the index: eleven section cards and ten quick links."
          },
          {
            "name": "Home · page 3",
            "detail": "\"Good morning, you\" dashboard: today's focus, energy and water, gratitude, a gentle day plan, jump-back-in shortcuts and a don't-forget list."
          },
          {
            "name": "Year · pages 4–5",
            "detail": "Year at a glance with twelve empty mini-calendars, and a year compass page for your word, intentions and what matters most."
          },
          {
            "name": "Month · pages 6–8",
            "detail": "Undated monthly calendar grid, monthly goals with room to break each one down, and a monthly reset & reflection page."
          },
          {
            "name": "Week · pages 9–10",
            "detail": "Undated seven-day spread with a main focus, three priorities and little wins, plus a ten-minute weekly reset."
          },
          {
            "name": "Day · pages 11–13",
            "detail": "Daily page, daily focus with a time-blocked day, and a daily reflection page."
          },
          {
            "name": "Goals · pages 14–15",
            "detail": "Goal map (why, milestones, obstacles, support, next actions) and a 90-day planner for up to three goals."
          },
          {
            "name": "Habits · pages 16–17",
            "detail": "31-day monthly habit tracker for up to ten habits, and a habit builder around cue, routine and reward."
          },
          {
            "name": "Self-care · pages 18–20",
            "detail": "Seven-night sleep record and wind-down menu, a self-care menu, and a mood & energy check-in."
          },
          {
            "name": "Meals · pages 21–22",
            "detail": "Weekly meal planner with a categorised grocery list, plus pantry, go-to meals, use-it-up and prep pages."
          },
          {
            "name": "Finance · pages 23–25",
            "detail": "Monthly budget, savings goals and sinking funds with a debt payoff tracker, and bills & subscriptions."
          },
          {
            "name": "Notes · pages 26–34",
            "detail": "Cornell notes, lined notes, brain dump, contacts, four dot-grid pages and a project notes page."
          }
        ],
        "fileSize": "574 KB"
      },
      {
        "slug": "paycheck-budget-tracker",
        "title": "Biweekly Paycheck Budget & Sinking Funds Tracker",
        "subtitle": "A paycheck-by-paycheck Excel budget that gives every bill a job on Check A or Check B and keeps sinking funds on track.",
        "price": 10,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 44788,
        "cover": "covers/paycheck-budget-tracker.svg",
        "coverAlt": "Biweekly Paycheck Budget & Sinking Funds Tracker cover — Excel workbook, $10",
        "accent": "#65521b",
        "accentSoft": "#f5eeda",
        "facts": [
          "8 sheets",
          "490 live formulas",
          "6 sinking funds",
          "Check A / Check B plan"
        ],
        "description": [
          "A paycheck-by-paycheck budget for people paid every two weeks (or twice a month) who want to stop guessing. Give every check a job before it lands: assign each bill to Check A or Check B, set a monthly amount aside for sinking funds, log what you actually spend and see what is left on one dashboard.",
          "It ships with a sample spanning Dec 2026–Mar 2027 so every card, chart and check is alive on first open — in January 2027 income is $6,375, bills $2,311, spending $1,030.34, savings $1,165 and left to spend $1,868.66. Recalculated in Microsoft Excel with zero error cells across default, changed-controls and cleared-inputs scenarios."
        ],
        "bestFor": "Anyone budgeting around a biweekly or twice-monthly paycheck — individuals, couples and households — who wants to see what each check has to cover before payday, without a bank connection or account.",
        "includes": [
          "Dashboard — six live cards (income, bills, spent, savings, left to spend, sinking funds saved), a Check A / Check B plan, a bill checklist, top spending categories and two charts",
          "Paychecks — up to 40 checks with automatic deductions, net pay, extra-to-savings and bills-covered totals",
          "Bills — a recurring monthly plan for up to 40 bills, each tagged to Check A or Check B, with paid/open tracking and per-check totals",
          "Sinking Funds — six funds with target, monthly set-aside, saved, remaining, progress and status",
          "Spending Log — 200 rows with category drop-downs, payment method and monthly filtering",
          "Monthly Summary — twelve months for any year you type, with income, bills, spending, savings, left over, savings rate and status",
          "Instructions — a plain-language setup guide and a quick start, plus a hidden Lists sheet driving every drop-down"
        ],
        "deliverables": [
          "../products-v2/paycheck-budget-tracker/paycheck-budget-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Six live cards (income, bills, spent, savings, left to spend, sinking funds saved), the Check A / Check B plan, a bill checklist, top spending categories and two charts. Pick the budget month from a drop-down."
          },
          {
            "name": "Paychecks",
            "detail": "Up to 40 checks with automatic deductions, net pay, extra-to-savings and bills-covered totals."
          },
          {
            "name": "Bills",
            "detail": "A recurring monthly plan for up to 40 bills, each tagged to Check A or Check B, with paid/open tracking and per-check totals."
          },
          {
            "name": "Sinking Funds",
            "detail": "Six funds with target, monthly set-aside, saved, remaining, progress and status."
          },
          {
            "name": "Spending Log",
            "detail": "200 rows with category drop-downs, payment method and monthly filtering."
          },
          {
            "name": "Monthly Summary",
            "detail": "Twelve months for any year you type, with income, bills, spending, savings, left over, savings rate and status."
          },
          {
            "name": "Instructions",
            "detail": "A plain-language setup guide and a quick start."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet holding every drop-down option."
          }
        ],
        "fileSize": "44 KB"
      },
      {
        "slug": "job-application-tracker",
        "title": "Job Application Tracker",
        "subtitle": "One Excel dashboard to track every application, interview, recruiter and offer — and see which follow-ups are overdue or due today.",
        "price": 7,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 46417,
        "cover": "covers/job-application-tracker.svg",
        "coverAlt": "Job Application Tracker cover — Excel workbook, $7",
        "accent": "#3a4f9e",
        "accentSoft": "#e5e9f8",
        "facts": [
          "8 sheets",
          "397 live formulas",
          "Tracks 200 roles",
          "Overdue follow-up flags"
        ],
        "description": [
          "Stop hunting through inboxes and browser tabs to remember which role needs a follow-up. This job search tracker keeps every application, interview round, recruiter and offer on one dashboard, and flags follow-ups that are overdue or due today for active roles.",
          "It arrives with a realistic 24-role sample search (Oct–Dec 2026) so every card, table and chart is alive on first open: 21 applications sent, 13 responses (62% response rate), 9 interview rounds, 1 offer, 6 follow-ups due and 3 of 10 weekly goals met. Recalculated in Microsoft Excel with zero error cells across default, changed-inputs and cleared-inputs scenarios."
        ],
        "bestFor": "Active job seekers applying to more than a handful of roles — career switchers, new graduates and anyone running a structured search who wants to remember who to follow up with and when.",
        "includes": [
          "Dashboard — six live cards (applications sent, responses, interview rounds, offers, response rate, follow-ups due), a pipeline-by-status table, a follow-ups-due-now snapshot, an insight strip and two charts (funnel and source breakdown)",
          "Applications — up to 200 roles with company, role, location, source, dates, salary range, contact, status, next action and notes, with status pills and automatic overdue/amber highlighting on active roles",
          "Interviews — up to 40 rounds with date and time, interviewer, type, prep notes, outcome and whether a thank-you was sent",
          "Recruiter Contacts — up to 30 people with contact details, last contact, follow-up date and a calculated status: Overdue, Due today, Scheduled or No date set",
          "Offers — compare up to 10 offers on base, bonus, benefits, decision date and status, with Total Cash Compensation calculated for you",
          "Weekly Goals — a 10-week view starting from any Monday you type, counting applications and interview rounds automatically from the other sheets",
          "Instructions — a five-minute start guide, sheet guide, formula explanations and a status cheat sheet, plus a hidden Lists sheet for every drop-down"
        ],
        "deliverables": [
          "../products-v2/job-application-tracker/job-application-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Six live cards (applications sent, responses, interview rounds, offers, response rate, follow-ups due), a pipeline-by-status table, a follow-ups-due-now snapshot sorted overdue first, an insight strip and two charts."
          },
          {
            "name": "Applications",
            "detail": "Up to 200 roles with company, role, location, source, date applied, salary range, contact, status, next action, next action date, follow-up date, days since applied and notes."
          },
          {
            "name": "Interviews",
            "detail": "Up to 40 rounds with date and time, interviewer, type, prep notes, outcome and whether a thank-you was sent."
          },
          {
            "name": "Recruiter Contacts",
            "detail": "Up to 30 people with contact details, last contact, follow-up date and a calculated status: Overdue, Due today, Scheduled or No date set."
          },
          {
            "name": "Offers",
            "detail": "Compare up to 10 offers on base, bonus, benefits, decision date and status; Total Cash Compensation is calculated for you."
          },
          {
            "name": "Weekly Goals",
            "detail": "A 10-week view starting from any Monday you type; applications and interview rounds are counted automatically from the other sheets."
          },
          {
            "name": "Instructions",
            "detail": "A five-minute start guide, sheet guide, formula explanations and a status cheat sheet."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet holding every drop-down option."
          }
        ],
        "fileSize": "45 KB"
      },
      {
        "slug": "maze-puzzles-100",
        "title": "100 Mazes for Adults",
        "subtitle": "A 53-page printable maze book — 30 easy, 40 medium and 30 hard mazes, each with exactly one route from start to finish, every one re-solved from the printed PDF, with full solutions.",
        "price": 5,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 53 pages, US Letter",
        "bytes": 725938,
        "cover": "covers/maze-puzzles-100.svg",
        "coverAlt": "100 Mazes for Adults cover — printable PDF, 53 pages, $5",
        "accent": "#3f6a4f",
        "accentSoft": "#e3f0e2",
        "facts": [
          "100 mazes",
          "53 pages",
          "Re-solved from the PDF",
          "Full solutions"
        ],
        "description": [
          "A clean, screen-free maze book you can print and enjoy at your own pace. 100 mazes — 30 easy warm-ups on 10×10 to 12×12 grids, 40 medium on 14×14 to 17×17 and 30 hard on 18×18 to 20×20 — sit four to a page on US Letter, with a short how-to-play page, a worked sample and full solutions to all 100.",
          "Each maze is a perfect maze with exactly one route from S to E. After the PDF was built, an independent verifier rebuilt all 100 mazes from the printed vector lines and solved every one by breadth-first search: all 100 routes matched the printed solutions, with no duplicate mazes. Deep teal on warm cream, ink-conscious vector pages — made to be printed and solved with a pencil, not interactive."
        ],
        "bestFor": "Adults who want a screen-free puzzle break, and teachers, tutors or activity coordinators looking for a ready-made set of 100 checked mazes with answers.",
        "includes": [
          "100 mazes — 30 easy (10×10 to 12×12 grids), 40 medium (14×14 to 17×17) and 30 hard (18×18 to 20×20), clearly labelled and grouped",
          "Every maze is a perfect maze with exactly one route from S to E — checked by an independent solver rebuilt from the printed PDF lines",
          "Start and finish marked with a teal S circle and an amber E circle in every maze",
          "Deep teal on warm cream with a light panel behind each maze and thin, ink-conscious vector walls",
          "How to play in four short steps, a solved sample maze and a difficulty guide with grid-size ranges",
          "Full solutions for all 100 mazes, four per page, each showing the same walls with one teal route drawn from S to E",
          "US Letter (8.5 × 11 in), 53 pages, embedded fonts; printable and not interactive"
        ],
        "deliverables": [
          "../products-v2/maze-puzzles-100/maze-puzzles-100.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover",
            "detail": "Page 1 — title page with the puzzle mix at a glance."
          },
          {
            "name": "How to play",
            "detail": "Page 2 — four short steps, a solved sample maze, the difficulty guide and where answers start."
          },
          {
            "name": "Easy · 1–30",
            "detail": "Pages 3–10 — mazes 1–30 on 10×10 to 12×12 grids."
          },
          {
            "name": "Medium · 31–70",
            "detail": "Pages 11–20 — mazes 31–70 on 14×14 to 17×17 grids, four per page."
          },
          {
            "name": "Hard · 71–100",
            "detail": "Pages 21–28 — mazes 71–100 on 18×18 to 20×20 grids, four per page."
          },
          {
            "name": "Solutions",
            "detail": "Pages 29–53 — routes for all 100 mazes, four per page, in the same order as the puzzles."
          }
        ],
        "fileSize": "709 KB"
      },
      {
        "slug": "word-search-puzzles-100",
        "title": "100 Word Search Puzzles",
        "subtitle": "A 53-page printable word search book — 100 themed puzzles across 12 themes, 1,100 words each checked to appear exactly once, with full solutions.",
        "price": 5,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 53 pages, US Letter",
        "bytes": 670319,
        "cover": "covers/word-search-puzzles-100.svg",
        "coverAlt": "100 Word Search Puzzles cover — printable PDF, 53 pages, $5",
        "accent": "#3b3a94",
        "accentSoft": "#e6e5f8",
        "facts": [
          "100 puzzles",
          "53 pages",
          "1,100 words checked",
          "12 themes"
        ],
        "description": [
          "A calm, screen-free word search book you can print and enjoy at your own pace. 100 themed puzzles — 30 easy warm-ups on 12×12 grids with 10 words, 40 medium on 13×13 with 11 words and 30 hard on 14×14 with 12 words — cover 12 themes and 1,100 words, four grids to a page on US Letter with a short how-to-play page and a worked sample.",
          "After the PDF was built, an independent verifier parsed all 100 printed grids and word banks and scanned every direction for each word: all 1,100 words were found exactly once, at their intended placement, and no duplicate grids or word sets were found. Alphabetical word banks, indigo and amber on cream, and full solutions to all 100 puzzles."
        ],
        "bestFor": "Adults and older kids who enjoy a calm pencil puzzle, and teachers or activity coordinators who want a themed set of 100 ready-to-print word searches with answers.",
        "includes": [
          "100 puzzles across 12 themes — Animals, Christmas, Farm, Food, Music, Nature, Ocean, School, Space, Sports, Travel and Weather",
          "30 easy (12×12, 10 words, across and down only), 40 medium (13×13, 11 words, plus two forward diagonals) and 30 hard (14×14, 12 words, all eight directions including backwards)",
          "1,100 words, each checked against the printed grid to appear exactly once in an allowed direction",
          "Alphabetical word bank printed in three columns under every grid, so you can cross words off as you find them",
          "Calm indigo and amber palette with ink-conscious vector pages and embedded fonts",
          "How to play in four short steps with a solved sample grid and a difficulty guide",
          "Full solutions for all 100 puzzles, four per page, each showing the same grid with every word highlighted in amber"
        ],
        "deliverables": [
          "../products-v2/word-search-puzzles-100/word-search-puzzles-100.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover",
            "detail": "Page 1 — title page with the puzzle mix at a glance."
          },
          {
            "name": "How to play",
            "detail": "Page 2 — four short steps, a solved sample grid, the difficulty guide and where answers start."
          },
          {
            "name": "Easy · 1–30",
            "detail": "Pages 3–10 — 30 puzzles on 12×12 grids with 10 words, across and down only."
          },
          {
            "name": "Medium · 31–70",
            "detail": "Pages 11–20 — 40 puzzles on 13×13 grids with 11 words, plus two forward diagonals."
          },
          {
            "name": "Hard · 71–100",
            "detail": "Pages 21–28 — 30 puzzles on 14×14 grids with 12 words, all eight directions."
          },
          {
            "name": "Solutions",
            "detail": "Pages 29–53 — answers for all 100 puzzles, four per page, with every word highlighted in amber."
          }
        ],
        "fileSize": "655 KB"
      },
      {
        "slug": "teacher-classroom-pack",
        "title": "Teacher Classroom Organization Pack",
        "subtitle": "Calm, ready-to-print tools for the school year: substitute sheet, weekly lesson plan grid, seating chart, roster, logs, passes, coupons, labels and more.",
        "price": 8,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 18 pages, US Letter",
        "bytes": 173918,
        "cover": "covers/teacher-classroom-pack.svg",
        "coverAlt": "Teacher Classroom Organization Pack cover — printable PDF, 18 pages, $8",
        "accent": "#1f6f78",
        "accentSoft": "#dceff1",
        "facts": [
          "18 pages",
          "16 ready-to-use tools",
          "US Letter",
          "Print & reprint"
        ],
        "description": [
          "An 18-page printable PDF that puts the pages you reach for every week into one calm, matching set: a substitute teacher info sheet, a Monday-to-Friday lesson plan grid with four blocks a day, a 25-desk seating chart, a 22-row class roster and contact log, parent communication and behaviour logs, and a supply and loan tracker.",
          "Print-and-cut pages cover six hall passes, eight reward coupons and ten desk and name labels. Planning sheets add a small-group rotation planner, meeting and PD notes, a 12-month birthday chart, four morning starter half-sheets and a nine-task early finisher choice board. Near-black ink with one soft teal accent on white, US Letter, printable and not a typed fillable form."
        ],
        "bestFor": "K-8 teachers, new teachers and student teachers building a first substitute folder or desk binder, subs who want a clean info sheet to leave, and homeschool co-op or club leaders running weekly sessions.",
        "includes": [
          "Substitute teacher info sheet — daily schedule, before you leave, need to know, who to ask and notes for the sub",
          "Weekly lesson plan grid (Mon–Fri, four blocks a day, this week's focus, prep and reminders, closing circle)",
          "Seating chart with 25 numbered desk spaces, and a class roster and contact log with 22 student rows",
          "Parent communication log (14 rows) and behaviour and incident log (12 rows) with a method key and follow-up columns",
          "A page of six hall passes, eight reward coupons and ten desk and name labels, each with a dashed cut line",
          "Small-group rotation planner, meeting and PD notes, 12-month birthday chart and supply and loan tracker",
          "Four morning starter half-sheets and a nine-task early finisher choice board",
          "How-to-use page with six setup steps and a what-to-print-first table; US Letter (8.5 × 11 in), 18 pages, embedded fonts"
        ],
        "deliverables": [
          "../products-v2/teacher-classroom-pack/teacher-classroom-pack.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Pages 1–2 — six setup steps, tips and a print-first table."
          },
          {
            "name": "The four core pages",
            "detail": "Pages 3–6 — substitute info sheet, weekly lesson plan grid, seating chart (25 desks), class roster (22 rows)."
          },
          {
            "name": "Logs",
            "detail": "Pages 7–8 — parent communication log (14 rows) and behaviour and incident log (12 rows)."
          },
          {
            "name": "Print & cut",
            "detail": "Pages 9–11 — six hall passes, eight reward coupons, ten desk and name labels."
          },
          {
            "name": "Planning sheets",
            "detail": "Pages 12–15 — small-group rotation planner, meeting and PD notes, 12-month birthday chart, supply and loan tracker."
          },
          {
            "name": "Extra minutes",
            "detail": "Pages 16–18 — four morning starter half-sheets and a nine-task early finisher choice board."
          }
        ],
        "fileSize": "170 KB"
      },
      {
        "slug": "botanical-coloring-book",
        "title": "Botanical Coloring Book",
        "subtitle": "Thirty original botanical plates to color — mandalas, wreaths, potted plants, bouquets, single blooms, butterflies, mushrooms, ferns and frames — one design per page.",
        "price": 5,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 33 pages, US Letter",
        "bytes": 528696,
        "cover": "covers/botanical-coloring-book.svg",
        "coverAlt": "Botanical Coloring Book cover — printable PDF, 33 pages, $5",
        "accent": "#4f7a5a",
        "accentSoft": "#e3f0e5",
        "facts": [
          "30 original plates",
          "33 pages",
          "One design per page",
          "Vector line art"
        ],
        "description": [
          "Thirty original line-art plates to color, each alone on a single-sided US Letter page: four mandalas, three wreaths, potted and hanging plants, a mason-jar wildflower bouquet, single blooms, leaf studies, three butterfly designs, two mushroom scenes, three ready-to-frame borders, succulents and a page of bees with blossoms. Every plate is drawn as clean vector line art — confident outlines, finer inner detail and nothing filled in solid black.",
          "The book opens with a how-to page and a complete contents list of all 30 plates, and closes with a Color Test & Notes page with 12 swatch boxes and 6 note lines for trying pens and planning palettes. Near-black outlines on white, ink-conscious pages, US Letter, 33 pages — printable at home and not interactive."
        ],
        "bestFor": "Adults and teens who unwind with colored pencils or fine-liners, plant and garden lovers, teachers and carers looking for calm screen-free pages, and anyone putting together a small printable gift with a new set of pencils.",
        "includes": [
          "30 original botanical plates, one per page: 4 mandalas, 3 wreaths, 3 potted and hanging plants, 2 bouquets, 4 single blooms, a wildflower row, 3 leaf studies, 3 butterfly designs, 2 mushroom scenes, 3 frames, succulents and cacti, and bees with blossoms",
          "Single-sided pages — one design per print, so the reverse side is never spoiled; print any page again for a second palette",
          "How-to-use page with five ways to get more from the book and a full contents list of all 30 plates",
          "Color Test & Notes page at the back with 12 swatch boxes and 6 note lines",
          "Bold to fine detail for every mood — start with the large shapes, then work inward to the fine veins, seeds and dots",
          "Clean vector line art with no solid black fills and no photographs or stock images anywhere in the file",
          "Near-black outlines on white, captions showing plate number, title and book name; US Letter (8.5 × 11 in), 33 pages, embedded fonts"
        ],
        "deliverables": [
          "../products-v2/botanical-coloring-book/botanical-coloring-book.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Pages 1–2 — five ways to get more from the book and the full contents list."
          },
          {
            "name": "Mandalas & wreaths",
            "detail": "Pages 3–9 — plates 01–07: four mandalas and three wreaths."
          },
          {
            "name": "Plants & bouquets",
            "detail": "Pages 10–14 — plates 08–12: potted and hanging plants, wildflower bouquet, rose and peony bouquet."
          },
          {
            "name": "Blooms & leaves",
            "detail": "Pages 15–22 — plates 13–20: peony, sunflower, garden rose, water lily, wildflower row, tropical and falling leaves, leaf pattern."
          },
          {
            "name": "Butterflies, mushrooms & frames",
            "detail": "Pages 23–30 — plates 21–28: three butterfly designs, two mushroom scenes, three borders to frame."
          },
          {
            "name": "Succulents, bees & notes",
            "detail": "Pages 31–33 — plates 29–30 plus the Color Test & Notes page."
          }
        ],
        "fileSize": "516 KB"
      },
      {
        "slug": "family-emergency-binder",
        "title": "Family Emergency Binder & Home Safety Planner",
        "subtitle": "One calm, printable place for your household's emergency contacts, medical and insurance records, evacuation plan, important documents and 72-hour kit.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 16 pages, US Letter",
        "bytes": 181454,
        "cover": "covers/family-emergency-binder.svg",
        "coverAlt": "Family Emergency Binder & Home Safety Planner cover — printable PDF, 16 pages, $9",
        "accent": "#a3462b",
        "accentSoft": "#fbe4d6",
        "facts": [
          "16 pages",
          "ICE & medical records",
          "Floor-plan evacuation grid",
          "72-hour kit checklist"
        ],
        "description": [
          "When something goes wrong, the last thing you need is to search three drawers and four phones for a policy number, an allergy list or the name of the neighbour with a spare key. This 16-page printable binder puts the practical details of running a household in one calm, well-organised pack: two ICE contact cards, three household member profiles, a ten-row insurance summary, a medical and medication table, utilities and service providers, a home safety checklist and an 18-row important documents checklist.",
          "A floor-plan grid helps you sketch escape routes, two ways out and a meeting point; four cut-out wallet emergency cards fit in a purse or wallet; a 72-hour kit checklist covers water, food, health, documents, tools, family and the car; and an annual review log and continuity page let someone else step in if needed. The pages never ask for passwords, PINs or alarm codes — they point you to a password manager instead. One muted teal accent on warm off-white, US Letter, printable and not a typed fillable form."
        ],
        "bestFor": "Couples, families, single parents, renters and homeowners who want key household information in one dependable place — and adult children helping to organise care for ageing parents.",
        "includes": [
          "Emergency contacts (ICE) page — two ICE contact cards, local and helpline numbers, quick family and medical contacts",
          "Household members — three detailed profile cards per page (print again for more)",
          "Insurance policies summary (ten policy rows, health plan quick facts, claim checklist) and medical information page with allergies, conditions, doctors, pharmacy and nine medication rows",
          "Utilities and service providers log (eleven rows) with a clear reminder never to store passwords, PINs or alarm codes in the binder",
          "Home safety and evacuation plan — floor-plan sketch grid, meeting point, two ways out, drill dates and utility shut-offs — plus a twice-yearly home safety checklist",
          "Important documents checklist (18 rows), childcare/school/work contacts, neighbours and local helpers",
          "72-hour kit checklist (six cards), four wallet-sized cut-out emergency cards, a six-year annual review log and a continuity page for whoever steps in",
          "How-to-use page with a first-30-minutes checklist; US Letter (8.5 × 11 in), 16 pages, embedded fonts; not legal, financial or medical advice"
        ],
        "deliverables": [
          "../products-v2/family-emergency-binder/Family-Emergency-Binder.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Pages 1–2 — gather, fill in, review, a first-30-minutes checklist and contents."
          },
          {
            "name": "ICE contacts & household members",
            "detail": "Pages 3–4 — two ICE contact cards, helpline numbers and three household member profiles."
          },
          {
            "name": "Insurance & medical",
            "detail": "Pages 5–6 — policy summary (10 rows), medical conditions, allergies and a nine-row medication table."
          },
          {
            "name": "Utilities & evacuation",
            "detail": "Pages 7–9 — service providers, floor-plan grid, meeting point, two ways out and the home safety checklist."
          },
          {
            "name": "Documents, school, work & helpers",
            "detail": "Pages 10–12 — 18-row documents checklist, childcare/school/work cards, neighbours and local helpers."
          },
          {
            "name": "Kit, cards, review & continuity",
            "detail": "Pages 13–16 — 72-hour kit checklist, four wallet cards, annual review log and the continuity page."
          }
        ],
        "fileSize": "177 KB"
      },
      {
        "slug": "pet-care-planner",
        "title": "Pet Care Planner & Records Pack",
        "subtitle": "A calm, printable care binder for one pet — profile, feeding, medicines, vaccinations, vet visits, weight, sitter notes, emergency plan, budget, grooming and training in one place.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 14 pages, US Letter",
        "bytes": 169571,
        "cover": "covers/pet-care-planner.svg",
        "coverAlt": "Pet Care Planner & Records Pack cover — printable PDF, 14 pages, $7",
        "accent": "#a85a2e",
        "accentSoft": "#fbe6d2",
        "facts": [
          "14 pages",
          "One pet per pack",
          "Vet, vaccine & meds records",
          "Sitter instructions"
        ],
        "description": [
          "Whether you share your home with a dog, cat, rabbit, bird or reptile, daily care is easier when the important details live in one place. This 14-page printable binder is written for one pet: profile and microchip details, a daily feeding and water schedule with a seven-day tracker, a medication and treatment log with a weekly tick grid, a twelve-row vaccination and deworming record, a vet visit log, and a weight chart with a weigh-in log.",
          "A sitter/handler instructions page captures the little things only you know — the words your pet understands, the treat limit, the safe spot during thunderstorms — and an emergency page has room for your vet, a 24-hour clinic and your chosen poison helpline. A monthly budget and expense log keeps costs visible, and the grooming, training and favourites pages round out the pack. Print it again for each additional pet. One warm rust accent on off-white, US Letter, printable and not a typed fillable form."
        ],
        "bestFor": "Pet owners who want a simple paper record for a dog, cat, small animal, bird or reptile — first-time owners, multi-pet homes (one pack per pet), foster carers, and anyone caring for an ageing pet with regular medicines or vet visits.",
        "includes": [
          "Pet profile with photo space, microchip and ID details, food, allergies, handling notes and vet/ID cards",
          "Daily feeding and water schedule with a meal plan, food rules and a seven-day tracker",
          "Medication and treatment log — parasite prevention, an eleven-row medicine table and a weekly dose grid",
          "Vaccination and deworming record (12 rows, batch, due date, reminder boxes) and an eight-row vet visit log",
          "Weight tracker with a blank grid to plot weight and an eleven-row weigh-in log",
          "Sitter/handler instructions page and an emergency page (regular vet, 24-hour clinic, poison helpline card, lost-pet fields, spending limit, pet go-bag)",
          "Monthly pet budget and expense log, twelve-row grooming log, training log with a sixteen-skill milestone checklist, and a favourites, toys and routines page",
          "How-to-use page with a first-things checklist; US Letter (8.5 × 11 in), 14 pages, embedded fonts; a record-keeping tool, not veterinary advice"
        ],
        "deliverables": [
          "../products-v2/pet-care-planner/Pet-Care-Planner.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Pages 1–2 — three-step guide, first-things checklist and contents."
          },
          {
            "name": "Profile & feeding",
            "detail": "Pages 3–4 — one-pet profile, daily feeding and water schedule, seven-day tracker."
          },
          {
            "name": "Health records",
            "detail": "Pages 5–8 — medication log, vaccination and deworming record, vet visit log, weight chart and weigh-in log."
          },
          {
            "name": "Sitter & emergency",
            "detail": "Pages 9–10 — sitter/handler instructions, vet, 24-hour clinic and poison helpline cards, lost-pet and go-bag fields."
          },
          {
            "name": "Budget & grooming",
            "detail": "Pages 11–12 — monthly budget and expense log, grooming and hygiene log."
          },
          {
            "name": "Training & favourites",
            "detail": "Pages 13–14 — training goals, ten-row log, sixteen-skill milestone checklist, favourites, toys and routines."
          }
        ],
        "fileSize": "166 KB"
      },
      {
        "slug": "short-term-rental-host-tracker",
        "title": "Short-Term Rental Host Income & Expense Tracker",
        "subtitle": "An Excel workbook for Airbnb, Vrbo and direct-booking hosts: a reservations ledger, expense log, cleaning and mileage tracker, monthly and per-property profit and loss, and a tax set-aside estimate — all formula-driven.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx) — 8 sheets, no macros",
        "bytes": 136176,
        "cover": "covers/short-term-rental-host-tracker.svg",
        "coverAlt": "Short-Term Rental Host Income & Expense Tracker cover — Excel workbook, 8 sheets, $12",
        "accent": "#1f5f8b",
        "accentSoft": "#d9ebf6",
        "facts": [
          "8 sheets",
          "400-stay reservations log",
          "Per-property P&L",
          "2 charts"
        ],
        "description": [
          "Most host spreadsheets make you choose between a booking calendar and a bookkeeping file. This one is both: log each stay, expense and turnover once and the Monthly Summary, Annual Summary, occupancy metrics and Dashboard follow from those entries. It ships with a full year of clearly labelled sample data — 4 fictional properties, 192 stays, 83 expense lines and 100 turnovers — so every total, margin, chart and flag can be seen working before you type a real number.",
          "The Reservations sheet holds 400 formatted rows with automatic nights, gross total and net payout; Expenses and Turnovers hold 300 rows each with dropdowns for property, category and type; the Properties sheet holds your tracking year, up to 10 properties, monthly mortgage or rent allocation and four tax set-aside rates. The Dashboard shows ten headline cards, a per-property table and two real charts. Standard Excel functions only, no macros or add-ins — and a planning estimate, not tax advice."
        ],
        "bestFor": "Airbnb, Vrbo and Booking.com hosts with 1 to 10 properties who want an honest per-property profit picture, a clean deductible expense log and a rough tax set-aside without paying for a property-management suite.",
        "includes": [
          "Dashboard — ten key-number cards (gross revenue, expenses, net income, margin, nights, occupancy, ADR, RevPAR, tax set-aside, net after set-aside), a per-property table with TOTAL row and two charts",
          "Monthly Summary — 12 months plus TOTAL: income by platform (Airbnb, Vrbo, Booking.com, Direct, Other), cleaning fees collected, platform fees, mortgage/rent allocation and nine expense categories",
          "Reservations — 400 formatted rows with property and platform dropdowns, automatic nights, gross total, platform fees and net payout",
          "Expenses — 300 rows with category dropdown (Utilities, Supplies, Cleaning, Maintenance, Property taxes, Insurance, Software & marketing, HOA & licensing, Other) and payee notes",
          "Turnovers — 300 rows for cleaning time, cost, tip, round-trip miles, automatic mileage value at your rate, and stay nights covered",
          "Annual Summary — annual P&L and operating metrics per property (occupancy, ADR, RevPAR, average length of stay, share of portfolio net) plus a month-by-property grid",
          "Properties settings sheet — tracking year, up to 10 properties, monthly mortgage or rent entered once, tax set-aside rates and mileage rate",
          "Instructions sheet with a colour legend, sheet map and calculation notes; sample data for all 12 months of 2026 (fictional, clearly labelled)"
        ],
        "deliverables": [
          "../products-v2/short-term-rental-host-tracker/short-term-rental-host-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Ten key-number cards, a per-property table with a TOTAL row and two charts."
          },
          {
            "name": "Monthly Summary",
            "detail": "12 months plus TOTAL — income by platform, cleaning fees, nine expense categories, net income and margin."
          },
          {
            "name": "Reservations",
            "detail": "400 rows: property, platform, guest, check-in/out, nights, gross rent, cleaning fee, platform fees, net payout."
          },
          {
            "name": "Expenses",
            "detail": "300 rows: date, property, category, payee and amount — a deductible expense log."
          },
          {
            "name": "Turnovers",
            "detail": "300 rows: cleaning type, minutes, cost, tip, mileage value and stay nights covered."
          },
          {
            "name": "Annual Summary",
            "detail": "Annual P&L by property, operating metrics (occupancy, ADR, RevPAR) and a month-by-property net income grid."
          },
          {
            "name": "Properties",
            "detail": "Tracking year, up to 10 properties, mortgage/rent allocation, tax set-aside rates and mileage rate."
          },
          {
            "name": "Instructions",
            "detail": "Step-by-step guide, colour legend, sheet map and calculation logic."
          }
        ],
        "fileSize": "133 KB"
      },
      {
        "slug": "meal-planner-grocery-pack",
        "title": "Weekly Meal Planner & Grocery List Pack",
        "subtitle": "An 18-page printable meal planner and grocery list binder — weekly grids, aisle and by-store shopping lists, pantry, freezer and spice checklists, recipe cards, a budget grocery log, lunchbox planner and holiday menu.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 18 pages, US Letter (8.5 × 11 in)",
        "bytes": 210844,
        "cover": "covers/meal-planner-grocery-pack.svg",
        "coverAlt": "Weekly Meal Planner & Grocery List Pack cover — printable PDF, 18 pages, $7",
        "accent": "#5b6b3a",
        "accentSoft": "#eaf0d2",
        "facts": [
          "18 pages",
          "US Letter",
          "7-day plan grids",
          "8 aisle sections"
        ],
        "description": [
          "Deciding what to cook is easier when the week is on paper and the shopping list is already written. The Weekly Meal Planner & Grocery List Pack is an 18-page printable binder that takes you from the weekly plan to the shop to the shelf, with a few pages for the things that quietly drain the food budget — takeaway, wasted leftovers and the “nothing in the cupboard” nights.",
          "Start with the seven-day meal plan, or use the second weekly grid when the week needs prep notes and a make-ahead plan. Write the shopping list by aisle (eight sections) or by store when you shop in more than one place. Pantry, freezer and spice checklists tell you what you already own before you buy it again, four cut-out recipe cards hold the household favourites, and the budget log, takeaway tracker, lunchbox planner, meal-prep day plan and holiday menu cover the rest of the month. One olive accent on a soft off-white background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Anyone who cooks for a household and is tired of the 5pm “what's for dinner?” question — busy families, couples and shared houses, batch-cookers and meal-preppers, budget-conscious shoppers, and anyone who wants a paper plan on the fridge rather than another app.",
        "includes": [
          "Two weekly meal plan grids — a clean 7-day breakfast, lunch, dinner and snack grid, and a second version with prep notes and a prep-ahead plan",
          "Grocery lists by aisle (eight aisle sections) and by store (two store lists with subtotals, coupons and a before-you-check-out list)",
          "Pantry, freezer and spice-and-staples checklists so you restock only what is running low",
          "Four recipe cards (two per page) with ingredients, method and serves / prep / cook / temp fields",
          "Budget grocery log, monthly meal rotation, takeaway and eating-out tracker",
          "Kids' lunchbox planner, meal-prep day plan and holiday or guest meal plan"
        ],
        "deliverables": [
          "../products-v2/meal-planner-grocery-pack/meal-planner-grocery-pack.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step guide, a “fill these in first” checklist, short how-to notes and the full contents."
          },
          {
            "name": "Weekly meal plan",
            "detail": "7-day breakfast, lunch, dinner and snack grid with notes, meals to repeat, recipes to try and leftovers to use first."
          },
          {
            "name": "Weekly plan with prep notes",
            "detail": "The same 7-day grid plus a prep-notes column, a prep-ahead plan and a “use it up this week” list."
          },
          {
            "name": "Grocery list by aisle",
            "detail": "Eight aisle sections with common items to tick, dotted lines for extras, and an estimated vs actual spend strip."
          },
          {
            "name": "Grocery list by store",
            "detail": "Two store lists with subtotals, coupons and offers, a price memory table and a before-you-check-out checklist."
          },
          {
            "name": "Pantry, freezer & spice checklists",
            "detail": "19-row pantry table, 15-row freezer table with a use-first basket, and tick lists for spices, baking staples and condiments."
          },
          {
            "name": "Recipe cards 01–04",
            "detail": "Four cut-out cards (two per page) with ingredients, method steps 1–8 and a notes / swaps line."
          },
          {
            "name": "What's in my fridge?",
            "detail": "Use-it-up table, shelf check, leftover lunch ideas and a match-it-to-a-meal prompt."
          },
          {
            "name": "Budget, rotation & takeaway",
            "detail": "Monthly grocery budget log, 21-slot meal pool, five-week theme plan and a 12-row takeaway and eating-out tracker."
          },
          {
            "name": "Lunchbox, meal-prep & holiday",
            "detail": "7-day lunchbox grid and idea banks, prep-day timeline with fridge / freezer / lunchbox cards, and a guest menu by course."
          }
        ],
        "fileSize": "206 KB"
      },
      {
        "slug": "home-inventory-records",
        "title": "Home Inventory & Warranty Records Pack",
        "subtitle": "An 18-page printable home inventory binder — reusable room-by-room sheets, a worked example, electronics and valuables, warranties, maintenance, receipts, moving boxes, emergency kit, insurer checklist and annual review.",
        "price": 8,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 18 pages, US Letter (8.5 × 11 in)",
        "bytes": 206204,
        "cover": "covers/home-inventory-records.svg",
        "coverAlt": "Home Inventory & Warranty Records Pack cover — printable PDF, 18 pages, $8",
        "accent": "#3d5a73",
        "accentSoft": "#dbe7f0",
        "facts": [
          "18 pages",
          "US Letter",
          "2 reusable room sheets",
          "Worked example"
        ],
        "description": [
          "Most of us could not say off the top of our heads what model the TV is, when the washing machine was bought, or which folder holds the sofa receipt. The Home Inventory & Warranty Records Pack is an 18-page printable binder that keeps those answers in one calm place — for insurance, for moving, and for the day something breaks while it is still under warranty.",
          "Walk one room at a time with the reusable 16-row room sheet (pages 03 and 04 are identical, so print one per room); a filled-in fictional example on page 05 shows the level of detail to aim for. Then log electronics and valuables, appliances with warranty end dates, maintenance by season, receipts and documents, moving boxes, the emergency kit and the records an insurer usually asks for. The pack deliberately leaves out passwords, PINs and alarm codes — those belong in a password manager or with your insurer, not in a household binder. One slate blue accent on a soft off-white background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Homeowners and renters who want a clear record of what they own and what is still under warranty — people preparing for (or recovering from) an insurance claim, anyone about to move house, new homeowners setting up a home folder, and anyone who has ever stood in a kitchen at 8am with a broken fridge and no idea where the receipt went.",
        "includes": [
          "Two reusable room-by-room inventory sheets (16 rows, eight columns) plus a filled-in worked example",
          "Electronics and valuables list, and an appliances and warranties log with a “before you claim” checklist",
          "Seasonal home maintenance schedule, receipts and documents folder log, and a 16-row moving box log",
          "Emergency kit checklist, safety equipment register and family escape plan",
          "Records to share with your insurer, annual home review, floor-plan sketch grid, room index and photo log",
          "Warranty claim and repair tracker, service providers and contacts, and a lined notes page"
        ],
        "deliverables": [
          "../products-v2/home-inventory-records/home-inventory-records.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step guide, a “fill these in first” checklist, short how-to notes and the full contents."
          },
          {
            "name": "Room-by-room inventory (×2 sheets)",
            "detail": "Two identical 16-row sheets (item, brand/model, serial no., purchase date, retailer, price, warranty ends, photo/note) — print one per room."
          },
          {
            "name": "Worked example",
            "detail": "A fictional living-room sheet filled in with eight sample rows, plus notes on being specific and photographing the proof."
          },
          {
            "name": "Electronics & valuables",
            "detail": "15-row device table (make and model, serial no., bought/gifted, price, warranty ends, proof, photo synced) with a photo checklist."
          },
          {
            "name": "Appliances & warranties",
            "detail": "12-row appliance table with a “before you claim — have these ready” checklist and service history lines."
          },
          {
            "name": "Home maintenance schedule",
            "detail": "Spring, summer, autumn and winter checklists (eight jobs each, with done/date lines) plus twelve monthly or as-needed jobs."
          },
          {
            "name": "Receipts, moving boxes & room index",
            "detail": "12-row folder log, 16-row moving box log with packing key, and a 13-row room index and photo log with file-naming examples."
          },
          {
            "name": "Emergency kit & safety equipment",
            "detail": "12-row equipment register, family escape plan, 22-item emergency kit checklist and a water, food and battery rotation table."
          },
          {
            "name": "Insurer records, annual review & floor plan",
            "detail": "Policy at a glance, “in the first hour” list, claim checklist in five groups, annual home review and a 12 × 10 floor-plan grid with an 18-slot room key."
          },
          {
            "name": "Warranty claims, contacts & notes",
            "detail": "13-row fault log with status key, 15 service-provider roles plus utilities, a next-steps checklist and a lined notes page."
          }
        ],
        "fileSize": "201 KB"
      },
      {
        "slug": "teacher-gradebook-tracker",
        "title": "Teacher Gradebook & Attendance Tracker",
        "subtitle": "An Excel gradebook for teachers: 30 students, 12 assignments, weighted categories and automatic letter grades, a monthly attendance grid, a missing-work tracker, parent-contact log and a one-page term dashboard with charts.",
        "price": 10,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx) — 7 sheets, no macros",
        "bytes": 71290,
        "cover": "covers/teacher-gradebook-tracker.svg",
        "coverAlt": "Teacher Gradebook & Attendance Tracker cover — Excel workbook, 7 sheets, $10",
        "accent": "#3b3a7a",
        "accentSoft": "#e3e1fb",
        "facts": [
          "7 sheets",
          "30 students × 12 assignments",
          "Monthly attendance grid",
          "2 charts"
        ],
        "description": [
          "Gradebooks live in a dozen places: a paper mark book, a printed attendance roll, sticky notes about missing homework, and an inbox of parent emails. This workbook puts them on one linked set of sheets. Enter names once on the roster, type scores and attendance marks into the white and gold cells, and the term percentage, letter grade, class averages, missing-work flags and dashboard all follow from those entries.",
          "It arrives with a complete fictional sample class — 30 invented students, 12 assignments worth 525 points, a term of scores with 11 deliberate blanks, a month of attendance, 14 missing-work rows and 12 parent-contact entries — so every total, letter grade, flag and chart can be seen working before you type a real name. Grades weights are editable and re-balance if a category is empty; attendance is a one-month calendar grid (P / A / L / E dropdowns) with per-student rates; Missing Work and Parent Contacts are 50-row logs with dropdowns and overdue flags; the Dashboard shows ten key-number cards, a grade distribution, an assignment table and two real charts. Standard Excel functions only — and it is one workbook for one class, not a school-wide system."
        ],
        "bestFor": "Secondary teachers who grade by points and weighted categories, homeroom or advisory teachers who need one class list with contacts, seat numbers and a monthly attendance sheet, tutors and homeschool co-ops teaching up to 30 students, and anyone moving off paper mark books who wants a familiar grid that does its own totals.",
        "includes": [
          "Dashboard — ten headline cards (class average, highest and lowest term %, passing rate, watch list, attendance rate, absences, missing not submitted, contacts logged, assignments), grade distribution A–F, category averages vs targets, a 12-row assignment table with flags and two charts",
          "Grades — 30 students × 12 assignments with automatic earned and possible totals, four category percentages, weighted term %, letter grade, per-assignment class average / high / low, editable weights with a 100% check and an editable F/D/C/B/A scale",
          "Attendance — a one-month calendar grid: pick any month in one cell, 31 day columns, weekday codes, greyed weekends, P/A/L/E dropdowns, absences per day and per-student present / absent / late / excused and rate",
          "Missing Work — five count cards and a 50-row log: student and assignment dropdowns, assigned / due / submitted dates, automatic days late, OVERDUE flag and status",
          "Roster & Seating — 30 student rows (ID, name, period, guardian, contact, notes, seat number) plus a seating chart for seats 1–30 that rearranges itself and flags duplicate seats",
          "Parent Contacts — five count cards and a 50-row log of emails, calls, texts and meetings with follow-up needed, follow-up date and Done?, plus amber/red overdue flags",
          "Instructions — a one-page guide: five-minute set-up, colour legend, what each sheet feeds, the rules built into the formulas and notes on starting a fresh term",
          "Sample data — 30 fictional students (example.com emails, 555-01xx numbers), 12 assignments, 349 scores, 660 attendance marks, 14 missing-work rows and 12 parent-contact rows, clearly labelled"
        ],
        "deliverables": [
          "../products-v2/teacher-gradebook-tracker/teacher-gradebook-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Ten key-number cards, grade distribution A–F, category averages vs targets, assignment table with RETEACH / WATCH / ON TRACK / STRENGTH flags and two charts."
          },
          {
            "name": "Grades",
            "detail": "30 students × 12 assignments: scores, category percentages, weighted term %, letter grade, class average / high / low, editable weights and letter scale."
          },
          {
            "name": "Attendance",
            "detail": "One-month calendar grid with a month cell, 31 days, weekday codes, P/A/L/E dropdowns and per-student and class attendance rates."
          },
          {
            "name": "Missing Work",
            "detail": "50-row log with dropdowns, days late, OVERDUE flag and five status count cards."
          },
          {
            "name": "Roster & Seating",
            "detail": "30 student rows with guardian, contact and seat number, plus a self-arranging seating chart for seats 1–30."
          },
          {
            "name": "Parent Contacts",
            "detail": "50-row log of emails, calls, texts and meetings with follow-up dates, Done? and overdue flags."
          },
          {
            "name": "Instructions",
            "detail": "Five-minute set-up, colour legend, sheet map, formula rules and notes on reusing the workbook for a new class."
          },
          {
            "name": "Sample data",
            "detail": "30 fictional students, 12 assignments (525 points), 349 scores, 660 attendance marks, 14 missing-work and 12 parent-contact rows."
          }
        ],
        "fileSize": "70 KB"
      },
      {
        "slug": "garden-planner-journal",
        "title": "Garden Planner & Planting Journal",
        "subtitle": "A 16-page printable garden planner and journal — garden overview, a 12 × 8 layout grid, a blank 12-month planting calendar for seven crop groups, and logs for seeds, sowing, watering, pests, harvests, preserving, seasonal tasks, budget, seed saving and next season.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 16 pages, US Letter (8.5 × 11 in)",
        "bytes": 154183,
        "cover": "covers/garden-planner-journal.svg",
        "coverAlt": "Garden Planner & Planting Journal cover — printable PDF, 16 pages, $7",
        "accent": "#3f6b3a",
        "accentSoft": "#e2efe0",
        "facts": [
          "16 pages",
          "US Letter",
          "12-month planting calendar",
          "12 × 8 layout grid",
          "32 seasonal tasks"
        ],
        "description": [
          "The Garden Planner & Planting Journal is a 16-page printable pack for planning a growing season and keeping a useful record of what actually happened in the garden. It opens with the big picture — your space, beds, sun, water and frost dates — then gives each part of the season its own page: seeds, sowing, watering, pests and weather, harvests, preserving, seasonal jobs, spending, seed saving, a season review and next season’s plan.",
          "The planting calendar is a blank 12-month grid for seven common crop groups — salad leaves, radish and beets, carrots, peas and beans, tomatoes, peppers and chillies and herbs — each with sowing, transplanting and harvesting rows to shade for your own climate and frost dates. A 12 × 8 layout grid sketches beds, paths, pots and doors, and the reusable log pages cover a 16-row seed inventory, a 15-row sowing log, a weekly watering tracker, a pest and weather log, a 16-row harvest log, a preserving log, 32 seasonal tasks, a budget and receipts log, a seed-saving log and a wish list. One deep green accent with Georgia headings on warm off-white pages; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Home gardeners, allotment and community gardeners, and anyone growing in raised beds or containers who wants a calm paper record instead of scattered notes and seed packets — first-season growers who want a clear structure to follow, and experienced gardeners who like to compare varieties, timing and harvests from one year to the next. The planting calendar is blank and anchored to your own frost dates, so the journal is not tied to a particular country, hardiness zone or growing region.",
        "includes": [
          "16 pages covering the full growing season, from first plan to final notes",
          "Blank 12-month planting calendar for seven crop groups, built around your own frost dates",
          "12 × 8 layout grid for sketching beds, paths, pots and doors, with a key and sun, shade and water notes",
          "16-row seed inventory, 15-row sowing log, 12-row weekly watering tracker and pest, disease and weather log",
          "16-row harvest log, 14-row preserving and storage log, 14-row budget and receipts log, seed-saving log and wish list",
          "32 seasonal tasks across spring, summer, autumn and winter cards, plus a season review and next-season rotation plan",
          "Reusable log pages — print extra copies of any sheet whenever you need more rows"
        ],
        "deliverables": [
          "../products-v2/garden-planner-journal/garden-planner-journal.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step getting-started guide, a “fill these in first” checklist, four short notes on using the journal and the full contents."
          },
          {
            "name": "Garden overview & layout grid",
            "detail": "Hardiness zone or climate, average last and first frost dates, seven bed and zone lines, season goals and a before-you-plant checklist, plus a 12 × 8 grid for sketching beds, paths, pots and doors with a key."
          },
          {
            "name": "Planting calendar",
            "detail": "A blank 12-month grid for seven crop groups (salad leaves, radish & beets, carrots, peas & beans, tomatoes, peppers & chillies, herbs) with sowing, transplanting and harvesting rows."
          },
          {
            "name": "Seed & plant inventory",
            "detail": "A 16-row table for variety, type, source, year, sow-by date, quantity, germination and notes, with seed storage reminders."
          },
          {
            "name": "Sowing & transplant log",
            "detail": "A 15-row log for date, variety, bed, rows or pots, germination date and percentage, moved-out date and notes."
          },
          {
            "name": "Watering & feeding tracker",
            "detail": "A 12-row weekly log with day cells, feed and notes columns, a six-code watering key and next-week prompts."
          },
          {
            "name": "Pest, disease & weather log",
            "detail": "A 12-row log for date, crop or plant, problem or weather, signs seen, action taken and follow-up, with watch-for notes and a weather-events section."
          },
          {
            "name": "Harvest & preserving logs",
            "detail": "A 16-row harvest table with a season tally, and a 14-row preserving and storage log with a method key and storage reminders."
          },
          {
            "name": "Seasonal tasks, budget & seed saving",
            "detail": "32 seasonal jobs across four cards plus four of your own, a 14-row spending and receipts log with a budget check, and a nine-row seed-saving log with a ten-row wish list."
          },
          {
            "name": "Season review & next-season plan",
            "detail": "What worked, what to change, top three lessons, a four-bed rotation plan, top five crops for next season, a seed-order reminder and dates to remember."
          }
        ],
        "fileSize": "151 KB"
      },
      {
        "slug": "caregiver-medical-binder",
        "title": "Caregiver Medical Binder & Medication Log",
        "subtitle": "An 18-page printable caregiver binder — care recipient profile, emergency contacts, care team, insurance and pharmacy, reusable medication lists, a 31-day medication administration log, appointments, visit notes, vitals, daily care, home safety, supplies, tests and a documents index.",
        "price": 8,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 18 pages, US Letter (8.5 × 11 in)",
        "bytes": 186204,
        "cover": "covers/caregiver-medical-binder.svg",
        "coverAlt": "Caregiver Medical Binder & Medication Log cover — printable PDF, 18 pages, $8",
        "accent": "#7a3e5d",
        "accentSoft": "#f4e2ec",
        "facts": [
          "18 pages",
          "US Letter",
          "2 medication list sheets",
          "31-day medication log",
          "No sensitive fields"
        ],
        "description": [
          "The Caregiver Medical Binder & Medication Log is an 18-page printable binder for the practical side of caring. It keeps the details a doctor, pharmacist, hospital or relief carer may ask for in one calm, portable place, together with the daily notes that make handovers easier at home, at a visit or at short notice. Nothing is typed into a database: you print the pages you need and fill them in by hand, or annotate them on a tablet.",
          "Start with the care recipient profile, emergency contacts, doctors and care team, and insurance and pharmacy pages. The medication section has two identical 14-row medication list sheets and a reusable 31-day administration grid for up to four medicines, one month per copy. Around them sit a 14-row appointment planner, doctor visit notes with six question lines, a 16-row vitals and symptom log and a reusable 13-row daily care log — plus a 26-check home safety checklist, an 11-row equipment log, a 12-row tests tracker, a 12-row index of important documents and a respite and notes page. Privacy is built in by omission: there are deliberately no fields for passwords, PINs, Social Security numbers or full card numbers. One plum accent with Georgia headings on warm off-white pages; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Family carers, partners, adult children, friends and neighbours supporting someone at home, and anyone helping to coordinate medicines, appointments and daily care. It can also be used by a private care team as a shared handover record, provided personal details are shared only with people who need to know. It is a record-keeping aid, not a medical or legal document, and is designed to sit alongside — not replace — official records, pharmacy labels and professional advice.",
        "includes": [
          "18 pages covering care details, medicines, visits, daily records, safety, supplies and support",
          "Two reusable 14-row medication list sheets and a reusable 31-day administration log for up to four medicines",
          "14-row appointment planner, doctor visit notes with question lines, 16-row vitals log and reusable 13-row daily care log",
          "Home safety checklist (26 checks), 11-row equipment log, 10-item supplies checklist, 12-row tests tracker and 12-row documents index",
          "Respite, support and notes page, plus a how-to-use guide and privacy notes",
          "Deliberately no fields for passwords, PINs, SSNs or full card numbers — and reusable pages can be printed again whenever needed"
        ],
        "deliverables": [
          "../products-v2/caregiver-medical-binder/caregiver-medical-binder.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step getting-started guide, a “fill these in first” checklist, notes on making it portable, record versus advice and privacy, and the full contents."
          },
          {
            "name": "Care recipient profile",
            "detail": "About card, communication and comfort card, diagnoses and allergies (five lines each) and care preferences."
          },
          {
            "name": "Emergency contacts, care team & insurance",
            "detail": "12-row emergency contact table with a “who to call first” card, 14-row care team table, insurance and pharmacy details and a five-question “what to ask when you call” checklist."
          },
          {
            "name": "Medication list (2 sheets)",
            "detail": "Two identical reusable 14-row tables: medicine and strength, dose, reason, times to take, prescriber, start, stop, notes and special instructions."
          },
          {
            "name": "Medication administration log",
            "detail": "A reusable 31-day grid for up to four medicines — one month per copy — to mark doses given and note anything missed, refused or vomited."
          },
          {
            "name": "Appointments & doctor visit notes",
            "detail": "A 14-row appointment planner with before- and after-visit checklists, and visit notes with six numbered question lines, symptom lines and follow-up fields."
          },
          {
            "name": "Vitals & daily care logs",
            "detail": "A 16-row vitals and symptom table (blood pressure, pulse, temperature, oxygen, weight) and a reusable 13-row daily care log for meals, fluids, mood, sleep, mobility and personal care."
          },
          {
            "name": "Home safety & equipment",
            "detail": "A 26-check home safety checklist across four cards, an 11-row equipment log and a 10-item supplies checklist with par-level lines."
          },
          {
            "name": "Tests & important documents index",
            "detail": "A 12-row tests, procedures and results tracker and a 12-row index of important documents — where the original is kept and who holds a copy."
          },
          {
            "name": "Respite, support & notes",
            "detail": "Respite and support services, community and transport, support organisations, notes and ideas, and a note for the carer."
          }
        ],
        "fileSize": "182 KB"
      },
      {
        "slug": "home-renovation-planner",
        "title": "Home Renovation & DIY Project Planner",
        "subtitle": "A 16-page printable renovation planner and project binder — project overview, budget and quote comparison, 12-week timeline, materials list, room measurement grid, paint log, permits, site log, change orders, receipts, punch list and aftercare.",
        "price": 8,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 16 pages, US Letter (8.5 × 11 in)",
        "bytes": 191430,
        "cover": "covers/home-renovation-planner.svg",
        "coverAlt": "Home Renovation & DIY Project Planner cover — printable PDF, 16 pages, $8",
        "accent": "#b4562f",
        "accentSoft": "#fbe7dc",
        "facts": [
          "16 pages",
          "US Letter",
          "3 quotes compared",
          "12-week timeline",
          "30-snag punch list"
        ],
        "description": [
          "A renovation rarely goes over budget in one big leap. It drifts there through a dozen small decisions: a swap here, a “while you are at it” there, a quote that quietly left out the skip. The Home Renovation & DIY Project Planner is a 16-page printable binder that keeps the whole job on paper — what you are trying to achieve, what it should cost, who is doing which part, and what was agreed along the way.",
          "Start with the project overview, put three contractor or trade quotes side by side across 13 points — including licence, insurance and references — and set 12 phases on a 12-week timeline. Then run the job from one place: budget against estimated, quoted and actual costs; a 16-row materials list; a 22 × 26 room measurement grid; paint, finishes and fixture logs; permits and inspections; a daily site log; a change-order log; receipts and warranties. Finish with the room-by-room punch list (30 snag entries), aftercare and seasonal checks, and a lessons-learned page. One warm terracotta accent with dark serif headings on a soft cream background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Anyone planning a renovation, remodel or sizeable DIY project in a house, flat or rental: first-time renovators who want to keep a builder accountable, experienced DIYers running several trades, landlords and home flippers keeping a job on budget, and couples or housemates who want the decisions written down in one place. It also suits a smaller job — a kitchen refresh, a bathroom or a single room — because the pages are blank and you fill in only what applies.",
        "includes": [
          "Project overview with six room lines, five goals, must-haves vs nice-to-haves, constraints and eight start-up checks",
          "Budget & cost tracker: a 12-category table (estimated, quoted, actual, difference, paid to date), contingency buffer and six-row payments log",
          "Contractor & trade quotes comparison: three quotes across 13 points, an eight-point pre-signing checklist and four questions to ask every trade",
          "12-week timeline with 12 phases, a milestone table with target and actual dates, and dependencies to watch",
          "16-row materials and shopping list with ordered / received ticks, a 22 × 26 room measurement grid, an 11-row paint log and a permits and inspections log",
          "Daily site log, change-order log, 14-row receipts and warranty log, a room-by-room punch list and aftercare and seasonal checks",
          "Notes and lessons learned page — and a planner that works for a full renovation or a single-room DIY project"
        ],
        "deliverables": [
          "../products-v2/home-renovation-planner/home-renovation-planner.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Three-step guide, a “fill these in first” checklist, three short notes on how to run the pack and the full contents."
          },
          {
            "name": "Project overview",
            "detail": "Project name, property and target dates, six room or area lines, five goals, must-haves vs nice-to-haves, constraints and eight checks to make before you start."
          },
          {
            "name": "Budget & cost tracker",
            "detail": "Total budget, contingency, a 12-category table (estimated, quoted, actual, difference, paid to date), a contingency buffer and a six-row payments log."
          },
          {
            "name": "Contractor & trade quotes",
            "detail": "Three quotes side by side across 13 points, an eight-point checklist before you sign, four questions to ask every trade and a decision line."
          },
          {
            "name": "Timeline & milestone planner",
            "detail": "12 phases across 12 week columns, a milestone table with target date, actual date, owner and done tick, and dependencies to watch."
          },
          {
            "name": "Materials & room measurement",
            "detail": "A 16-row materials and shopping list with ordered / received ticks, and a 22 × 26 graph-paper sketch grid with a key, fixed features to mark and a four-row measurements table."
          },
          {
            "name": "Paint, fixtures & permits",
            "detail": "An 11-row paint, stain and wallpaper log, a seven-row fixture log and a permits, inspections and paperwork log with eight named rows plus two blank ones."
          },
          {
            "name": "Daily site log & change orders",
            "detail": "Seven daily rows (work done, issues or delays, decisions, photos taken), an end-of-day check, and ten numbered change-order rows with cost impact and approval."
          },
          {
            "name": "Receipts, punch list & aftercare",
            "detail": "A 14-row receipts and warranty log, six room cards with 30 snag entries, and first-month, seasonal and maintenance checks."
          },
          {
            "name": "Notes & lessons learned",
            "detail": "What you would do differently, what was worth every penny and what was not, suppliers and trades to use again, and advice for your future self."
          }
        ],
        "fileSize": "187 KB"
      },
      {
        "slug": "reading-journal-book-tracker",
        "title": "Reading Journal & Book Tracker",
        "subtitle": "A 14-page printable reading journal and book tracker — reading goals, a 17-row books read log, currently reading and to-be-read list, reusable review pages, quotes keeper, series and author tracker, genre BINGO, library loans, recommendations, book club notes and next reads.",
        "price": 5,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF — 14 pages, US Letter (8.5 × 11 in)",
        "bytes": 182000,
        "cover": "covers/reading-journal-book-tracker.svg",
        "coverAlt": "Reading Journal & Book Tracker cover — printable PDF, 14 pages, $5",
        "accent": "#1f6a73",
        "accentSoft": "#dff1f2",
        "facts": [
          "14 pages",
          "US Letter",
          "2 reusable review pages",
          "25-square genre BINGO",
          "17-row books log"
        ],
        "description": [
          "Most of what you read slips away within a month. The Reading Journal & Book Tracker is a 14-page printable journal for keeping the parts you want to stay: what you read, what you thought of it, the lines worth remembering, and the titles you keep meaning to pick up next. It is calm, undated and quick to fill in — a title, a rating and one sentence is a complete entry — so the journal takes a minute after you close a book, not an evening at a desk.",
          "Start with a reading goal and a twelve-month year at a glance, log every finished book on the 17-row books read log, keep cards for the three books you are reading now and a to-be-read list beside it, then reach for a review page whenever a book deserves a proper write-up. Pages 06 and 07 are the same reusable review layout, made to be printed again for every book you want to remember. A quotes keeper, series and author tracker and a 25-square genre BINGO card follow — then library loans, who recommended what, a book club page and a final shortlist with reading resolutions. One deep teal accent with dark serif headings on a soft pale aqua background; print at 100% (“actual size”) on US Letter."
        ],
        "bestFor": "Anyone who reads for pleasure and wants a record of it: keen readers who finish dozens of books a year and lose track of what they thought of each one, readers who want to remember the lines that stayed with them, people working through a long series or an author’s backlist, book club members, library borrowers with several loans on the go, and anyone setting a reading goal for the first time.",
        "includes": [
          "14 pages: reading goals and year at a glance, a 17-row books read log, currently reading cards and a 12-row to-be-read list",
          "Two reusable book review pages (pages 06 and 07) — about the book, what you loved and didn’t, favourite quotes and who you’d recommend it to",
          "Quotes and passages keeper with six cards per page, a series and author tracker and a 25-square genre BINGO card",
          "Library and borrow tracker with due dates and renewals, and a recommend, lend and borrow list",
          "Book club notes page and a notes and next reads page with reading resolutions",
          "Undated pages that work for any year — print the review, quotes and book club pages again as often as you need"
        ],
        "deliverables": [
          "../products-v2/reading-journal-book-tracker/reading-journal-book-tracker.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover & how to use",
            "detail": "Title, three-line introduction, a five-step reading thread (read, log, review, rate, share), and a how-to-use page with a “fill these in first” checklist and the full contents."
          },
          {
            "name": "Reading goals & year at a glance",
            "detail": "Year, books and pages to read, minutes a day, a “my reading goal” card, five reading challenge lines and a 12-month table with favourite book and notes."
          },
          {
            "name": "Books read log",
            "detail": "17 numbered rows for title, author, genre, format, started, finished, pages and rating, with a “reading in numbers” summary strip."
          },
          {
            "name": "Currently reading & to-be-read",
            "detail": "Three current read cards with ten-segment progress bars and a 12-row TBR list with genre or mood, why you want to read it and where from."
          },
          {
            "name": "Book review (×2 reusable pages)",
            "detail": "Pages 06 and 07 are the same layout: book card, five-dot rating, spoiler-free summary, what you loved and didn’t, three quote lines with page numbers and who to recommend it to."
          },
          {
            "name": "Quotes & passages keeper",
            "detail": "Six quote cards per page (book and author, four writing lines, page number, why you kept it)."
          },
          {
            "name": "Series & author tracker",
            "detail": "A seven-row series table, a six-row authors-to-explore table and cards for series to start and authors who were not for you."
          },
          {
            "name": "Genre reading challenge",
            "detail": "A 25-square BINGO grid of genres and prompts with tick boxes, how-to-play notes and lines for books to fill the squares."
          },
          {
            "name": "Library, lend & borrow",
            "detail": "An 11-row library loan table with due dates and renewals, holds lines, and lists of recommendations given, books lent out and books borrowed."
          },
          {
            "name": "Book club, notes & next reads",
            "detail": "Group details, a book-club pick card with questions and takeaways, a five-line next-reads shortlist and reading resolutions."
          }
        ],
        "fileSize": "178 KB"
      },
      {
        "slug": "everything-bundle",
        "title": "Everything Bundle",
        "subtitle": "All seven Solo Desk Kit products — every tracker, vault, planner and icon pack — for $29.",
        "price": 29,
        "compareAt": 68,
        "category": "bundle",
        "isBundle": true,
        "badge": "Best value",
        "format": "Bundle",
        "formatLong": "All 7 files: 3 Excel workbooks, 2 printable PDFs, 2 ZIP archives",
        "bytes": 543380,
        "cover": "covers/everything-bundle.svg",
        "coverAlt": "Everything Bundle cover — all 7 products for $29",
        "accent": "#92400e",
        "accentSoft": "#fbefd5",
        "facts": [
          "7 products",
          "Save $39 (57%)",
          "7 files",
          "One-time payment"
        ],
        "description": [
          "The whole Solo Desk Kit in one purchase: three Excel trackers (freelance income and tax, home inventory and warranties, client projects and invoices), the Obsidian Life OS vault, both 8-page printable planner packs and the 60-icon Minimal UI set.",
          "Bought separately, the seven products cost $68. The bundle is $29, so you save $39 (57%). Every file is the same one sold in the individual listings: .xlsx workbooks, print-ready US Letter PDFs, a plugin-free Obsidian vault and plain SVG icons."
        ],
        "bestFor": "Solo operators, freelancers and anyone setting up their own desk who wants the whole toolset in one purchase instead of seven.",
        "includes": [
          "Freelance Income & Tax Tracker — Excel workbook ($12 value)",
          "Home Inventory & Warranty Tracker — Excel workbook ($9 value)",
          "Client Project & Invoice Tracker — Excel workbook ($9 value)",
          "Obsidian Life OS Vault — 32-note vault, no plugins ($15 value)",
          "Travel Planner Printable Pack — 8-page PDF ($7 value)",
          "Budget & Debt Payoff Planner — 8-page PDF ($7 value)",
          "Minimal UI Icon Pack — 60 SVG icons ($9 value)"
        ],
        "deliverables": [
          "../catalog/freelance-income-tax-tracker.xlsx",
          "../catalog/home-inventory-tracker.xlsx",
          "../catalog/client-project-tracker.xlsx",
          "../catalog/obsidian-life-os.zip",
          "../catalog/travel-planner-pack.pdf",
          "../catalog/budget-debt-payoff-pack.pdf",
          "../catalog/minimal-ui-icons.zip"
        ],
        "includesSlugs": [
          "freelance-income-tax-tracker",
          "home-inventory-tracker",
          "client-project-tracker",
          "obsidian-life-os",
          "travel-planner-pack",
          "budget-debt-payoff-pack",
          "minimal-ui-icons"
        ],
        "contentsLabel": null,
        "contents": [],
        "fileSize": "531 KB"
      },
      {
        "slug": "writer-studio-vault",
        "title": "Writer Studio Vault",
        "subtitle": "A plugin-free Obsidian workspace for planning, drafting and revising a novel — 49 notes, 10 templates.",
        "price": 12,
        "category": "obsidian",
        "format": "Obsidian vault",
        "formatLong": "Obsidian vault (.zip) — 49 Markdown notes, 10 templates",
        "bytes": 118039,
        "cover": "covers/writer-studio-vault.svg",
        "coverAlt": "Writer Studio Vault cover — Obsidian vault, $12",
        "accent": "#0f4c5c",
        "accentSoft": "#dbeef2",
        "facts": [
          "49 notes",
          "10 templates",
          "519 wikilinks resolve",
          "No community plugins"
        ],
        "description": [
          "A novel is too many moving parts for one folder of loose notes: premise, cast, world rules, scene order, continuity, revision passes and query letters. Writer Studio Vault gives each part a clear home in plain Markdown and links them together, so you can move from a scene card to its chapter, from the chapter to the characters in it, and from a rejection to the next submission.",
          "It runs on stock Obsidian only — no community plugins, no Dataview, no queries to maintain. The vault arrives with a fully linked speculative-fantasy sample project, The Salt Cartographer, so every system is shown working: act and chapter notes, three written characters, worldbuilding, scene cards, a continuity log, beta feedback, query drafts and a synopsis. All 519 wikilinks were checked and resolve."
        ],
        "bestFor": "Novelists and fiction writers who outline, draft and revise long-form stories in Obsidian and want a workspace that works in a fresh install with zero plugins.",
        "includes": [
          "49 Markdown notes in 10 organised folders: Start Here, Ideas & Inbox, Manuscript, Characters, Worldbuilding, Plot, Editing, Publishing, Templates and Daily",
          "10 fill-in templates: Act, Chapter, Character Sheet, Scene Card, Location, Faction, Rules System, Timeline Entry, Idea Capture and Daily Note",
          "A Manuscript Board in plain Markdown — each act and active chapter's status, word count, target and next action in one table",
          "Plot tools: story-structure beats, scene cards, a subplot tracker and character arcs",
          "Editing and publishing kit: revision checklist, continuity log, beta reader feedback tracker, query letter tracker, submissions log, blurb drafts and synopsis",
          "A fully linked fictional sample project, The Salt Cartographer, woven through the vault",
          "Plain UTF-8 Markdown that works on desktop and mobile with no third-party account"
        ],
        "deliverables": [
          "../products-v2/writer-studio-vault/writer-studio-vault.zip"
        ],
        "contentsLabel": "Inside the vault",
        "contents": [
          {
            "name": "00 Start Here",
            "detail": "A 5-minute setup, a map of the vault and how the sample project is organised."
          },
          {
            "name": "01 Ideas & Inbox",
            "detail": "A capture point for premises, images and snippets before they have a home."
          },
          {
            "name": "02 Manuscript",
            "detail": "Act and chapter notes, example chapters and the Manuscript Board."
          },
          {
            "name": "03 Characters",
            "detail": "Character sheets plus three fully written fictional characters."
          },
          {
            "name": "04 Worldbuilding",
            "detail": "Locations, the rules system, factions and a timeline."
          },
          {
            "name": "05 Plot",
            "detail": "Premise, story-structure beats, scene cards and the subplot tracker."
          },
          {
            "name": "06 Editing",
            "detail": "Revision checklist, continuity log and beta reader feedback tracker."
          },
          {
            "name": "07 Publishing",
            "detail": "Query letter tracker, submissions log, blurb drafts and a synopsis."
          },
          {
            "name": "08 Templates",
            "detail": "The ten fill-in templates: Act, Chapter, Character Sheet, Scene Card, Location, Faction, Rules System, Timeline Entry, Idea Capture and Daily Note."
          },
          {
            "name": "09 Daily",
            "detail": "Daily note template and example writing-session logs."
          }
        ],
        "fileSize": "115 KB"
      },
      {
        "slug": "student-life-os-vault",
        "title": "Student Life OS Vault",
        "subtitle": "A plugin-free Obsidian vault for running a semester — courses, assignments, exams, lecture notes, habits and reviews.",
        "price": 12,
        "category": "obsidian",
        "format": "Obsidian vault",
        "formatLong": "Obsidian vault (.zip) — 43 Markdown notes, 10 templates",
        "bytes": 105562,
        "cover": "covers/student-life-os-vault.svg",
        "coverAlt": "Student Life OS Vault cover — Obsidian vault, $12",
        "accent": "#065f46",
        "accentSoft": "#d9f5e8",
        "facts": [
          "43 notes",
          "10 templates",
          "614 wikilinks resolve",
          "No community plugins"
        ],
        "description": [
          "Student Life OS Vault is a complete semester operating system made of plain Markdown notes — built-in callouts, ordinary tables, task lists and wikilinks that work in a fresh Obsidian install. No Dataview queries to debug, no community plugins to maintain, and nothing that breaks the week before midterms.",
          "The vault arrives fully populated with a coherent fictional Fall 2026 term so you can see how every piece connects, then rename the term and swap in your own courses. An assignment board, exam calendar, grade tracker that explains weighted marks, Cornell lecture notes, a weekly and monthly review rhythm, and habits tied to semester goals are all laid out and linked. All 614 wikilinks were checked and resolve."
        ],
        "bestFor": "Students who want one calm place for courses, deadlines, exams and notes in Obsidian — without plugins, subscriptions or a dashboard to maintain.",
        "includes": [
          "43 Markdown notes in 10 organised folders: Start Here, Inbox, Courses, Assignments, Exams, Lecture Notes, Goals & Habits, Reviews, Resources and Templates",
          "10 fill-in templates: Course, Assignment, Exam Prep, Cornell Lecture Notes, Goal Plan, Habit Tracker, Weekly Review, Monthly Review, Resource Note and Daily Note",
          "A filled Semester Dashboard with the week's deadlines, course status, priorities and quick links to every hub",
          "Three complete fictional courses (PSY 101, MATH 151, CS 110) with assessment weights, key dates and weekly plans",
          "An Assignment Board in plain Markdown, a grade tracker with weighted maths explained, and an exam calendar",
          "Weekly Friday reviews and a month-end review that turn scattered notes into next week's top three priorities",
          "Plain UTF-8 Markdown that works on desktop and mobile with no third-party account"
        ],
        "deliverables": [
          "../products-v2/student-life-os-vault/student-life-os-vault.zip"
        ],
        "contentsLabel": "Inside the vault",
        "contents": [
          {
            "name": "00 Start Here",
            "detail": "A 5-minute setup, a map of the vault and a walkthrough of a Week 6 snapshot."
          },
          {
            "name": "01 Inbox",
            "detail": "A capture point for notes and tasks that do not have a home yet."
          },
          {
            "name": "02 Courses",
            "detail": "Course template and three worked fictional courses: PSY 101, MATH 151 and CS 110."
          },
          {
            "name": "03 Assignments",
            "detail": "Assignment Board, assignment template and four worked assignment notes."
          },
          {
            "name": "04 Exams",
            "detail": "Exam prep template, study session log and prep notes for the sample term."
          },
          {
            "name": "05 Lecture Notes",
            "detail": "Cornell lecture notes template plus worked samples."
          },
          {
            "name": "06 Goals & Habits",
            "detail": "Goal plan template, habit tracker template and sample semester goals and habits."
          },
          {
            "name": "07 Reviews",
            "detail": "Weekly and monthly review templates with worked examples."
          },
          {
            "name": "08 Resources",
            "detail": "Resource note template and a sample resource library."
          },
          {
            "name": "09 Templates",
            "detail": "The daily note template to round out the ten fill-in templates."
          }
        ],
        "fileSize": "103 KB"
      },
      {
        "slug": "wedding-budget-tracker",
        "title": "Wedding Budget & Vendor Tracker",
        "subtitle": "Budget, vendors, payments, guests and gifts in one formula-driven Excel workbook with a dashboard that updates itself.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 67216,
        "cover": "covers/wedding-budget-tracker.svg",
        "coverAlt": "Wedding Budget & Vendor Tracker cover — Excel workbook, $12",
        "accent": "#8c3b58",
        "accentSoft": "#f7e3e8",
        "facts": [
          "8 sheets",
          "1,249 live formulas",
          "100 payment rows",
          "Auto over-budget flags"
        ],
        "description": [
          "Most wedding spreadsheets are a budget table with a guest list bolted on. This one works like a small system: you log each payment once on the Payment Schedule, and the Budget totals, vendor balances, upcoming-payments list and Dashboard all follow from it.",
          "It arrives with a complete fictional sample wedding so you can see every flag, card and chart working before you replace anything with your own plans: 16 budget categories with estimated versus actual, vendor quotes and balances, a 100-row payment schedule with days-until counts, a 100-row guest list linked to gifts, and a thank-you tracker. Recalculated in Excel with zero error cells."
        ],
        "bestFor": "Couples (or planners) who want one calm Excel workbook for the whole wedding budget, vendor payments and guest list — without a subscription app.",
        "includes": [
          "Dashboard with budget, spent/committed, remaining and % paid cards, the next six unpaid instalments, an over-budget count and a planned-versus-actual chart",
          "Budget sheet with 16 editable categories: estimated, actual/committed, paid to date, remaining, still to pay, % used and a status flag",
          "Vendors sheet: 30 rows with contact, quote, deposit paid, balance, next due date and booking status",
          "Payment Schedule: 100 rows where balance, days until and status calculate automatically, with vendors pulled from your Vendors list",
          "Guest List: 100 rows with RSVP, meal, table, +1 and invitation-sent dropdowns, plus an automatic gift-received flag",
          "Gifts: 100 rows with value, received date, automatic follow-up date and thank-you status",
          "Hidden Lists sheet driving every dropdown, an Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../products-v2/wedding-budget-tracker/wedding-budget-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Budget, spent/committed, remaining and % paid; still to pay, due in the next 60 days, over-budget categories and guests confirmed; the next six unpaid instalments; a category table and a planned-versus-actual chart."
          },
          {
            "name": "Budget",
            "detail": "16 editable categories with Estimated Budget, Actual/Committed, Paid to Date, Remaining, Still to Pay, % Used, a Status flag and Notes, plus a TOTAL row and over-budget count."
          },
          {
            "name": "Vendors",
            "detail": "30 formatted rows: vendor, category dropdown, contact, quote, deposit/paid to date, balance, next due date, booking status and notes."
          },
          {
            "name": "Payment Schedule",
            "detail": "100 formatted rows: due date, vendor and category dropdowns, amount due, amount paid, and automatic balance, days until and status."
          },
          {
            "name": "Guest List",
            "detail": "100 formatted rows: guest, party, RSVP, meal, table, +1 and invitation-sent dropdowns, with an automatic gift-received flag."
          },
          {
            "name": "Gifts",
            "detail": "100 formatted rows: from, relationship, gift, value, received date, thank-you status and date sent, with an automatic follow-up date."
          },
          {
            "name": "Instructions",
            "detail": "A five-step getting-started guide, a sheet-by-sheet map and the calculation logic behind each sheet."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns: 16 categories, vendor statuses, RSVP options, meal choices, tables and Yes/No."
          }
        ],
        "fileSize": "66 KB"
      },
      {
        "slug": "etsy-seller-finance-tracker",
        "title": "Etsy Seller Finance & Order Tracker",
        "subtitle": "Log each Etsy order once and see real revenue, estimated fees, shipping, materials, net profit and margin — plus a fee and pricing calculator.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 66871,
        "cover": "covers/etsy-seller-finance-tracker.svg",
        "coverAlt": "Etsy Seller Finance & Order Tracker cover — Excel workbook, $12",
        "accent": "#c2410c",
        "accentSoft": "#fde8d7",
        "facts": [
          "8 sheets",
          "1,048 live formulas",
          "Fee & pricing calculator",
          "Monthly profit chart"
        ],
        "description": [
          "Your Etsy shop stats show sales. This workbook shows what you keep. It is built for small handmade, vintage and digital shops that want real profit per order and per product without paying for another monthly app.",
          "Enter each order once — item, quantity, gross sales, shipping collected, shipping cost and materials cost — and the workbook calculates the four fee lines, total fees, net profit and margin, then rolls everything up into a monthly dashboard, a product margin table and a quarterly tax set-aside. A separate Fee & Pricing Calculator tests any sale price. Fee, mileage and set-aside rates are editable estimates you should confirm against current Etsy and tax rates. Recalculated in Excel with zero error cells."
        ],
        "bestFor": "Etsy shop owners and handmade sellers who want to know their true profit per order and per product, and what to set aside for taxes.",
        "includes": [
          "Dashboard with revenue, Etsy fees, net profit and margin cards, five insight lines, a 12-month table and a monthly column chart",
          "Orders sheet with 100 rows: fee lines, total Etsy fees, net profit and margin calculate automatically as you type",
          "Fee & Pricing Calculator: a single-sale profit tester, five editable fee assumptions and a five-price ladder",
          "Expenses sheet with 30 operating-expense rows and a 30-row mileage log",
          "Tax Set-aside sheet with quarterly orders, revenue, fees, order costs, operating expenses, mileage, estimated pre-tax profit and set-aside",
          "Products sheet: 20 rows with gross margin, estimated Etsy fees and net profit per unit",
          "Hidden Lists sheet driving the dropdowns, an Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../products-v2/etsy-seller-finance-tracker/etsy-seller-finance-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Reporting-year input, revenue/fees/net profit/margin cards, five insight lines, a 12-month table and a monthly column chart."
          },
          {
            "name": "Orders",
            "detail": "100 formatted rows: sale date, item, quantity, gross sales, shipping collected and cost, materials cost, offsite-ad flag and status — with four fee lines, total fees, net profit and margin calculated automatically."
          },
          {
            "name": "Fee & Pricing Calculator",
            "detail": "A single-sale profit tester (price, quantity, shipping, materials, offsite ad), five editable fee assumptions and a five-price ladder with break-even price."
          },
          {
            "name": "Expenses",
            "detail": "30 operating-expense rows with category dropdown and payment method, plus a 30-row mileage log with an editable mileage rate."
          },
          {
            "name": "Tax Set-aside",
            "detail": "Quarterly table of orders, revenue, Etsy fees, order costs, operating expenses, mileage deduction, estimated pre-tax profit and set-aside."
          },
          {
            "name": "Products",
            "detail": "20 formatted rows: product, SKU, status, list price, materials cost per unit, gross margin, estimated fees and net profit per unit."
          },
          {
            "name": "Instructions",
            "detail": "A five-step getting-started guide, a sheet-by-sheet map, the fee formulas and scope notes."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns: expense categories, order status, product status, payment methods and Yes/No."
          }
        ],
        "fileSize": "65 KB"
      },
      {
        "slug": "wedding-planner-pack",
        "title": "Wedding Planner Printable Pack",
        "subtitle": "A 10-page US Letter printable planner for the budget, guests, vendors, 12-month checklist, day-of timeline, seating and vows — print and write by hand.",
        "price": 9,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 10 pages, US Letter",
        "bytes": 172170,
        "cover": "covers/wedding-planner-pack.svg",
        "coverAlt": "Wedding Planner Printable Pack cover — printable PDF, 10 pages, $9",
        "accent": "#54705a",
        "accentSoft": "#e3ece4",
        "facts": [
          "10 pages",
          "US Letter",
          "48-task checklist",
          "Print at home"
        ],
        "description": [
          "One tidy printed home for the whole wedding: budget overview, guest list, vendor contacts, a 12-month checklist that works back from your date, a day-of timeline, ceremony order, seating chart, vows and notes, and a honeymoon planner.",
          "Every page is a fill-in form designed to be printed on US Letter paper and written by hand — no app, no login. The 10 pages use a calm sage-and-blush palette with selectable text and embedded fonts so they print the same everywhere. The PDF is not fillable; you print it and write in it."
        ],
        "bestFor": "Couples planning a wedding of any size who prefer pen and paper, or want one printed binder for the budget, guests and decisions.",
        "includes": [
          "Cover page with space for your names and wedding date",
          "Budget overview: summary boxes, 15 category rows and money notes",
          "Guest list: invited / attending / declined / awaiting counters and 20 guest rows with side, RSVP, meal and notes",
          "Vendor contacts: 8 vendor cards with contact details, deposits, due dates and a booked checkbox",
          "12-month checklist: 48 tasks across 12 monthly sections, working back from your date",
          "Day-of timeline: 18 pre-filled moments with time, who and notes columns",
          "Ceremony order, seating chart (head table, Tables 2–6, floor-plan sketch), vows & notes prompts, and a honeymoon planner"
        ],
        "deliverables": [
          "../products-v2/wedding-planner-pack/wedding-planner-pack.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "Title page with space for your names and wedding date."
          },
          {
            "name": "2 · Budget overview",
            "detail": "Summary boxes, 15 category rows and money notes."
          },
          {
            "name": "3 · Guest list",
            "detail": "Invited / attending / declined / awaiting reply counters, plus 20 guest rows with side, RSVP, meal and notes."
          },
          {
            "name": "4 · Vendor contacts",
            "detail": "8 vendor cards with contact details, deposits, due dates and a booked checkbox."
          },
          {
            "name": "5 · 12-month checklist",
            "detail": "48 tasks across 12 monthly sections, working back from your date."
          },
          {
            "name": "6 · Day-of timeline",
            "detail": "18 pre-filled moments with time, who and notes columns."
          },
          {
            "name": "7 · Ceremony order",
            "detail": "Processional order, ceremony elements, words and readings, music cues."
          },
          {
            "name": "8 · Seating chart",
            "detail": "Head table, Tables 2–6, table notes, late changes and a floor-plan sketch."
          },
          {
            "name": "9 · Vows & notes",
            "detail": "Six prompts plus space for notes, readings and toasts."
          },
          {
            "name": "10 · Honeymoon planner",
            "detail": "Trip budget, booking checklist, day-by-day ideas and packing essentials."
          }
        ],
        "fileSize": "168 KB"
      },
      {
        "slug": "student-semester-planner",
        "title": "Student Semester Planner",
        "subtitle": "An 8-page printable term planner — class schedule, assignment tracker, exam planner, weekly study plan and grade tracker — undated, US Letter.",
        "price": 7,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 8 pages, US Letter",
        "bytes": 157237,
        "cover": "covers/student-semester-planner.svg",
        "coverAlt": "Student Semester Planner cover — printable PDF, 8 pages, $7",
        "accent": "#4338ca",
        "accentSoft": "#e3e4fb",
        "facts": [
          "8 pages",
          "US Letter",
          "Undated",
          "18 assignment rows"
        ],
        "description": [
          "A printed place for the whole term: an hour-by-hour class schedule, an assignment tracker, exam prep cards, a weekly study plan, a grade tracker and a notes-and-reading log — instead of five half-used apps.",
          "The 8 pages are undated and designed to be printed on US Letter paper and written in by hand, with selectable text and embedded fonts. Use one copy per term: the assignment tracker holds 18 rows, the grade tracker 16 assessments, the exam planner 4 exam cards and the weekly study plan 7 days × 3 study blocks. The PDF is not fillable."
        ],
        "bestFor": "College and upper-school students who like handwritten planning and want one printed home for classes, deadlines, exams and grades.",
        "includes": [
          "Cover with space for your name, term/year, school and a one-word theme for the term",
          "Semester overview: key-dates table with 10 common milestones, your why and top 3 goals",
          "Class schedule: hourly week grid 8 AM–6 PM Monday–Saturday, a Sunday block and online/lab/office-hours strip",
          "Assignment tracker: 18 rows with due date, weight, status and score",
          "Exam planner: 4 exam cards with topics to review, confidence circles and an exam-day checklist",
          "Weekly study plan: 7 days × 3 study blocks, weekly focus, top 3 priorities and a reflection box",
          "Grade tracker: summary boxes, 16 assessment rows and a quick GPA scale",
          "Notes & reading log: lined notes with cues, a three-line summary and a reading table"
        ],
        "deliverables": [
          "../products-v2/student-semester-planner/student-semester-planner.pdf"
        ],
        "contentsLabel": "The pages",
        "contents": [
          {
            "name": "1 · Cover",
            "detail": "This planner belongs to, term/year, school/program and a one-word theme for the term."
          },
          {
            "name": "2 · Semester overview",
            "detail": "Term facts, a key-dates table with 10 common milestones, my why and top 3 goals."
          },
          {
            "name": "3 · Class schedule",
            "detail": "Hourly week grid 8 AM–6 PM Monday–Saturday, a Sunday block and a strip for online, lab and office hours."
          },
          {
            "name": "4 · Assignment tracker",
            "detail": "18 assignment rows with due date, weight, status and score."
          },
          {
            "name": "5 · Exam planner",
            "detail": "4 exam cards with topics to review, confidence circles and an exam-day checklist."
          },
          {
            "name": "6 · Weekly study plan",
            "detail": "7 days × 3 study blocks, weekly focus, top 3 priorities and weekly reflection."
          },
          {
            "name": "7 · Grade tracker",
            "detail": "Summary boxes, 16 assessment rows and a quick GPA scale."
          },
          {
            "name": "8 · Notes & reading log",
            "detail": "Lined notes with cues, a summary in three lines and a reading table."
          }
        ],
        "fileSize": "154 KB"
      },
      {
        "slug": "sudoku-puzzles-100",
        "title": "100 Sudoku Puzzles",
        "subtitle": "A 53-page printable puzzle book — 30 easy, 40 medium and 30 hard Sudoku, every one checked to have exactly one solution, with full solutions.",
        "price": 5,
        "category": "printables",
        "format": "Printable PDF",
        "formatLong": "Printable PDF (.pdf) — 53 pages, US Letter",
        "bytes": 399313,
        "cover": "covers/sudoku-puzzles-100.svg",
        "coverAlt": "100 Sudoku Puzzles cover — printable PDF, 53 pages, $5",
        "accent": "#115e59",
        "accentSoft": "#dcf3ef",
        "facts": [
          "100 puzzles",
          "53 pages",
          "Every puzzle unique-solution checked",
          "Full solutions"
        ],
        "description": [
          "A screen-free puzzle book you can print and work through: 30 easy puzzles (39 given digits each), 40 medium (31–33 givens) and 30 hard (25–29 givens), with a short how-to-play page and complete answers.",
          "It is checked, not assumed. Each puzzle was built with a uniqueness check during generation, then the printed grids were parsed back out of the PDF, re-solved by an independent solver and confirmed to have exactly one solution that matches the printed answer. All 100 printed solutions were validated too, and no two puzzles or solutions duplicate each other. Answers are grouped four per page, in the same order as the puzzles."
        ],
        "bestFor": "Adults who want a printable puzzle book that starts easy and builds to hard, and teachers, tutors or activity coordinators who need 100 ready-made puzzles with answers.",
        "includes": [
          "Cover page with the puzzle mix at a glance",
          "How to play: four short steps, a worked grid, pencil-mark tips, the difficulty guide and where answers start",
          "Easy puzzles 1–30 on pages 3–10, with 39 given digits each",
          "Medium puzzles 31–70 on pages 11–20, with 31–33 given digits each",
          "Hard puzzles 71–100 on pages 21–28, with 25–29 given digits each",
          "Solutions for puzzles 1–100 on pages 29–53, four per page, grouped in the same order",
          "US Letter format with embedded fonts; printable and not interactive"
        ],
        "deliverables": [
          "../products-v2/sudoku-puzzles-100/sudoku-puzzles-100.pdf"
        ],
        "contentsLabel": "What's inside",
        "contents": [
          {
            "name": "Cover",
            "detail": "Page 1 — title page with the puzzle mix at a glance."
          },
          {
            "name": "How to play",
            "detail": "Page 2 — four steps, a worked grid, pencil-mark tips and the difficulty guide."
          },
          {
            "name": "Easy · 1–30",
            "detail": "Pages 3–10 — 30 puzzles with 39 given digits each."
          },
          {
            "name": "Medium · 31–70",
            "detail": "Pages 11–20 — 40 puzzles with 31–33 given digits each."
          },
          {
            "name": "Hard · 71–100",
            "detail": "Pages 21–28 — 30 puzzles with 25–29 given digits each."
          },
          {
            "name": "Solutions",
            "detail": "Pages 29–53 — answers to all 100 puzzles, four per page, in puzzle order."
          }
        ],
        "fileSize": "390 KB"
      }
    ]
  };
  const FALLBACK_LINKS = {
    "note": "Each product's checkout URL (Stripe-hosted payment link). Checkout is live: after payment Stripe shows the download link and ZIP password on its confirmation page and in the receipt email. Opened over http(s), the site reads this file directly; build-embed.mjs copies it into app.js for file:// use.",
    "links": {
      "freelance-income-tax-tracker": {
        "checkoutUrl": "https://buy.stripe.com/5kQfZi73j4R7eRSgMw3ZK02"
      },
      "home-inventory-tracker": {
        "checkoutUrl": "https://buy.stripe.com/7sYaEY3R74R739absc3ZK03"
      },
      "client-project-tracker": {
        "checkoutUrl": "https://buy.stripe.com/fZu14o9brbfvcJKao83ZK04"
      },
      "obsidian-life-os": {
        "checkoutUrl": "https://buy.stripe.com/eVqfZibjzfvL4de0Ny3ZK05"
      },
      "travel-planner-pack": {
        "checkoutUrl": "https://buy.stripe.com/6oU00k2N3bfv39a1RC3ZK06"
      },
      "budget-debt-payoff-pack": {
        "checkoutUrl": "https://buy.stripe.com/3cI28sgDT1EV9xyeEo3ZK07"
      },
      "minimal-ui-icons": {
        "checkoutUrl": "https://buy.stripe.com/9B6bJ29br0AR4degMw3ZK08"
      },
      "adhd-home-cleaning-pack": {
        "checkoutUrl": "https://buy.stripe.com/7sY00kcnDabr4decwg3ZK0a"
      },
      "moving-planner-workbook": {
        "checkoutUrl": "https://buy.stripe.com/4gMbJ2cnDerH4de53O3ZK0b"
      },
      "baby-first-year-tracker": {
        "checkoutUrl": "https://buy.stripe.com/6oU7sMevL4R7cJKgMw3ZK0c"
      },
      "hyperlinked-tablet-planner": {
        "checkoutUrl": "https://buy.stripe.com/fZu5kEgDT5Vb6lmgMw3ZK0d"
      },
      "paycheck-budget-tracker": {
        "checkoutUrl": "https://buy.stripe.com/bJecN64VberH4debsc3ZK0e"
      },
      "job-application-tracker": {
        "checkoutUrl": "https://buy.stripe.com/aFa8wQdrH5Vb4de8g03ZK0f"
      },
      "maze-puzzles-100": {
        "checkoutUrl": "https://buy.stripe.com/3cI28s3R783j4deao83ZK0g"
      },
      "word-search-puzzles-100": {
        "checkoutUrl": "https://buy.stripe.com/eVqaEY0EVgzP256dAk3ZK0h"
      },
      "teacher-classroom-pack": {
        "checkoutUrl": "https://buy.stripe.com/fZucN687ncjzbFG0Ny3ZK0i"
      },
      "botanical-coloring-book": {
        "checkoutUrl": "https://buy.stripe.com/8x2dRa1IZbfv9xy8g03ZK0j"
      },
      "family-emergency-binder": {
        "checkoutUrl": "https://buy.stripe.com/7sYaEY3R7cjzh00bsc3ZK0k"
      },
      "pet-care-planner": {
        "checkoutUrl": "https://buy.stripe.com/eVqdRa4VbfvLh00bsc3ZK0l"
      },
      "short-term-rental-host-tracker": {
        "checkoutUrl": "https://buy.stripe.com/dRm6oIfzP2IZaBCbsc3ZK0m"
      },
      "meal-planner-grocery-pack": {
        "checkoutUrl": "https://buy.stripe.com/00w00k5Zf97n7pqao83ZK0n"
      },
      "home-inventory-records": {
        "checkoutUrl": "https://buy.stripe.com/9B64gA0EVabraBCbsc3ZK0o"
      },
      "teacher-gradebook-tracker": {
        "checkoutUrl": "https://buy.stripe.com/8x25kEafv6Zf9xydAk3ZK0p"
      },
      "garden-planner-journal": {
        "checkoutUrl": "https://buy.stripe.com/bJe3cw3R7cjzfVW9k43ZK0q"
      },
      "caregiver-medical-binder": {
        "checkoutUrl": "https://buy.stripe.com/eVq8wQevLfvLaBCeEo3ZK0r"
      },
      "home-renovation-planner": {
        "checkoutUrl": "https://buy.stripe.com/7sYcN687n5VbaBC53O3ZK0s"
      },
      "reading-journal-book-tracker": {
        "checkoutUrl": "https://buy.stripe.com/3cI9AUbjz4R7256bsc3ZK0t"
      },
      "everything-bundle": {
        "checkoutUrl": "https://buy.stripe.com/7sY7sMfzPfvLeRS2VG3ZK09"
      },
      "writer-studio-vault": {
        "checkoutUrl": "https://buy.stripe.com/00wfZi3R7fvL4de9k43ZK0Y"
      },
      "student-life-os-vault": {
        "checkoutUrl": "https://buy.stripe.com/3cI4gAevLerHdNO8g03ZK0Z"
      },
      "wedding-budget-tracker": {
        "checkoutUrl": "https://buy.stripe.com/aFa4gA5Zfcjz8tufIs3ZK10"
      },
      "etsy-seller-finance-tracker": {
        "checkoutUrl": "https://buy.stripe.com/8x23cw3R70ARbFG3ZK3ZK11"
      },
      "wedding-planner-pack": {
        "checkoutUrl": "https://buy.stripe.com/00w7sMbjz2IZ6lmao83ZK12"
      },
      "student-semester-planner": {
        "checkoutUrl": "https://buy.stripe.com/3cI00k73jdnD39a0Ny3ZK13"
      },
      "sudoku-puzzles-100": {
        "checkoutUrl": "https://buy.stripe.com/00wcN6fzPabr2563ZK3ZK01"
      }
    }
  };
  /* fallback:end */

  var EMBEDDED_FALLBACK = true;

  var ICON = {
    arrowRight: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3.5 10h12m0 0-4.6-4.6M15.5 10l-4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowLeft: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M16.5 10h-12m0 0 4.6-4.6M4.5 10l4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 8.4 6.4 11.6 13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path d="M8 2.1 14.4 13.2H1.6L8 2.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 6.3v3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".95" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  var state = {
    store: { name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' },
    categories: [],
    products: [],
    bySlug: {},
    linksDoc: null,
    filter: 'all',
    sources: { products: 'embedded', links: 'embedded' },
    activeSlug: null
  };

  var els = {};

  /* ------------------------------ Small helpers ----------------------------- */

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(value, fallback) {
    return (typeof value === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(value.trim())) ? value.trim() : fallback;
  }

  function price(amount) {
    var symbol = (state.store && state.store.currencySymbol) || '$';
    var n = Number(amount);
    if (!isFinite(n)) return symbol + '0';
    var text = Math.abs(n % 1) < 0.005 ? n.toFixed(0) : n.toFixed(2);
    return (n < 0 ? '-' : '') + symbol + text;
  }

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidProductsDoc(doc) {
    if (!isObject(doc) || !Array.isArray(doc.products) || doc.products.length === 0) return false;
    if (!isObject(doc.store) || !Array.isArray(doc.categories)) return false;
    return doc.products.every(function (p) {
      return isObject(p) && typeof p.slug === 'string' && p.slug.length > 0 && typeof p.title === 'string' &&
        typeof p.price === 'number' && Array.isArray(p.includes) && Array.isArray(p.deliverables);
    });
  }

  function isValidLinksDoc(doc) {
    return isObject(doc) && isObject(doc.links);
  }

  function categoryLabel(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i].label;
    }
    return id;
  }

  /* ------------------------------- Data loading ----------------------------- */

  async function loadData() {
    var productsDoc = FALLBACK_PRODUCTS;
    var linksDoc = FALLBACK_LINKS;
    var sources = { products: 'embedded copy', links: 'embedded copy' };

    // Over http(s) the JSON files are the source of truth, so edits go live on reload.
    // Over file:// browsers refuse fetch() for local files, so the embedded copies are used.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        var pRes = await fetch('products.json', { cache: 'no-store' });
        if (pRes.ok) {
          var pJson = await pRes.json();
          if (isValidProductsDoc(pJson)) { productsDoc = pJson; sources.products = 'products.json'; }
          else console.warn('[storefront] products.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read products.json — using the embedded copy.', err);
      }
      try {
        var lRes = await fetch('links.json', { cache: 'no-store' });
        if (lRes.ok) {
          var lJson = await lRes.json();
          if (isValidLinksDoc(lJson)) { linksDoc = lJson; sources.links = 'links.json'; }
          else console.warn('[storefront] links.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read links.json — using the embedded copy.', err);
      }
    }
    return { productsDoc: productsDoc, linksDoc: linksDoc, sources: sources };
  }

  function applyData(data) {
    var doc = data.productsDoc;
    state.store = Object.assign({ name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' }, doc.store);
    state.categories = Array.isArray(doc.categories) ? doc.categories : [];
    state.products = doc.products.slice();
    state.bySlug = {};
    state.products.forEach(function (p) { state.bySlug[p.slug] = p; });
    state.linksDoc = data.linksDoc;
    state.sources = data.sources;
  }

  /* -------------------------------- Checkout -------------------------------- */

  // Returns { configured, href, reason }. Only absolute http(s) URLs are ever used as an href.
  function checkoutStateFor(slug) {
    var doc = state.linksDoc;
    var links = (doc && doc.links) || {};
    var entry = links[slug];
    var raw = '';
    if (isObject(entry) && typeof entry.checkoutUrl === 'string') raw = entry.checkoutUrl.trim();
    else if (typeof entry === 'string') raw = entry.trim();

    if (!raw) return { configured: false, href: '', reason: 'empty' };

    var href = '';
    if (/^https?:\/\//i.test(raw)) {
      try {
        var parsed = new URL(raw);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') href = parsed.href;
      } catch (err) { href = ''; }
    }
    if (!href) {
      console.warn('[storefront] checkoutUrl for "' + slug + '" is not an http(s) URL — showing the not-configured state instead.');
      return { configured: false, href: '', reason: 'invalid' };
    }
    return { configured: true, href: href, reason: 'ok' };
  }

  /* --------------------------------- Render --------------------------------- */

  function renderFilters() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var chips = [{ id: 'all', label: 'All products', count: singles.length }];
    state.categories.forEach(function (cat) {
      if (cat.id === 'bundle') return;
      var count = singles.filter(function (p) { return p.category === cat.id; }).length;
      if (count > 0) chips.push({ id: cat.id, label: cat.label, count: count });
    });
    els.filters.innerHTML = chips.map(function (chip) {
      return '<button type="button" class="chip" data-filter="' + escapeHTML(chip.id) + '" aria-pressed="' + (chip.id === state.filter ? 'true' : 'false') + '">' +
        escapeHTML(chip.label) + ' <span class="chip__count" aria-hidden="true">' + chip.count + '</span></button>';
    }).join('');
  }

  function cardHTML(p) {
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var href = '#product/' + encodeURIComponent(p.slug);
    return '<article class="card" data-slug="' + escapeHTML(p.slug) + '" data-category="' + escapeHTML(p.category) + '" style="--accent:' + accent + ';--accent-soft:' + soft + '">' +
      '<div class="card__media" data-fallback="' + escapeHTML(p.title) + '">' +
        '<img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" loading="lazy" decoding="async">' +
        '<span class="card__tag">' + escapeHTML(categoryLabel(p.category)) + '</span>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHTML(p.title) + '</h3>' +
        '<p class="card__sub">' + escapeHTML(p.subtitle) + '</p>' +
        '<div class="card__foot">' +
          '<div>' +
            '<p class="card__price">' + escapeHTML(price(p.price)) + ' <small>' + escapeHTML(state.store.currency) + '</small></p>' +
            '<span class="card__format">' + escapeHTML(p.format) + '</span>' +
          '</div>' +
          '<span class="card__go" aria-hidden="true">View ' + ICON.arrowRight + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="card__hit" href="' + href + '" aria-label="View details for ' + escapeHTML(p.title) + ', ' + escapeHTML(price(p.price)) + '"></a>' +
    '</article>';
  }

  function renderGrid() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    if (singles.length === 0) {
      els.grid.innerHTML = '';
      els['grid-fallback'].hidden = false;
      els['grid-fallback'].textContent = 'No products found. Add products to products.json to see them here.';
      return;
    }
    els['grid-fallback'].hidden = true;
    els.grid.innerHTML = singles.map(cardHTML).join('');
  }

  function applyFilter(filterId, announce) {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var known = filterId === 'all' || singles.some(function (p) { return p.category === filterId; });
    state.filter = known ? filterId : 'all';

    Array.prototype.forEach.call(els.filters.querySelectorAll('.chip'), function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === state.filter ? 'true' : 'false');
    });

    var shown = 0;
    Array.prototype.forEach.call(els.grid.querySelectorAll('.card'), function (card) {
      var match = state.filter === 'all' || card.getAttribute('data-category') === state.filter;
      card.hidden = !match;
      if (match) shown++;
    });

    var text;
    if (state.filter === 'all') text = 'Showing all ' + shown + ' products';
    else text = 'Showing ' + shown + ' of ' + singles.length + ' products in ' + categoryLabel(state.filter);
    els.results.innerHTML = '<strong>' + escapeHTML(text) + '</strong>';
    if (announce) els.results.setAttribute('data-announce', String(Date.now()));
  }

  function renderBundle() {
    var bundle = state.products.filter(function (p) { return p.isBundle; })[0];
    if (!bundle || !Array.isArray(bundle.includesSlugs)) { els['bundle-list'].innerHTML = ''; return; }
    els['bundle-list'].innerHTML = bundle.includesSlugs.map(function (slug) {
      var p = state.bySlug[slug];
      if (!p) return '';
      return '<li class="bundle__item"><a href="#product/' + encodeURIComponent(p.slug) + '">' + ICON.check +
        '<span class="bundle__item-name">' + escapeHTML(p.title) + '</span>' +
        '<span class="bundle__item-price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function renderFooter() {
    var list = els['footer-products'] && els['footer-products'].querySelector('ul');
    if (!list) return;
    list.innerHTML = state.products.map(function (p) {
      return '<li><a href="#product/' + encodeURIComponent(p.slug) + '">' + escapeHTML(p.title) +
        ' <span class="footer__price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function pendingStateHTML() {
    return '<div class="checkout-pending" role="status" data-checkout-state="pending">' +
      '<span class="checkout-pending__icon" aria-hidden="true">' + ICON.warn + '</span>' +
      '<div><strong>Checkout link not configured yet</strong>' +
      '<span>This product is not available to purchase yet, so no payment can be taken. Please check back soon.</span></div>' +
    '</div>';
  }

  function buyAreaHTML(p, checkout) {
    if (checkout.configured) {
      return '<a class="btn btn--dark btn--lg btn--block" data-buy data-slug="' + escapeHTML(p.slug) + '" href="' + escapeHTML(checkout.href) + '" target="_blank" rel="noopener noreferrer">Buy now — ' + escapeHTML(price(p.price)) + ' ' + ICON.arrowRight + '</a>';
    }
    return pendingStateHTML();
  }

  function modalHTML(p) {
    var isBundle = !!p.isBundle;
    var checkout = checkoutStateFor(p.slug);
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var wasPrice = (typeof p.compareAt === 'number' && p.compareAt > p.price) ? p.compareAt : null;
    var save = wasPrice ? wasPrice - p.price : 0;
    var savePct = wasPrice ? Math.round((save / wasPrice) * 100) : 0;
    var bundle = state.products.filter(function (x) { return x.isBundle; })[0];

    var html = '';

    html += '<div class="modal__bar">' +
      '<p class="modal__crumb">Solo Desk Kit <span aria-hidden="true">/</span> <span>' + escapeHTML(isBundle ? 'Bundle' : categoryLabel(p.category)) + '</span></p>' +
      '<button type="button" class="modal__close" data-close aria-label="Close product details">' + ICON.close + '<span>Close</span><kbd>Esc</kbd></button>' +
    '</div>';

    html += '<div class="modal__grid">';

    /* ---------- Left column: cover, file facts, deliverables, contents ---------- */
    html += '<div class="modal__aside">';
    html += '<figure class="modal__cover" data-fallback="' + escapeHTML(p.title) + '"><img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" decoding="async"></figure>';

    html += '<section aria-labelledby="modal-files-title">' +
      '<h3 class="modal__block-title" id="modal-files-title">File details</h3>' +
      '<dl class="filefacts">' +
        '<div><dt>Format</dt><dd>' + escapeHTML(p.formatLong || p.format) + '</dd></div>' +
        '<div><dt>File size</dt><dd>' + escapeHTML(p.fileSize || '') + '</dd></div>' +
        '<div><dt>' + (isBundle ? 'Files in bundle' : 'Deliverable') + '</dt><dd>' + p.deliverables.length + (p.deliverables.length === 1 ? ' file' : ' files') + '</dd></div>' +
        '<div><dt>Delivery</dt><dd>Digital download</dd></div>' +
      '</dl>' +
    '</section>';

    html += '<section aria-labelledby="modal-paths-title">' +
      '<h3 class="modal__block-title" id="modal-paths-title">' + (isBundle ? 'Deliverable paths (all 7 files)' : 'Deliverable path') + '</h3>' +
      '<ul class="pathlist">' + p.deliverables.map(function (path, index) {
        var badge = p.deliverables.length > 1 ? '<span class="pathlist__badge" aria-hidden="true">' + (index + 1) + '</span>' : '';
        return '<li>' + badge + '<code>' + escapeHTML(path) + '</code></li>';
      }).join('') + '</ul>' +
      '<p class="pathnote">File location relative to the storefront folder (' + escapeHTML(state.store.name) + '/).</p>' +
    '</section>';

    if (p.contentsLabel && Array.isArray(p.contents) && p.contents.length > 0) {
      html += '<section aria-labelledby="modal-contents-title">' +
        '<h3 class="modal__block-title" id="modal-contents-title">' + escapeHTML(p.contentsLabel) + '</h3>' +
        '<ul class="contentslist">' + p.contents.map(function (item) {
          return '<li><strong>' + escapeHTML(item.name) + '</strong><span>' + escapeHTML(item.detail) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';
    }
    html += '</div>';

    /* ---------- Right column: title, description, included, buy box ---------- */
    html += '<div class="modal__main">';

    html += '<div class="modal__kicker">' +
      (p.badge ? '<span class="pill pill--amber">' + escapeHTML(p.badge) + '</span>' : '') +
      '<span class="pill pill--accent">' + escapeHTML(isBundle ? 'All 7 products' : categoryLabel(p.category)) + '</span>' +
      '<span class="pill">' + escapeHTML(p.format) + '</span>' +
    '</div>';

    html += '<h2 class="modal__title" id="modal-title">' + escapeHTML(p.title) + '</h2>';
    html += '<p class="modal__lede">' + escapeHTML(p.subtitle) + '</p>';

    html += '<div class="modal__desc">' + (p.description || []).map(function (para) { return '<p>' + escapeHTML(para) + '</p>'; }).join('') + '</div>';

    if (Array.isArray(p.facts) && p.facts.length > 0) {
      html += '<ul class="factrow" aria-label="At a glance">' + p.facts.map(function (fact) { return '<li class="fact">' + escapeHTML(fact) + '</li>'; }).join('') + '</ul>';
    }

    if (p.bestFor) {
      html += '<p class="bestfor"><strong>Who it is for</strong>' + escapeHTML(p.bestFor) + '</p>';
    }

    html += '<section class="modal__section" aria-labelledby="modal-includes-title">' +
      '<h3 class="modal__h3" id="modal-includes-title">What is included</h3>' +
      '<ul class="checklist">' + (p.includes || []).map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('') + '</ul>' +
    '</section>';

    if (isBundle && Array.isArray(p.includesSlugs) && p.includesSlugs.length > 0) {
      html += '<section class="modal__section" aria-labelledby="modal-routine-title">' +
        '<h3 class="modal__h3" id="modal-routine-title">Open any product in the bundle</h3>' +
        '<div class="routine">' + p.includesSlugs.map(function (slug) {
          var item = state.bySlug[slug];
          if (!item) return '';
          return '<a href="#product/' + encodeURIComponent(item.slug) + '" data-switch-product="' + escapeHTML(item.slug) + '">' +
            '<img src="' + escapeHTML(item.cover) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
            '<span><b>' + escapeHTML(item.title) + '</b><small>' + escapeHTML(item.format) + ' · ' + escapeHTML(price(item.price)) + '</small></span></a>';
        }).join('') + '</div>' +
      '</section>';
    }

    if (p.licenseNote) {
      html += '<p class="bestfor"><strong>Licence</strong>' + escapeHTML(p.licenseNote.replace(/^Licence:\s*/i, '')) + '</p>';
    }

    /* Buy box */
    html += '<div class="buybox" data-buybox data-slug="' + escapeHTML(p.slug) + '">';
    html += '<div class="buybox__row">' +
      '<p class="buybox__price"><strong>' + escapeHTML(price(p.price)) + '</strong>' +
        (wasPrice ? '<span class="was">Separately <s>' + escapeHTML(price(wasPrice)) + '</s></span>' : '') +
      '</p>' +
      (wasPrice ? '<span class="buybox__save">Save ' + escapeHTML(price(save)) + ' · ' + savePct + '%</span>' : '') +
    '</div>';
    html += '<div data-buy-area>' + buyAreaHTML(p, checkout) + '</div>';
    if (checkout.configured) {
      html += '<p class="buybox__note">Checkout opens in a new tab and is handled by the payment provider. One-time payment in ' + escapeHTML(state.store.currency) + '.</p>' +
        '<ul class="buybox__trust" role="list"><li>Instant digital download</li><li>One-time payment</li><li>No subscription</li></ul>';
    } else {
      html += '<p class="buybox__note">One-time payment in ' + escapeHTML(state.store.currency) + ' when available. No subscription.</p>';
    }
    if (!isBundle && bundle) {
      html += '<p class="buybox__link" style="margin-top:14px">Or get this and the other six products in the ' +
        '<button type="button" class="buybox__inline-link" data-open-bundle="' + escapeHTML(bundle.slug) + '">Everything Bundle — ' + escapeHTML(price(bundle.price)) + '</button>.</p>';
    }
    html += '</div>';

    html += '</div>'; /* /modal__main */
    html += '</div>'; /* /modal__grid */
    return html;
  }

  function renderModal(slug) {
    var p = state.bySlug[slug];
    if (!p) return false;
    state.activeSlug = slug;
    els['modal-panel'].innerHTML = modalHTML(p);
    els['modal-panel'].setAttribute('style', '--accent:' + safeColor(p.accent, '#141714') + ';--accent-soft:' + safeColor(p.accentSoft, '#ece8de'));
    els.dialog.setAttribute('aria-label', p.title + ' — product details');
    return true;
  }

  /* --------------------------- Modal open / close --------------------------- */

  function slugFromHash(hash) {
    var match = /^#product\/([^/?#]+)\/?$/.exec(hash || '');
    if (!match) return null;
    var slug = match[1];
    try { slug = decodeURIComponent(slug); } catch (err) { /* keep raw */ }
    return Object.prototype.hasOwnProperty.call(state.bySlug, slug) ? slug : null;
  }

  function writeHash(hash) {
    try {
      history.pushState(null, '', hash);
    } catch (err) {
      location.hash = hash; /* older file:// environments */
    }
  }

  function clearHash() {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) {
      location.hash = '';
    }
  }

  function openProduct(slug, options) {
    options = options || {};
    var p = state.bySlug[slug];
    if (!p || !els.dialog) return;

    var wasOpen = els.dialog.open;
    if (!renderModal(slug)) return;

    if (!els.dialog.open) {
      if (typeof els.dialog.showModal === 'function') els.dialog.showModal();
      else els.dialog.setAttribute('open', '');
      document.documentElement.classList.add('modal-open');
    }
    if (options.pushHistory !== false) writeHash('#product/' + encodeURIComponent(slug));

    if (wasOpen) {
      var closeBtn = els.dialog.querySelector('[data-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    els.dialog.scrollTop = 0;
  }

  function closeModal() {
    if (!els.dialog.open) return;
    if (typeof els.dialog.close === 'function') els.dialog.close();
    else { els.dialog.removeAttribute('open'); onDialogClosed(); }
  }

  function onDialogClosed() {
    state.activeSlug = null;
    document.documentElement.classList.remove('modal-open');
    if (slugFromHash(location.hash) !== null) clearHash();
  }

  function routeFromHash() {
    var slug = slugFromHash(location.hash);
    if (slug) {
      if (!els.dialog.open || state.activeSlug !== slug) openProduct(slug, { pushHistory: false });
    } else if (els.dialog.open) {
      closeModal();
    }
  }

  /* ------------------------------ Event wiring ------------------------------ */

  /* ---------- Cover image fallback: keeps cards tidy if a cover file fails to load ---------- */
  function markCoverMissing(img) {
    if (!img || img.tagName !== 'IMG' || img.getAttribute('data-missing') === 'true') return;
    if (!img.closest('.card__media, .modal__cover, .bundle__cover, .hero__shot')) return;
    img.setAttribute('data-missing', 'true');
    img.style.display = 'none';
    var holder = img.parentElement;
    if (holder && holder.matches('.card__media, .modal__cover, .bundle__cover')) {
      holder.classList.add('is-missing');
      if (!holder.getAttribute('data-fallback')) holder.setAttribute('data-fallback', img.getAttribute('alt') || 'Cover image');
    }
  }

  function scanBrokenCovers() {
    Array.prototype.forEach.call(document.images, function (img) {
      if (img.getAttribute('loading') === 'lazy') return;
      if (img.complete && img.naturalWidth === 0 && (img.getAttribute('src') || '').length > 0) markCoverMissing(img);
    });
  }

  document.addEventListener('error', function (ev) { markCoverMissing(ev.target); }, true);

  function wireEvents() {
    // Category filter chips (rendered by renderFilters, so delegate on the container).
    els.filters.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      applyFilter(chip.getAttribute('data-filter'), true);
    });

    // Header shadow once the page scrolls.
    var onScroll = function () {
      els.header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Modal: close button, bundle shortcut, clicking the backdrop, native cancel (Esc).
    els.dialog.addEventListener('click', function (event) {
      var target = event.target;
      if (target.closest && target.closest('[data-close]')) { closeModal(); return; }
      var bundleBtn = target.closest ? target.closest('[data-open-bundle]') : null;
      if (bundleBtn) { openProduct(bundleBtn.getAttribute('data-open-bundle')); return; }
      if (target === els.dialog) closeModal(); // backdrop click (content sits inside .modal__panel)
    });
    els.dialog.addEventListener('close', onDialogClosed);
    els.dialog.addEventListener('cancel', function () {
      // Native Esc handling closes the dialog; the 'close' event then clears the hash.
    });

    // Back / forward buttons and in-page #product/<slug> links.
    window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('popstate', routeFromHash);
  }

  /* ---------------------------------- Boot ---------------------------------- */

  async function init() {
    els.header = document.getElementById('site-header');
    els.filters = document.getElementById('filters');
    els.results = document.getElementById('results');
    els.grid = document.getElementById('product-grid');
    els['grid-fallback'] = document.getElementById('grid-fallback');
    els['bundle-list'] = document.getElementById('bundle-list');
    els['footer-products'] = document.getElementById('footer-products');
    els.dialog = document.getElementById('product-dialog');
    els['modal-panel'] = document.getElementById('modal-panel');

    if (!els.grid || !els.filters || !els.results || !els.dialog) return;

    wireEvents();
    scanBrokenCovers();

    var data = await loadData();
    applyData(data);
    EMBEDDED_FALLBACK = data.sources.products === 'embedded copy' && data.sources.links === 'embedded copy';

    renderFilters();
    renderGrid();
    applyFilter('all', false);
    renderBundle();
    renderFooter();
    routeFromHash();

    document.documentElement.setAttribute('data-store-ready', 'true');
    document.documentElement.setAttribute('data-products-source', data.sources.products);
    document.documentElement.setAttribute('data-links-source', data.sources.links);

    // Small read-only handle for debugging and automated checks.
    window.__storefront = {
      get sources() { return Object.assign({}, state.sources); },
      get products() { return state.products; },
      get filter() { return state.filter; },
      get activeSlug() { return state.activeSlug; },
      checkoutStateFor: checkoutStateFor,
      openProduct: openProduct,
      closeModal: closeModal
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
