# HTML Additions logo: design guide

<!-- For people and tools working on this repository. Nothing on the site links to this page. -->

<img src="logo.svg" alt="HTML Additions logo" width="192" height="192">

The logo is `<HTML>` in white with a gold plus, on a blue tile. The angle brackets are how a tag is written, and the plus stands for additions.

## Files

| File | Looks like | Use it for |
| --- | --- | --- |
| [logo.svg](logo.svg) | <img src="logo.svg" alt="The logo" width="64" height="64"> | Everywhere, unless a row below fits better. It works on light and dark backgrounds. |
| [logo-on-blue.svg](logo-on-blue.svg) | <img src="logo-on-blue.svg" alt="The logo with a white border" width="64" height="64"> | Blue backgrounds, such as the home page header. The thin white border keeps the tile visible. |
| [favicon.svg](favicon.svg) | <img src="favicon.svg" alt="The browser tab icon" width="32" height="32"> | Browser tabs, and anything smaller than 32 pixels. Four letters blur at that size, so it says H+ instead. |
| [favicon-32.png](favicon-32.png) | <img src="favicon-32.png" alt="The browser tab icon as a PNG" width="32" height="32"> | Browsers that can't use an SVG icon. It is `favicon.svg` at 32 pixels, so export it again when that changes. |

## Colors

| Color | Value | Used for |
| --- | --- | --- |
| Blue | `#1572b6` | The tile, and the home page header |
| Gold | `#ffb81c` | The plus, and nothing else |
| White | `#ffffff` | The letters, the angle brackets, and the border |

## Lettering

The letters are DINish Condensed Heavy, the font of the CSS logo. They are saved as shapes, so nobody needs the font to see
the logo. The name beside the logo is set in Schibsted Grotesk, weight 800.

## Sizes and positions

These are for a tile of 1000 by 1000 units. The SVG files are 64 units wide and scale the drawing by 0.064.

| Part | Measurements |
| --- | --- |
| Tile | Top left corner square, the other three rounded with a radius of 160 |
| Letters | 238 high, standing on a line 837 from the top |
| Angle brackets | Lines 59 thick, centered 718 from the top |
| Plus | 260 wide and high, lines 92 thick, centered at 790 across and 250 down |
| White border | 31 thick, inside the tile's edge |

The CSS Additions logo has the same tile, plus, letter height and line thickness, so the two look like a pair. When one of these
measurements changes here, the other logo has to change too. Each repository keeps its own files.

## Do and don't

- Show the full logo at 32 pixels or larger. Below that, use the browser tab icon.
- Leave some empty space around it.
- Keep the plus gold and the tile blue.
- Don't stretch it, or add shadows, gradients or outlines. The only border is the one in `logo-on-blue.svg`.

## Where it is used

- The home page header: `index.html`
- The browser tab icon of the home page only: `index.html`. Other pages have none, on purpose.
- The top of the main `README.md`

## Where it comes from

It is adapted from the [CSS logo](https://github.com/CSS-Next/logo.css), which is
[CC0](https://creativecommons.org/publicdomain/zero/1.0/). This is the logo of HTML Additions, not an official logo for HTML.
