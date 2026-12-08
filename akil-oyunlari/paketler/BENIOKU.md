# Soru paketleri

Uygulama açılışta (en fazla 6 saatte bir) bu klasördeki `manifest.json` dosyasına bakar. Yeni paket varsa indirir ve telefona kaydeder. Yeni sorular uygulama bir sonraki açılışında oyunlara girer. İndirilen paketler internetsiz de kullanılır.

Adres: `https://raw.githubusercontent.com/melihbr/projelerim/main/akil-oyunlari/paketler/`. Bu yüzden paketler **main dalına** gönderildiğinde yayına girer.

## Yeni paket eklemek

1. Bu klasöre yeni bir dosya ekle, ör. `2027-01-uzay.json`:

```json
{
  "id": "2027-01-uzay",
  "ad": "Uzay paketi",
  "sorular": ["B|A|Dünya'nın tek doğal uydusu|AY"],
  "bilgi":   ["B|y|Güneş'e en yakın gezegen hangisidir?|Merkür|Venüs|Mars|Dünya"]
}
```

2. `manifest.json` dosyasında `surum` sayısını bir artır ve paketi listeye ekle:

```json
{
  "surum": 2,
  "paketler": [
    {"id": "2026-12-kis", "ad": "Kış paketi", "dosya": "2026-12-kis.json"},
    {"id": "2027-01-uzay", "ad": "Uzay paketi", "dosya": "2027-01-uzay.json"}
  ]
}
```

Bir paketin `id`'si bir kez yayımlandıktan sonra değiştirilmemeli: telefon o kimlikle indirdiğini hatırlar.

## Satır biçimleri

- **Passaparola** (`sorular`): `kategori|harf|soru|cevap`. Birden çok kabul edilen cevap `/` ile ayrılır. Cevap o harfle başlamıyorsa harfi içermelidir.
- **Bil Bakalım** (`bilgi`): `kategori|seviye|soru|doğru|yanlış|yanlış|yanlış`. Seviye: `c` çocuk, `y` yetişkin, `h` ikisi de. Yanlış şıklar doğru cevapla aynı türden olmalı.

Kategoriler: H günlük hayat, G genel kültür, C coğrafya, T tarih, B bilim, S spor, E sanat ve edebiyat, Y yemek, D doğa ve hayvanlar, M müzik, V vücut ve sağlık, A atasözü ve deyimler, N teknoloji ve icatlar (Passaparola'da ayrıca P meslekler, L kelime bilgisi).

## Haftanın temasını elle seçmek (isteğe bağlı)

Tema normalde her hafta kendiliğinden değişir. Belirli bir hafta için elle seçmek istersen `manifest.json`'a ekle:

```json
"tema": {"hafta": 2919, "k": "M", "ad": "Müzik", "aciklama": "Yılbaşı haftası: şarkılar ve çalgılar"}
```

`hafta` numarası uygulamanın Profil ekranındaki "Haftanın teması" kartında görünür.
