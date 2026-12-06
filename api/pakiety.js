// Ceny pakietów partnerskich: wydawane tylko z poprawnym kluczem w adresie (?k=...).
// Klucze i kwoty są w zmiennych środowiskowych projektu Vercel, nie w repozytorium.
module.exports = (req, res) => {
  const k = String((req.query && req.query.k) || '').toLowerCase().trim().slice(0, 60);
  const keys = (process.env.PAKIETY_KEYS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (!k || !keys.includes(k)) {
    console.log('pakiety: brak lub zły klucz', JSON.stringify(k));
    return res.status(200).json({ ok: false });
  }
  let prices = {};
  try { prices = JSON.parse(process.env.PAKIETY_PRICES || '{}'); } catch (e) {}
  console.log('pakiety: otwarcie z kluczem', k);
  res.status(200).json({ ok: true, prices });
};
