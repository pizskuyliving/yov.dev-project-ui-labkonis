const PENDUKUNG = /lampiran|suplemen/i;

/**
 * Kredensial publik hanya dua: akreditasi KAN dan registrasi KLHK.
 * Lampiran serta suplemen KAN digabung sebagai dokumen pendukung kartu KAN.
 */
export const pilihKredensial = (sertifikat = []) => {
    const kan = sertifikat.find((s) => s.jenis === 'KAN' && !PENDUKUNG.test(s.nama));
    const klhk = sertifikat.find((s) => s.jenis === 'KLHK');
    const pendukung = sertifikat.filter((s) => PENDUKUNG.test(s.nama));

    return [kan ? {...kan, pendukung} : null, klhk].filter(Boolean);
};
