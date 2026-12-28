// yer-tutucu
// Ana sayfanın ilk bölümü: sizin bulgunuz. Bu dosyanın tamamı, AI asistanınızın yazdığı kodla değişir (panel/istek.md).
// Dosya bu haliyle dururken ana sayfada bölüm görünmez.
bulgu(async () => {
  const m4 = (await yukle("istasyonlar")).M4;

  const karsilastirma = m4.map(ist => {
    const haftaIci = toplam(ist.s[0]);
    const haftaSonu = toplam(ist.s[1]);
    const dusus = Math.round(((haftaIci - haftaSonu) / haftaIci) * 100);
    return { ad: ist.a, haftaIci, haftaSonu, dusus };
  }).sort((a, b) => b.dusus - a.dusus);

  const enSert = karsilastirma[0];
  const ortDusus = Math.round(ortalama(karsilastirma.map(x => x.dusus)));

  return {
    baslik: "M4'te en sert hafta sonu düşüşü",
    metin: [
      `M4 hattındaki tüm istasyonlarda hafta içi ve hafta sonu karşılaştırıldığında, ortalama düşüş yüzde ${ortDusus} düzeyindeyken en sert düşüş yüzde ${enSert.dusus} ile ${enSert.ad} durağında görülüyor.`,
      `Bu durakta olağan bir hafta içi günü ${okunur(enSert.haftaIci)} olan geçiş, hafta sonu ${okunur(enSert.haftaSonu)} civarına iniyor; hastane ve adliye çevresindeki iş yoğunluğunun hafta sonu azalması olabilir.`,
    ],
    cubuk: {
      etiketler: karsilastirma.map(x => x.ad),
      veri: karsilastirma.map(x => x.dusus),
      birim: "% düşüş",
      renk: karsilastirma.map((x, i) => (i === 0 ? RENK.karayolu : "#c3cbe0")),
      aciklama: [
        ["En sert düşüş", RENK.karayolu],
        ["Diğer M4 durakları", "#c3cbe0"],
      ],
    },
    not: "Ocak-Mart 2024, M4 istasyonlarının hafta içi ve hafta sonu ortalama geçiş farkı (tahmin).",
  };
});
