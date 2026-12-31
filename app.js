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
      "tagline": "Digital tools for the one-person business",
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
        "cover": "../covers/freelance-income-tax-tracker.svg",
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
        "cover": "../covers/home-inventory-tracker.svg",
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
        "cover": "../covers/client-project-tracker.svg",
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
        "cover": "../covers/obsidian-life-os.svg",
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
        "cover": "../covers/travel-planner-pack.svg",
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
        "cover": "../covers/budget-debt-payoff-pack.svg",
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
        "cover": "../covers/minimal-ui-icons.svg",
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
        "cover": "../covers/everything-bundle.svg",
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
      }
    ]
  };
  const FALLBACK_LINKS = {
    "note": "Paste each product's checkout URL (https://...) to activate its Buy button. Leave an empty string to keep the 'Checkout link not configured yet' state. If you open the site via file:// after editing this file, also run: node build-embed.mjs",
    "links": {
      "freelance-income-tax-tracker": {
        "checkoutUrl": ""
      },
      "home-inventory-tracker": {
        "checkoutUrl": ""
      },
      "client-project-tracker": {
        "checkoutUrl": ""
      },
      "obsidian-life-os": {
        "checkoutUrl": ""
      },
      "travel-planner-pack": {
        "checkoutUrl": ""
      },
      "budget-debt-payoff-pack": {
        "checkoutUrl": ""
      },
      "minimal-ui-icons": {
        "checkoutUrl": ""
      },
      "everything-bundle": {
        "checkoutUrl": ""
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
