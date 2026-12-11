# Dimekio Rides Car Hire & Cabs Voi

A complete plain HTML, CSS and JavaScript website for Dimekio Rides Car Hire & Cabs Voi.

## Run locally

Open `index.html` directly in a browser, or use the VS Code Live Server extension and open `http://localhost:5500`.

## Project structure

- `*.html` - public pages
- `css/style.css` - shared responsive styles
- `js/config.js` - company details, WhatsApp number, email, hours and image filenames
- `js/main.js` - shared header behaviour, content injection, reveal effects and counters
- `js/fleet.js` - fleet data, cards, filters and vehicle detail modal
- `js/booking.js` - booking and contact WhatsApp forms
- `js/gallery.js` - gallery grid, filters and lightbox
- `js/faq.js` - searchable FAQ accordion and structured data
- `Images/` - local photos for vehicles, hero and gallery

## Change business details

Edit `js/config.js`. The shared script fills matching `data-*` elements across the site.

## Add a vehicle

Add a new object to the `FLEET` array in `js/fleet.js`:

```js
{
  id: "vehicle-slug",
  name: "Vehicle Name",
  category: "Economy",
  seats: 5,
  transmission: "Automatic",
  fuel: "Petrol",
  bags: 2,
  image: "Images/vehicle.jpg",
  description: "Short vehicle description.",
  features: ["Feature one", "Feature two"]
}
```

## Add gallery photos

1. Drop files into `Images/`.
2. Add entries to `GALLERY_IMAGES` in `js/gallery.js`:

```js
const GALLERY_IMAGES = [
  {
    filename: "trip-01.jpg",
    category: "Trips and Customers",
    caption: "A coastal journey"
  }
];
```

Categories: `Vehicles`, `Tsavo and Safari`, and `Trips and Customers`.

PowerShell, from the project folder:

```powershell
Get-ChildItem Images -File | ForEach-Object { '"' + $_.Name + '"' } | Join-String -Separator ', '
```

Bash:

```bash
printf '"%s"\n' Images/* | paste -sd ', ' -
```

## Image configuration

Update the filenames in `IMAGES` in `js/config.js`. Missing images use CSS fallbacks or graceful image removal.

## Deploy free

### GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings > Pages**.
3. Set the source to the repository's main branch and root folder.
4. Wait for GitHub to publish the site.

### Netlify drag-and-drop

1. Open Netlify's dashboard.
2. Drag the project folder into the deploy area.
3. Netlify will publish the folder as a static site.

## Before launch

- Replace sample testimonials with real, approved reviews.
- Upload original vehicle, hero and gallery photographs.
- Confirm insurance, servicing, driver-vetting and deposit claims.
- Add real Facebook and Instagram URLs to `SITE.social` if accounts exist.
- Replace `https://example.com/` canonical placeholders with the final domain.
- Confirm exact routes and operating destinations.
