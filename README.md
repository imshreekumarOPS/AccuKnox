# CNAPP Dashboard

A dynamic, JSON-driven CNAPP dashboard built with **Next.js (App Router)**, **React**, **TypeScript** and **Tailwind CSS**. There is **no backend**: the dashboard is generated from a JSON file, and user edits are kept in the browser's `localStorage`.

## Features

- Dashboard built dynamically from `src/data/dashboard.json` (categories, each with multiple widgets).
- **Add a widget** to a category with the category's **+ Add Widget** card, which opens a side panel with a form (widget name + widget text).
- **Remove a widget** with the **✕** icon on the card. If the widget contains data (a chart or text), you are asked to confirm first; empty widgets are removed straight away. You can also untick it in the **Add Widget** drawer (top right) and press **Confirm**.
- **Add Widget drawer** with one tab per category (CSPM, CWPP, Image, Ticket) and checkboxes. Nothing changes until **Confirm**; **Cancel** discards.
- **Search** across all widgets: the top search bar filters the dashboard, and the drawer has its own search over every widget in every category.
- Charts rendered with plain SVG/CSS (donut, stacked bar, "No Graph data available" state), so there are no chart dependencies. They animate in with a smooth ease and respect the OS "reduce motion" setting.
- Edits persist across reloads. **⋮ → Reset to default** restores the original JSON.

## Tech stack

| Tool | Version |
| --- | --- |
| Next.js | 16.5.3 |
| React | 19.3.1 |
| Tailwind CSS | 4.3.3 |
| TypeScript | 5.x |
| ESLint | 10.x |

## Prerequisites

- **Node.js 20.9 or newer** (developed on Node 24). Check with `node -v`.
- **npm** (bundled with Node). Check with `npm -v`.
- An **internet connection on first run**: the Geist font is fetched from Google Fonts through `next/font/google`.

## Run it locally

```bash
# 1. Get the code and move into the project folder
cd Accuknox

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:3000**.

If port 3000 is taken, use another port:

```bash
npm run dev -- -p 3100
```

### Production build

```bash
npm run build   # compile and type-check
npm start       # serve the production build on http://localhost:3000
```

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (includes type-check) |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check only |

## Using the dashboard

1. **Add a widget to one category:** click **+ Add Widget** in that category's row. In the side panel, enter a name (required) and some text, then click **Confirm**.
2. **Add or remove several widgets at once:** click **Add Widget +** (top right). Pick a category tab, tick or untick widgets, then click **Confirm**.
3. **Remove a single widget:** click the **✕** in its top-right corner and confirm if it contains data. It is only hidden from the dashboard; it stays in the drawer list so you can tick it again.
4. **Search:** type in the top **Search anything...** box to filter visible widgets by name or text. Inside the drawer, use **Search all widgets...** to find any widget, including hidden ones.
5. **Start over:** open the **⋮** menu and choose **Reset to default**.

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Renders <Dashboard />
│   └── globals.css         # Tailwind import + theme
├── components/
│   ├── Dashboard.tsx       # Page: header, categories, search, wiring
│   ├── WidgetCard.tsx      # Widget card (✕ remove) + "+ Add Widget" card
│   ├── Charts.tsx          # Donut, stacked bar, empty state (SVG/CSS)
│   ├── ManageDrawer.tsx    # Right-hand "Add Widget" drawer with tabs/checkboxes
│   ├── AddWidgetPanel.tsx  # Side panel with the name + text form for a new widget
│   ├── ConfirmDialog.tsx   # "Remove widget?" confirmation
│   └── icons.tsx           # Inline SVG icons
├── data/
│   └── dashboard.json      # The dashboard definition (source of truth)
└── lib/
    ├── store.ts            # State + localStorage persistence + actions
    ├── search.ts           # Widget search matching + "has data" check
    └── types.ts            # TypeScript types for the JSON
```

## The JSON format

`src/data/dashboard.json` defines everything on the page:

```json
{
  "title": "CNAPP Dashboard",
  "categories": [
    {
      "id": "cspm",
      "tab": "CSPM",
      "name": "CSPM Executive Dashboard",
      "widgets": [
        {
          "id": "cloud-accounts",
          "name": "Cloud Accounts",
          "text": "Connected and not-connected cloud accounts.",
          "visible": true,
          "chart": {
            "type": "donut",
            "total": 2,
            "totalLabel": "Total",
            "segments": [
              { "label": "Connected", "value": 2, "color": "#5b7cfa" },
              { "label": "Not Connected", "value": 2, "color": "#dfe5fb" }
            ]
          }
        }
      ]
    }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `categories[].id` | Unique id of the category |
| `categories[].tab` | Short label for the tab in the Add Widget drawer |
| `categories[].name` | Heading shown on the dashboard |
| `widgets[].id` | Unique id of the widget |
| `widgets[].name` / `text` | Title and body text. The text is shown when the widget has no `chart` |
| `widgets[].visible` | `true` = on the dashboard, `false` = listed in the drawer but hidden |
| `widgets[].chart` | Optional. `type` is `"donut"`, `"stackbar"` (both need `total`, `totalLabel`, `segments`) or `"empty"` |

To change the default dashboard, edit this file and then use **⋮ → Reset to default** in the browser (see below).

## How data is stored

- The JSON file is the **seed data**.
- Once you add, remove or hide a widget, the full state is saved in `localStorage` under the key `cnapp-dashboard-v1`.
- On the next load, the saved state takes priority over the JSON file. If you edit `dashboard.json` and don't see the change, either use **⋮ → Reset to default**, or clear the key in the browser console:

  ```js
  localStorage.removeItem("cnapp-dashboard-v1");
  ```

- Data is per browser and per origin (`localhost:3000` and `localhost:3100` have separate storage).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm install` or `npm run dev` fails with a Node version error | Install Node 20.9+ and rerun |
| Port 3000 already in use | `npm run dev -- -p 3100` |
| Font download error (offline) | Connect to the internet for the first run, or remove the `next/font/google` imports in `src/app/layout.tsx` |
| Changes to `dashboard.json` don't show up | Reset the saved state (see "How data is stored") |
| Stale build output | Delete the `.next` folder and restart |

## Notes

- Next.js 16 changes some conventions compared with older versions. Docs for the installed version are in `node_modules/next/dist/docs/`.
- The "Last 2 days" selector, bell icon and profile avatar are visual only.
