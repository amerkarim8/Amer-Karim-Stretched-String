# Amer Karim - Stretched String

The sonometer work of the Thanawiya physics course as a working page: the speed of a transverse wave on a
wire from its tension and mass per metre, the wavelength and frequency of each harmonic, the tension a
wanted note needs, and the mass per metre of a wire of a given diameter.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The wave speed**: `v = sqrt(T / mu)` with the tension in newtons and the mass per metre in kilograms
  per metre, so a hundred newtons on ten grams a metre is a hundred metres a second, four times the tension
  doubles it and four times the mass halves it.
- **The harmonics**: the wavelength `2L / n` and the frequency `n v / 2L` for as many harmonics as you ask
  for, with the fundamental first, which is the table the exam asks for.
- **The tension a note needs**: `T = mu (2 L f / n)^2`, and the page feeds its own answer back through the
  harmonic formula to show the note it produces, which is how the tests check it too.
- **The mass per metre of a wire**: from the diameter in millimetres and the density, `rho` times the
  cross-section, so double the diameter is four times the mass per metre.
- Refusals: a tension, mass per metre, length or frequency of zero or less, and a harmonic that is not a
  whole number from one up.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/stretched-string.test.mjs` - the suite.

## License

MIT, Amer Karim.