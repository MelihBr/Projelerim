/**
 * Ödüllü reklam (rewarded ad) için yer tutucu.
 *
 * TODO: Reklam SDK'sı (ör. Google AdMob) bağlanınca burası gerçek videoyu gösterecek ve
 * yalnızca video sonuna kadar izlenirse `true` dönecek. Şimdilik geliştirme sırasında
 * akışı denemek için kısa bir beklemeden sonra ödülü veriyor.
 */
export async function reklamIzle(): Promise<boolean> {
  await new Promise((r) => setTimeout(r, 1200));
  return true;
}
