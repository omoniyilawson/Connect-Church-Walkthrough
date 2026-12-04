# Connect Church: handover notes for the Elementor build

This preview applies Pastor Ian Winter's November 2026 review. Everything shown in a **red dashed box** is content the church still needs to supply.

## Sitemap (one WordPress page per section)

| Preview section | WordPress page | CREED | Notes |
|---|---|---|---|
| `#home` | Home | – | Vision "We connect YOU with God", short CREED strip, welcome video, weekly rhythm, ministry tiles, CONNECT Conf banner |
| `#about` | About & Vision | – | Vision (WHY) / Mission (HOW), Word & Spirit, interactive CREED, F.I.G.H.T.E.R.S, Our Story, Leaders, Statement of Faith, EA + Harvest Alliance |
| `#visit` | Plan a Visit | C Celebrate | One visit form for Preston and Morecambe. The "first three minutes" line has been replaced |
| `#alpha` | Alpha & Outreach | R Reach | |
| `#groups` | Connect Groups | E Establish | Includes Connect Course Groups |
| `#prayer` | Prayer, Healing & Baptism | E Establish | PMAs, Tuesday Prayer Day, water baptism |
| `#academy` | Connect Academy | E Equip | Separate CBS and SBS sections |
| `#serve` | Get On Team | D Deploy | SHAPE + teams |
| `#youth` | Youth | – | No private addresses ("contact Ann for the venue") |
| `#whats-on` | What's On | – | Weekly rhythm + Events loop |
| `#give` | Give | – | Bank details are hidden until the treasurer confirms them |
| `#contact` | Contact | – | One enquiry form with a dropdown; a separate newsletter form |

Top menu: Home · About ▾ · Get connected ▾ (grouped by CREED) · What's On · Give · Contact · **Plan your visit** button.

## Elementor setup

- **Theme:** Hello Elementor + Elementor Pro (Theme Builder header/footer, Loop Grid, Forms).
- **Global styles:** colours: red `#e51e2d`, ink `#1d1d1f`, soft `#f6f5f3`, dark `#1f2121`; the CREED uses brand red only (outlined letters on a dark band, active letter filled red). Fonts: Montserrat 800 for headings, Nunito 400/700 for body. Body 17px, H1 64px, H2 44px.
- **Logo:** `assets/img/logo.png` (header) and `logo-white.png` (footer). an SVG would be ideal; the current 499px PNG is sharp enough for screens.
- **Hero sections:** build one Elementor container template and reuse it everywhere (Saved Template, or a Theme Builder part).
  - Container: full width, background image + overlay (left-to-right dark gradient; a white gradient for the light variant), content vertically centred, inner content boxed at 1140px, text block max 640px, left aligned.
  - Min height: Home 75vh (desktop) / 68vh (tablet) / 80vh (mobile); internal pages 58vh / 50vh / auto.
  - Padding top and bottom: 140px desktop, 104px tablet, 64px mobile.
  - Spacing: eyebrow → H1 28px, H1 → text 28px, text → buttons 44px (18px / 18px / 29px on mobile).
  - H1: Montserrat 800, home 76px / page 62px desktop, 48px tablet, 40px mobile, line-height 1.04. Text 20px, line-height 1.65.
- **CREED journey strip** (bottom of the Visit, Alpha, Groups, Prayer, Academy and Serve pages): save it once as a **Global Widget / Template** and drop it on each page, setting the active letter.
- **Interactive CREED** (About): a dark section with the five letters stacked vertically (outlined text, active letter filled red) and a white detail card beside it; build it with Elementor Pro Tabs set to vertical layout and styled to match, or as a small custom HTML widget.
- **Events:** create an **Events** post type (JetEngine, ACF or The Events Calendar) with fields Title, Date, Flyer image, Short text and Link. Show it with a **Loop Grid** on What's On and the Home page. The administrator adds events from the WordPress dashboard and never has to open Elementor.
- **Weekly rhythm:** a simple Icon List or a repeater. It rarely changes.
- **Enquiry form:** Elementor Form with a Select field (the same options as in the preview). Use *Actions After Submit → Email*. Where specific people handle specific enquiries (CBS, SBS, PMA, Youth, Morecambe), add conditional emails or a small routing plugin.
- **Newsletter:** a separate form connected to Mailchimp or MailPoet.
- **Welcome video:** Video widget with the YouTube/Vimeo link.
- **Safeguarding:** don't publish home addresses for youth activities. Get photo permissions before using images of children and young people.

## Content still needed from Connect Church

1. Real photos (worship, groups, youth, events, venue), plus photos of Doreen Maffa and Joshua McNamara
2. Our Story
3. Leader bios; how the trustees should be shown
4. Statement of Faith (Google Drive)
5. Youth Ministry Vision document; youth team and titles (confirm "Youth Leader" and the spelling McNamara / McNammara)
6. SBS Student Handbook; CBS course details
7. Alpha dates; baptism, PMA and SHAPE details, including the SHAPE link
8. Parking, accessibility, dress wording, safeguarding statement
9. Bank details (treasurer), other giving methods, QR code
10. YouTube, Facebook and TikTok links; welcome video link
11. CONNECT Conf details (13 March 2027) and other upcoming events
12. Confirmed Connect Group details and contacts

## Image guidance for the church

- Landscape photos at least **2000px wide** for full-width banners, and **1200px** for side images.
- Portraits for leaders: square or 4:5, at least **800px**, with a plain or consistent background.
- JPG, under about 500 KB each after export. Authentic, natural moments work best.
