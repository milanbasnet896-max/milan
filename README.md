# Poem Video Showcase

A simple static website that displays your poem in a video-style slideshow.

- Each stanza is displayed for **5 seconds**.
- Each stanza can have its own related background image.

## How to run

From the project folder:

```bash
python3 -m http.server 4173
```

Then open:

- `http://localhost:4173`

## Put your poem in it

1. Open `poem-data.js`.
2. Replace the sample entries inside `window.POEM_SLIDES` with your own stanzas.
3. For each stanza, set a matching image in `background`.

Example stanza entry:

```js
{
  stanza: `Your first line\nYour second line`,
  background: "assets/my-image.jpg",
}
```

## Add your own background images

- Copy your images into the `assets/` folder.
- Use relative paths in `poem-data.js` (for example: `assets/forest.jpg`).

## Notes

- Keep at least 1 stanza in `window.POEM_SLIDES`.
- If an image path is wrong, that stanza will have no background image.
