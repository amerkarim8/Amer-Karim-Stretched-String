import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const S = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the speed of the wave on the wire", () => {
  close(S.speed(100, 0.01), 100, 1e-9, "a hundred newtons on ten grams a metre");
  close(S.speed(400, 0.01), 200, 1e-9, "four times the tension, twice the speed");
  close(S.speed(100, 0.04), 50, 1e-9, "four times the mass, half the speed");
  assert.throws(() => S.speed(0, 0.01), /أكبر من صفر/);
  assert.throws(() => S.speed(100, 0), /أكبر من صفر/);
});

test("the mass per metre from a diameter", () => {
  const mu = S.massPerLength(1, 7800);
  close(mu, 7800 * Math.PI * 0.0005 * 0.0005, 1e-9, "a one millimetre steel wire");
  close(S.massPerLength(2, 7800) / mu, 4, 1e-6, "double the diameter is four times the mass per metre, within the rounding of the nine decimal places");
  assert.throws(() => S.massPerLength(0, 7800), /أكبر من صفر/);
});

test("the wavelength of each harmonic", () => {
  close(S.wavelength(1, 1), 2, 1e-12, "the fundamental takes two lengths");
  close(S.wavelength(2, 1), 1, 1e-12, "the second harmonic one length");
  close(S.wavelength(3, 0.6), 0.4, 1e-12, "the third on a sixty centimetre string");
  assert.throws(() => S.wavelength(0, 1), /من 1 وطالع/);
});

test("the frequencies of the harmonics", () => {
  close(S.fundamental(1, 100, 0.01), 50, 1e-9, "a hundred metres a second on a one metre string");
  close(S.harmonicFrequency(2, 1, 100, 0.01), 100, 1e-9, "the second harmonic is twice the first");
  close(S.harmonicFrequency(3, 1, 100, 0.01), 150, 1e-9, "and the third three times");
  assert.throws(() => S.harmonicFrequency(1.5, 1, 100, 0.01), /عدد صحيح/);
});

test("the tension a note needs, and feeding it back", () => {
  close(S.tensionFor(50, 1, 0.01), 100, 1e-9, "fifty hertz on a one metre wire needs a hundred newtons");
  const t = S.tensionFor(440, 0.65, 0.004);
  close(S.fundamental(0.65, t, 0.004), 440, 1e-6, "the answer fed back gives the note again");
  close(S.tensionFor(100, 1, 0.01, 2), 100, 1e-9, "a hundred hertz as the second harmonic needs the same tension");
  assert.throws(() => S.tensionFor(0, 1, 0.01), /أكبر من صفر/);
});

test("the table of harmonics", () => {
  const rows = S.harmonics(1, 100, 0.01, 3);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].n, 1);
  close(rows[0].frequency, 50, 1e-9);
  close(rows[2].frequency, 150, 1e-9);
  close(rows[2].wavelength, 2 / 3, 1e-9, "the third harmonic's wavelength");
  assert.throws(() => S.harmonics(1, 100, 0.01, 0), /من 1 وطالع/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.StretchedString, "object");
  assert.equal(context.StretchedString.fundamental(1, 100, 0.01), 50);
});