// Amer Karim Stretched String - the speed of a wave on a wire, its harmonics and the tension a note needs (no DOM)
(function (root) {
  'use strict';

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function whole(v, name) {
    var n = real(v, name);
    if (n !== Math.round(n) || n < 1) throw new Error(name + ' لازم يكون عدد صحيح من 1 وطالع');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e9) / 1e9; }

  // The speed of a transverse wave on a wire: v = sqrt(T / mu), tension in newtons and mass per length
  // in kilograms per metre.
  function speed(tension, massPerLength) {
    return tidy(Math.sqrt(positive(tension, 'قوة الشد') / positive(massPerLength, 'الكتلة لكل متر')));
  }

  // The mass per metre of a wire from its diameter in millimetres and its density in kg/m3.
  function massPerLength(diameterMm, density) {
    var d = positive(diameterMm, 'القطر') * 1e-3;
    var area = Math.PI * (d / 2) * (d / 2);
    return tidy(positive(density, 'الكثافة') * area);
  }

  // The wavelength of the nth harmonic on a string fixed at both ends: 2L / n.
  function wavelength(harmonic, lengthM) {
    return tidy(2 * positive(lengthM, 'طول الوتر') / whole(harmonic, 'رقم التوافقية'));
  }

  // The frequency of the nth harmonic: n v / 2L. The first harmonic is the fundamental.
  function harmonicFrequency(harmonic, lengthM, tension, massPerLengthValue) {
    var n = whole(harmonic, 'رقم التوافقية');
    var L = positive(lengthM, 'طول الوتر');
    return tidy(n * speed(tension, massPerLengthValue) / (2 * L));
  }

  // The fundamental on its own, since it is the one asked for most.
  function fundamental(lengthM, tension, massPerLengthValue) {
    return harmonicFrequency(1, lengthM, tension, massPerLengthValue);
  }

  // The tension a wanted frequency needs: T = mu (2 L f / n)^2.
  function tensionFor(frequencyHz, lengthM, massPerLengthValue, harmonic) {
    var f = positive(frequencyHz, 'التردد');
    var L = positive(lengthM, 'طول الوتر');
    var mu = positive(massPerLengthValue, 'الكتلة لكل متر');
    var n = harmonic === undefined ? 1 : whole(harmonic, 'رقم التوافقية');
    var v = 2 * L * f / n;
    return tidy(mu * v * v);
  }

  // The first five harmonics with their wavelengths and frequencies, for the table on the page.
  function harmonics(lengthM, tension, massPerLengthValue, count) {
    var k = whole(count === undefined ? 5 : count, 'عدد التوافقيات');
    var out = [];
    for (var n = 1; n <= k; n++) {
      out.push({
        n: n,
        wavelength: wavelength(n, lengthM),
        frequency: harmonicFrequency(n, lengthM, tension, massPerLengthValue)
      });
    }
    return out;
  }

  var api = {
    speed: speed,
    massPerLength: massPerLength,
    wavelength: wavelength,
    harmonicFrequency: harmonicFrequency,
    fundamental: fundamental,
    tensionFor: tensionFor,
    harmonics: harmonics
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.StretchedString = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);