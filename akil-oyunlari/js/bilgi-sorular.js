// Bil Bakalım soru bankası
// Biçim: kategori | seviye (c: çocuk, y: yetişkin, h: ikisi de) | soru | doğru cevap | yanlış | yanlış | yanlış
// Yanlış şıklar bilerek doğru cevapla aynı türden seçilir (ülke sorusuna ülke, sayı sorusuna sayı...).
window.BILGI = `
C|h|Türkiye'nin başkenti hangisidir?|Ankara|İstanbul|İzmir|Bursa
C|h|Başkenti Bağdat olan komşumuz hangisidir?|Irak|Suriye|İran|Gürcistan
C|y|Başkenti Tiflis olan komşumuz hangisidir?|Gürcistan|Ermenistan|Azerbaycan|Bulgaristan
C|y|Başkenti Erivan olan ülke hangisidir?|Ermenistan|Gürcistan|Azerbaycan|Kazakistan
C|y|Başkenti Sofya olan komşumuz hangisidir?|Bulgaristan|Yunanistan|Romanya|Sırbistan
C|y|Türkiye'nin en yüksek dağı hangisidir?|Ağrı Dağı|Erciyes Dağı|Uludağ|Süphan Dağı
C|y|Türkiye'nin en uzun nehri hangisidir?|Kızılırmak|Fırat|Sakarya|Yeşilırmak
C|y|Türkiye'nin en büyük gölü hangisidir?|Van Gölü|Tuz Gölü|Beyşehir Gölü|Eğirdir Gölü
C|h|İstanbul Boğazı hangi iki denizi birbirine bağlar?|Karadeniz ve Marmara|Ege ve Marmara|Akdeniz ve Ege|Karadeniz ve Ege
C|y|Çanakkale Boğazı hangi iki denizi birbirine bağlar?|Marmara ve Ege|Karadeniz ve Marmara|Akdeniz ve Ege|Karadeniz ve Ege
C|h|Peri bacalarıyla ünlü bölgemiz hangisidir?|Kapadokya|Pamukkale|Uludağ|Göreme Ovası
C|y|Pamukkale travertenleri hangi ilimizdedir?|Denizli|Muğla|Aydın|Antalya
C|y|Nemrut Dağı'ndaki dev heykeller hangi ilimizdedir?|Adıyaman|Malatya|Şanlıurfa|Mardin
C|y|Göbeklitepe hangi ilimizdedir?|Şanlıurfa|Mardin|Diyarbakır|Gaziantep
C|y|Sümela Manastırı hangi ilimizdedir?|Trabzon|Rize|Artvin|Giresun
C|h|Türkiye kaç coğrafi bölgeye ayrılır?|7|5|6|8
C|y|Plaka kodu 34 olan il hangisidir?|İstanbul|İzmir|Kocaeli|Kayseri
C|y|Plaka kodu 35 olan il hangisidir?|İzmir|İstanbul|Manisa|Aydın
C|y|Plaka kodu 06 olan il hangisidir?|Ankara|Antalya|Adana|Amasya
C|y|Dünyanın en büyük okyanusu hangisidir?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu
C|y|Dünyanın en uzun nehri olarak bilinen nehir hangisidir?|Nil|Amazon|Mississippi|Tuna
C|y|Dünyanın en yüksek dağı hangisidir?|Everest|K2|Kilimanjaro|Mont Blanc
C|y|Dünyanın en kalabalık kıtası hangisidir?|Asya|Afrika|Avrupa|Amerika
C|y|Yüz ölçümü en büyük ülke hangisidir?|Rusya|Kanada|Çin|ABD
C|y|Sahra Çölü hangi kıtadadır?|Afrika|Asya|Avustralya|Güney Amerika
C|y|Kanguru hangi ülkenin simgesidir?|Avustralya|Yeni Zelanda|Güney Afrika|Brezilya
C|h|Eyfel Kulesi hangi şehirdedir?|Paris|Londra|Roma|Berlin
C|y|Kolezyum hangi şehirdedir?|Roma|Atina|Paris|Madrid
C|y|Big Ben saat kulesi hangi şehirdedir?|Londra|Paris|Dublin|Amsterdam
C|y|Özgürlük Heykeli hangi şehirdedir?|New York|Washington|Chicago|Los Angeles
C|y|Japonya'nın başkenti hangisidir?|Tokyo|Kyoto|Osaka|Seul
C|y|Kanada'nın başkenti hangisidir?|Ottawa|Toronto|Montreal|Vancouver
C|y|Avustralya'nın başkenti hangisidir?|Kanberra|Sidney|Melbourne|Perth
C|y|Brezilya'nın başkenti hangisidir?|Brasilia|Rio de Janeiro|Sao Paulo|Buenos Aires
C|y|Mısır'ın başkenti hangisidir?|Kahire|İskenderiye|Tunus|Amman
C|y|Azerbaycan'ın başkenti hangisidir?|Bakü|Gence|Taşkent|Tiflis
C|y|Kazakistan'ın başkenti hangisidir?|Astana|Almatı|Bişkek|Taşkent
C|y|Aşağıdakilerden hangisi hem Avrupa'da hem Asya'da toprağı olan bir ilimizdir?|İstanbul|Edirne|Kocaeli|Tekirdağ
C|y|Hangi ilimiz Doğu Karadeniz'de çay üretimiyle ünlüdür?|Rize|Ordu|Samsun|Sinop
C|c|Penguenler en çok hangi kıtada yaşar?|Antarktika|Afrika|Avrupa|Asya
C|c|Dünyamızda kaç kıta vardır?|7|5|6|9

T|h|Türkiye Cumhuriyeti hangi yıl kuruldu?|1923|1919|1920|1938
T|h|Türkiye Cumhuriyeti'nin ilk cumhurbaşkanı kimdir?|Mustafa Kemal Atatürk|İsmet İnönü|Celal Bayar|Fevzi Çakmak
T|y|Türkiye Cumhuriyeti'nin ikinci cumhurbaşkanı kimdir?|İsmet İnönü|Celal Bayar|Cemal Gürsel|Kazım Karabekir
T|y|Atatürk Samsun'a hangi yıl çıktı?|1919|1918|1920|1923
T|y|TBMM hangi tarihte açıldı?|23 Nisan 1920|29 Ekim 1923|19 Mayıs 1919|30 Ağustos 1922
T|y|İstanbul hangi yıl fethedildi?|1453|1071|1299|1517
T|y|İstanbul'u fetheden padişah kimdir?|Fatih Sultan Mehmet|Kanuni Sultan Süleyman|Yavuz Sultan Selim|II. Murat
T|y|Malazgirt Savaşı hangi yıl yapıldı?|1071|1453|1176|1299
T|y|Osmanlı Devleti'nin kurucusu kimdir?|Osman Bey|Orhan Bey|Ertuğrul Gazi|I. Murat
T|y|Osmanlı Devleti'nin en uzun süre tahtta kalan padişahı kimdir?|Kanuni Sultan Süleyman|Fatih Sultan Mehmet|II. Abdülhamit|IV. Murat
T|y|Malazgirt Savaşı'nı kazanan Selçuklu sultanı kimdir?|Alparslan|Tuğrul Bey|Melikşah|II. Kılıçarslan
T|y|Kurtuluş Savaşı'nın son büyük meydan muharebesi hangisidir?|Büyük Taarruz|Sakarya Meydan Muharebesi|I. İnönü Muharebesi|Çanakkale Savaşı
T|y|Cumhuriyet Bayramı hangi gün kutlanır?|29 Ekim|23 Nisan|19 Mayıs|30 Ağustos
T|h|Ulusal Egemenlik ve Çocuk Bayramı hangi gün kutlanır?|23 Nisan|29 Ekim|19 Mayıs|30 Ağustos
T|y|Zafer Bayramı hangi gün kutlanır?|30 Ağustos|29 Ekim|19 Mayıs|23 Nisan
T|y|Harf Devrimi hangi yıl yapıldı?|1928|1923|1934|1925
T|y|Türk kadınına seçme ve seçilme hakkı hangi yıl tanındı?|1934|1923|1928|1946
T|y|Soyadı Kanunu hangi yıl çıkarıldı?|1934|1928|1923|1938
T|y|İstiklal Marşı'nın şairi kimdir?|Mehmet Akif Ersoy|Namık Kemal|Ziya Gökalp|Tevfik Fikret
T|y|Çanakkale Savaşı hangi yıl yaşandı?|1915|1918|1912|1922
T|y|Mısır piramitleri hangi uygarlığa aittir?|Eski Mısır|Sümerler|Hititler|Romalılar
T|y|Yazıyı ilk kullanan uygarlık olarak bilinen hangisidir?|Sümerler|Hititler|Urartular|Frigler
T|y|Kâğıdı ilk icat eden uygarlık hangisidir?|Çin|Mısır|Yunan|Roma
T|y|Amerika kıtasına 1492'de ulaşan denizci kimdir?|Kristof Kolomb|Macellan|Vasco da Gama|Piri Reis
T|y|Ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?|Piri Reis|Barbaros Hayrettin|Turgut Reis|Seydi Ali Reis
T|y|Hititlerin başkenti hangisidir?|Hattuşa|Gordion|Efes|Truva
T|y|Ayasofya hangi imparatorluk döneminde yapıldı?|Bizans|Osmanlı|Selçuklu|Roma Cumhuriyeti
T|y|Topkapı Sarayı hangi şehirdedir?|İstanbul|Bursa|Edirne|Konya
T|y|Selimiye Camii'nin mimarı kimdir?|Mimar Sinan|Mimar Kemaleddin|Sedefkâr Mehmet Ağa|Davut Ağa

B|h|Suyun kimyasal formülü nedir?|H₂O|CO₂|O₂|NaCl
B|y|Oda sıcaklığında sıvı hâlde bulunan metal hangisidir?|Cıva|Kurşun|Alüminyum|Bakır
B|y|Sofra tuzunun kimyasal adı nedir?|Sodyum klorür|Kalsiyum karbonat|Potasyum nitrat|Sodyum bikarbonat
B|y|Altının kimyasal sembolü nedir?|Au|Ag|Al|Fe
B|y|Demirin kimyasal sembolü nedir?|Fe|De|Ir|Pb
B|y|Bitkiler fotosentezde havadan hangi gazı alır?|Karbondioksit|Oksijen|Azot|Hidrojen
B|y|Havada en çok bulunan gaz hangisidir?|Azot|Oksijen|Karbondioksit|Argon
B|h|Güneş'e en yakın gezegen hangisidir?|Merkür|Venüs|Mars|Dünya
B|h|Güneş Sistemi'nin en büyük gezegeni hangisidir?|Jüpiter|Satürn|Neptün|Uranüs
B|h|"Kızıl gezegen" olarak bilinen gezegen hangisidir?|Mars|Venüs|Jüpiter|Merkür
B|y|Belirgin halkalarıyla bilinen gezegen hangisidir?|Satürn|Mars|Merkür|Venüs
B|y|Işık hızı yaklaşık saniyede kaç kilometredir?|300.000|30.000|3.000|3.000.000
B|y|Suyun deniz seviyesinde kaynama noktası kaç derecedir?|100 °C|90 °C|80 °C|120 °C
B|y|Yerçekimi kanununu ortaya koyan bilim insanı kimdir?|Isaac Newton|Albert Einstein|Galileo Galilei|Nikola Tesla
B|y|Görelilik kuramını geliştiren bilim insanı kimdir?|Albert Einstein|Isaac Newton|Stephen Hawking|Marie Curie
B|y|Penisilini bulan bilim insanı kimdir?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner
B|y|İki kez Nobel ödülü kazanan ilk kadın bilim insanı kimdir?|Marie Curie|Ada Lovelace|Rosalind Franklin|Florence Nightingale
B|y|Nobel Kimya Ödülü alan Türk bilim insanı kimdir?|Aziz Sancar|Cahit Arf|Gazi Yaşargil|Feza Gürsey
B|y|İnsan vücudundaki en büyük organ hangisidir?|Deri|Karaciğer|Akciğer|Beyin
B|y|Bir yetişkin insanda kaç kemik bulunur?|206|186|226|306
B|y|Kanı vücuda pompalayan organın kaç odacığı vardır?|4|2|3|6
B|h|Elektrik akımını iyi ileten madde hangisidir?|Bakır|Tahta|Plastik|Cam
B|y|Ses hangi ortamda yayılamaz?|Boşluk|Su|Hava|Demir
B|y|Gökkuşağında kaç renk vardır?|7|5|6|8
B|y|Ay'a ayak basan ilk insan kimdir?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin|Michael Collins
B|y|Uzaya giden ilk insan kimdir?|Yuri Gagarin|Neil Armstrong|John Glenn|Valentina Tereşkova
B|y|Telefonu icat ettiği kabul edilen mucit kimdir?|Graham Bell|Thomas Edison|Nikola Tesla|Guglielmo Marconi
B|c|Dünya kendi etrafındaki dönüşünü yaklaşık ne kadar sürede tamamlar?|1 gün|1 hafta|1 ay|1 yıl
B|c|Dünya Güneş'in etrafındaki dönüşünü ne kadar sürede tamamlar?|1 yıl|1 ay|1 gün|10 yıl
B|c|Su donunca neye dönüşür?|Buz|Buhar|Bulut|Kar
B|c|Mıknatıs hangisini çeker?|Demir çivi|Tahta kaşık|Kâğıt|Plastik top
B|c|Bitkiler büyümek için en çok neye ihtiyaç duyar?|Güneş ışığı ve su|Süt ve ekmek|Kum ve taş|Karanlık ve rüzgâr
B|c|Gece gökyüzünde parlayan ve Dünya'nın uydusu olan gök cismi hangisidir?|Ay|Güneş|Mars|Kutup Yıldızı

D|c|Hangisi bir memelidir?|Yunus|Köpekbalığı|Ahtapot|Kalamar
D|y|Hangisi bir memeli değildir?|Penguen|Yarasa|Balina|Yunus
D|y|Dünyanın en büyük hayvanı hangisidir?|Mavi balina|Afrika fili|Zürafa|Beyaz köpekbalığı
D|h|Karada yaşayan en hızlı hayvan hangisidir?|Çita|Aslan|At|Ceylan
D|h|Boyu en uzun hayvan hangisidir?|Zürafa|Fil|Deve|Gergedan
D|c|Bal yapan böcek hangisidir?|Arı|Kelebek|Karınca|Uğur böceği
D|c|Hangi hayvan kış uykusuna yatar?|Ayı|At|İnek|Kartal
D|c|Kurbağa yavrusuna ne ad verilir?|İribaş|Kuzu|Civciv|Buzağı
D|c|İnek yavrusuna ne ad verilir?|Buzağı|Kuzu|Oğlak|Tay
D|c|Atın yavrusuna ne ad verilir?|Tay|Buzağı|Sıpa|Kuzu
D|c|Keçi yavrusuna ne ad verilir?|Oğlak|Kuzu|Tay|Buzağı
D|c|Hangisi sürüngendir?|Kaplumbağa|Kurbağa|Penguen|Yunus
D|y|Kurbağa hangi hayvan grubundadır?|İki yaşamlılar|Sürüngenler|Memeliler|Balıklar
D|c|Ahtapotun kaç kolu vardır?|8|6|10|4
D|c|Örümceğin kaç bacağı vardır?|8|6|10|4
D|c|Böceklerin kaç bacağı vardır?|6|4|8|10
D|y|Türkiye'nin millî çiçeği kabul edilen çiçek hangisidir?|Lale|Gül|Papatya|Menekşe
D|y|Kelebek yumurtadan çıkınca önce neye dönüşür?|Tırtıl|Pupa|Larva kurdu|İribaş
D|c|Hangisi gece avlanan bir kuştur?|Baykuş|Serçe|Güvercin|Kırlangıç
D|c|Hangisi uçamayan bir kuştur?|Devekuşu|Kartal|Leylek|Martı
D|y|Van kedisinin en bilinen özelliği nedir?|Gözlerinin farklı renkte olması|Kuyruğunun olmaması|Tüysüz olması|Kulaklarının kıvrık olması
D|y|Kangal köpeği adını hangi ilimizdeki bir ilçeden alır?|Sivas|Kars|Erzurum|Malatya
D|c|Zebranın derisi nasıldır?|Siyah beyaz çizgili|Benekli|Kahverengi düz|Gri pullu
D|y|Bukalemunun en bilinen özelliği nedir?|Renk değiştirmesi|Uçabilmesi|Zehir tükürmesi|Kış uykusuna yatmaması
D|y|Hangi hayvan yumurtlayan bir memelidir?|Ornitorenk|Kanguru|Koala|Kirpi
D|c|Pandaların en sevdiği yiyecek hangisidir?|Bambu|Muz|Balık|Havuç

S|h|Bir futbol takımı sahada kaç oyuncuyla başlar?|11|10|9|12
S|y|Bir basketbol takımı sahada kaç oyuncuyla oynar?|5|6|7|4
S|y|Bir voleybol takımı sahada kaç oyuncuyla oynar?|6|5|7|8
S|y|Olimpiyat halkaları kaç tanedir?|5|4|6|7
S|y|Modern olimpiyatlar ilk kez hangi şehirde yapıldı?|Atina|Paris|Londra|Roma
S|y|Türkiye'nin ulusal güreş türü olarak bilinen, Kırkpınar'da yapılan güreş hangisidir?|Yağlı güreş|Serbest güreş|Grekoromen|Sumo
S|y|Kırkpınar Yağlı Güreşleri hangi ilimizde yapılır?|Edirne|Kırklareli|Tekirdağ|Bursa
S|y|Tenis maçlarında sıfır puana ne denir?|Love|Deuce|Ace|Set
S|y|Satrançta yalnızca çapraz hareket eden taş hangisidir?|Fil|Kale|At|Vezir
S|y|Satrançta "L" biçiminde hareket eden taş hangisidir?|At|Fil|Kale|Piyon
S|y|Bir maraton koşusu yaklaşık kaç kilometredir?|42|21|50|35
S|y|Türkiye Kadın Millî Voleybol Takımı'nın lakabı nedir?|Filenin Sultanları|Ay-Yıldızlılar|12 Dev Adam|Filenin Efeleri
S|y|Türkiye Erkek Millî Basketbol Takımı'nın lakabı nedir?|12 Dev Adam|Filenin Efeleri|Ay-Yıldızlılar|Bozkurtlar
S|y|Hangi sporda "smaç" vuruşu yapılmaz?|Golf|Voleybol|Basketbol|Badminton
S|c|Hangi sporda raket kullanılır?|Tenis|Futbol|Yüzme|Basketbol
S|c|Hangi spor suda yapılır?|Yüzme|Kayak|Bisiklet|Okçuluk
S|c|Futbolda kaleyi koruyan oyuncuya ne denir?|Kaleci|Forvet|Hakem|Defans
S|y|Futbolda bir oyuncunun tek maçta attığı üç gole ne ad verilir?|Hat-trick|Ofsayt|Korner|Frikik
S|y|Kayak sporu hangi mevsimde yapılır?|Kış|Yaz|İlkbahar|Sonbahar

E|y|"Çalıkuşu" romanının yazarı kimdir?|Reşat Nuri Güntekin|Halide Edib Adıvar|Sabahattin Ali|Yakup Kadri Karaosmanoğlu
E|y|"Kuyucaklı Yusuf" romanının yazarı kimdir?|Sabahattin Ali|Orhan Kemal|Yaşar Kemal|Kemal Tahir
E|y|"İnce Memed" romanının yazarı kimdir?|Yaşar Kemal|Orhan Pamuk|Fakir Baykurt|Sait Faik Abasıyanık
E|y|Nobel Edebiyat Ödülü alan Türk yazar kimdir?|Orhan Pamuk|Yaşar Kemal|Nazım Hikmet|Elif Şafak
E|y|"Saatleri Ayarlama Enstitüsü" romanının yazarı kimdir?|Ahmet Hamdi Tanpınar|Peyami Safa|Oğuz Atay|Attilâ İlhan
E|y|"Tutunamayanlar" romanının yazarı kimdir?|Oğuz Atay|Yusuf Atılgan|Bilge Karasu|Ahmet Hamdi Tanpınar
E|y|"Sefiller" romanının yazarı kimdir?|Victor Hugo|Charles Dickens|Lev Tolstoy|Alexandre Dumas
E|y|"Savaş ve Barış" romanının yazarı kimdir?|Lev Tolstoy|Fyodor Dostoyevski|Anton Çehov|Maksim Gorki
E|y|"Suç ve Ceza" romanının yazarı kimdir?|Fyodor Dostoyevski|Lev Tolstoy|Ivan Turgenyev|Nikolay Gogol
E|y|"Don Kişot" romanının yazarı kimdir?|Miguel de Cervantes|William Shakespeare|Dante Alighieri|Moliere
E|y|"Romeo ve Juliet" oyununun yazarı kimdir?|William Shakespeare|Moliere|Victor Hugo|Goethe
E|y|"Mona Lisa" tablosunun ressamı kimdir?|Leonardo da Vinci|Michelangelo|Rafael|Rembrandt
E|y|"Yıldızlı Gece" tablosunun ressamı kimdir?|Vincent van Gogh|Claude Monet|Pablo Picasso|Salvador Dali
E|y|"Kaplumbağa Terbiyecisi" tablosunun ressamı kimdir?|Osman Hamdi Bey|Şeker Ahmet Paşa|İbrahim Çallı|Fikret Mualla
E|y|Nasreddin Hoca'nın türbesi hangi ilçemizdedir?|Akşehir|Sivrihisar|Hortu|Ilgın
E|y|"Memleketimden İnsan Manzaraları" kimin eseridir?|Nazım Hikmet|Orhan Veli|Cemal Süreya|Can Yücel
E|y|"İstanbul'u dinliyorum, gözlerim kapalı" dizesi hangi şaire aittir?|Orhan Veli Kanık|Nazım Hikmet|Ahmet Haşim|Yahya Kemal
E|y|Dede Korkut hikâyeleri hangi türdedir?|Destan ve halk hikâyesi|Roman|Tiyatro|Deneme
E|y|Karagöz oyununda Karagöz'ün karşısındaki diğer ana karakter kimdir?|Hacivat|Pişekâr|Kavuklu|Tuzsuz Deli Bekir
E|c|Pinokyo'nun yalan söyleyince uzayan neresidir?|Burnu|Kulakları|Saçları|Kolları
E|c|Kırmızı Başlıklı Kız masalında kız kimin evine gider?|Büyükannesinin|Arkadaşının|Öğretmeninin|Teyzesinin
E|c|Keloğlan hangi tür hikâyelerin kahramanıdır?|Masal|Şiir|Gazete haberi|Bilmece
E|c|Ressamlar boyalarını karıştırmak için ne kullanır?|Palet|Tencere|Kepçe|Huni

Y|h|Mantı en çok hangi ilimizle özdeşleşmiştir?|Kayseri|Adana|Bursa|Trabzon
Y|y|İskender kebap hangi ilimizle özdeşleşmiştir?|Bursa|Adana|Gaziantep|Kayseri
Y|y|Baklavasıyla ünlü, coğrafi işaretli ilimiz hangisidir?|Gaziantep|Kahramanmaraş|Erzurum|Hatay
Y|y|Dövme dondurmasıyla ünlü ilimiz hangisidir?|Kahramanmaraş|Gaziantep|Malatya|Afyonkarahisar
Y|y|Kayısısıyla ünlü ilimiz hangisidir?|Malatya|Amasya|Isparta|Rize
Y|y|Fındık üretiminde öne çıkan ilimiz hangisidir?|Ordu|Konya|Edirne|Van
Y|y|Künefe en çok hangi ilimizle bilinir?|Hatay|Bursa|Trabzon|Kayseri
Y|y|Cağ kebabı hangi ilimizle özdeşleşmiştir?|Erzurum|Adana|Bursa|Tokat
Y|y|Hamsi ile pirincin fırında birlikte pişirildiği Karadeniz yemeği hangisidir?|Hamsili pilav|Perde pilavı|Kuymak|Mıhlama
Y|y|Türk kahvesini pişirmek için kullanılan kaba ne ad verilir?|Cezve|Semaver|Demlik|Güğüm
Y|y|Ayranın ana malzemesi hangisidir?|Yoğurt|Süt|Peynir|Kefir
Y|y|Pekmez çoğunlukla neyin şırasından yapılır?|Üzüm|Elma|Portakal|Domates
Y|y|Tarhana çorbasının ana malzemelerinden biri hangisidir?|Yoğurt|Pirinç|Mercimek|Patates
Y|y|İtalyan mutfağının dünyaca ünlü yassı hamur yemeği hangisidir?|Pizza|Suşi|Taco|Paella
Y|y|Suşi hangi ülkenin mutfağına aittir?|Japonya|Çin|Kore|Tayland
Y|c|Hangisi bir meyvedir?|Elma|Havuç|Patates|Ispanak
Y|c|Hangisi bir sebzedir?|Havuç|Muz|Çilek|Kiraz
Y|c|Hangisi sütten yapılır?|Peynir|Ekmek|Bal|Reçel
Y|c|Patlamış mısır neyin tanesinden yapılır?|Mısır|Buğday|Pirinç|Fasulye
Y|c|Hangisi kırmızı renkli bir meyvedir?|Çilek|Muz|Limon|Armut
Y|c|Ekmek hangi tahılın unundan yapılır?|Buğday|Mercimek|Nohut|Fasulye

G|h|Bir yılda kaç ay vardır?|12|10|11|13
G|c|Bir haftada kaç gün vardır?|7|5|6|8
G|c|Bir saatte kaç dakika vardır?|60|100|30|50
G|c|Bir günde kaç saat vardır?|24|12|20|30
G|h|Türk alfabesinde kaç harf vardır?|29|28|26|30
G|y|Türk bayrağındaki hilalin yanındaki şekil nedir?|Beş köşeli yıldız|Altı köşeli yıldız|Güneş|İkinci bir hilal
G|y|Türkiye'nin para birimi hangisidir?|Türk lirası|Avro|Dinar|Manat
G|y|Japonya'nın para birimi hangisidir?|Yen|Yuan|Won|Rupi
G|y|İngiltere'nin para birimi hangisidir?|Sterlin|Avro|Dolar|Frank
G|y|Bir asır kaç yıldır?|100|10|50|1000
G|y|Roma rakamıyla "X" kaçtır?|10|5|50|100
G|y|Roma rakamıyla "L" kaçtır?|50|100|500|1000
G|y|Satranç tahtasında kaç kare vardır?|64|48|81|100
G|y|Hangi ay 4 yılda bir 29 gün çeker?|Şubat|Mart|Nisan|Ocak
G|y|Kızılay'ın amblemindeki şekil nedir?|Hilal|Haç|Yıldız|Kalp
G|y|Mors alfabesi hangi iki işaretle yazılır?|Nokta ve çizgi|Daire ve kare|Artı ve eksi|Yıldız ve ünlem
G|c|Trafik ışığında "dur" anlamına gelen renk hangisidir?|Kırmızı|Yeşil|Sarı|Mavi
G|c|Gökkuşağında olmayan renk hangisidir?|Siyah|Kırmızı|Mavi|Mor
G|c|Bir üçgenin kaç kenarı vardır?|3|4|5|6
G|c|Karenin kaç köşesi vardır?|4|3|5|6
G|c|Yangın ihbarı için hangi numara aranır?|112|155|156|182

H|c|Dişlerimizi neyle fırçalarız?|Diş macunu ve fırça|Sabun ve sünger|Tarak ve ayna|Havlu ve su
H|c|Yağmurda ıslanmamak için ne kullanırız?|Şemsiye|Gözlük|Eldiven|Şapka
H|c|Mektubu göndermek için zarfın üzerine ne yapıştırırız?|Pul|Etiket|Fotoğraf|Bant
H|c|Saçımızı neyle tararız?|Tarak|Kaşık|Makas|Fırça kalem
H|c|Kışın elimizi üşütmemek için ne giyeriz?|Eldiven|Çorap|Kemer|Kravat
H|c|Ekmek almak için gittiğimiz yer neresidir?|Fırın|Eczane|Kırtasiye|Berber
H|c|İlaç aldığımız yer neresidir?|Eczane|Fırın|Manav|Kasap
H|c|Okulda yazdığımızı silmek için ne kullanırız?|Silgi|Cetvel|Makas|Yapıştırıcı
H|c|Meyve ve sebze satılan dükkâna ne ad verilir?|Manav|Kasap|Fırın|Nalbur
H|y|Bir kitabın sonunda yer alan, yararlanılan kaynakları gösteren bölüme ne denir?|Kaynakça|Önsöz|İçindekiler|Sunuş
H|y|Bankamatik kartının şifresi genellikle kaç hanelidir?|4|2|8|12
H|y|Türkiye'de acil durumlar için tek numara hangisidir?|112|155|110|911

M|y|İstiklal Marşı'nın bestecisi kimdir?|Osman Zeki Üngör|Itri|Dede Efendi|Cemal Reşit Rey
M|y|"Dört Mevsim" eserinin bestecisi kimdir?|Antonio Vivaldi|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Frederic Chopin
M|y|"Ay Işığı Sonatı" hangi bestecinin eseridir?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Franz Schubert|Joseph Haydn
M|y|Mevlevi müziğinin kamıştan yapılan üflemeli çalgısı hangisidir?|Ney|Zurna|Kaval|Mey
M|y|Hangisi yaylı bir çalgıdır?|Kemençe|Ud|Kanun|Bağlama
M|y|Hangisi vurmalı bir çalgıdır?|Darbuka|Ney|Klarnet|Kanun
M|y|Hangisi nefesli bir çalgıdır?|Klarnet|Keman|Piyano|Arp
M|y|"Uzun İnce Bir Yoldayım" türküsünün sahibi kimdir?|Âşık Veysel|Neşet Ertaş|Pir Sultan Abdal|Karacaoğlan
M|y|Nota dizisinde "re"den sonra hangi nota gelir?|Mi|Fa|Do|Sol
M|y|Orkestrayı yöneten kişiye ne ad verilir?|Şef|Solist|Besteci|Korist
M|y|Osmanlı askerî bandosuna ne ad verilir?|Mehter|Fasıl|Koro|Saz heyeti
M|c|Hangisi telli bir çalgıdır?|Gitar|Davul|Flüt|Tef
M|c|Piyanonun tuşları hangi renklerdedir?|Siyah ve beyaz|Kırmızı ve mavi|Sarı ve yeşil|Mor ve turuncu
M|c|Bebekleri uyutmak için söylenen şarkıya ne denir?|Ninni|Marş|Türkü|Tekerleme

V|y|Kalp kaç odacıktan oluşur?|4|2|3|5
V|y|Hangi organ kanı süzerek idrar üretir?|Böbrek|Karaciğer|Dalak|Pankreas
V|y|Kan şekerini düzenleyen insülin hangi organda üretilir?|Pankreas|Böbrek|Mide|Dalak
V|y|Hangi vitamin güneş ışığıyla deride üretilir?|D vitamini|C vitamini|A vitamini|B12 vitamini
V|y|Portakal ve limon hangi vitaminden zengindir?|C vitamini|D vitamini|K vitamini|B12 vitamini
V|y|Kandaki oksijeni taşıyan hücreler hangileridir?|Alyuvarlar|Akyuvarlar|Kan pulcukları|Sinir hücreleri
V|y|Vücudumuzdaki en uzun kemik hangisidir?|Uyluk kemiği|Kaval kemiği|Kol kemiği|Omurga
V|y|Hangi organ safra üretir?|Karaciğer|Mide|Böbrek|Kalp
V|c|Hangi organımızla duyarız?|Kulak|Göz|Burun|Dil
V|c|Hangi organımızla koku alırız?|Burun|Kulak|Göz|El
V|c|Dişlerimizi günde en az kaç kez fırçalamalıyız?|2|1|5|10
V|c|Ateşimizi ölçmek için ne kullanırız?|Termometre|Cetvel|Terazi|Pusula

A|y|"Damlaya damlaya ... olur" atasözünde boşluğa ne gelir?|Göl|Deniz|Irmak|Nehir
A|y|"Ağaç yaşken ..." atasözü nasıl tamamlanır?|eğilir|kesilir|büyür|kurur
A|y|"Bugünün işini ... bırakma" atasözünde boşluğa ne gelir?|yarına|akşama|sonraya|haftaya
A|y|"Dost ... günde belli olur" atasözünde boşluğa ne gelir?|kara|zor|uzun|bayram
A|y|"Etekleri zil çalmak" deyimi ne anlama gelir?|Çok sevinmek|Çok korkmak|Çok yorulmak|Çok kızmak
A|y|"Ağzı kulaklarına varmak" deyimi ne anlama gelir?|Çok sevinmek|Çok bağırmak|Çok yemek yemek|Çok şaşırmak
A|y|"Kulak asmamak" deyimi ne anlama gelir?|Önemsememek|İyi duymamak|Dikkatle dinlemek|Kulağı ağrımak
A|y|"Pireyi deve yapmak" deyimi ne anlama gelir?|Küçük şeyi büyütmek|Hayvan beslemek|Çok çalışmak|Bir şeyi küçümsemek
A|y|"Göz boyamak" deyimi ne anlama gelir?|Aldatıcı bir görüntü vermek|Makyaj yapmak|Resim yapmak|Uykusuz kalmak
A|y|"Dili tutulmak" deyimi ne anlama gelir?|Şaşkınlıktan konuşamamak|Dilini ısırmak|Çok konuşmak|Yabancı dil öğrenmek
A|y|"Ateş olmayan yerden ... çıkmaz" atasözünde boşluğa ne gelir?|duman|kıvılcım|alev|kül
A|y|"Sakla samanı, gelir ..." atasözünde boşluğa ne gelir?|zamanı|kışı|yazı|harmanı
A|y|"Gülü seven ... katlanır" atasözünde boşluğa ne gelir?|dikenine|kokusuna|rengine|bahçesine

N|y|Elektrik ampulünü geliştirerek yaygınlaştıran mucit kimdir?|Thomas Edison|Nikola Tesla|Graham Bell|James Watt
N|y|Buhar makinesini geliştiren mucit olarak bilinen kimdir?|James Watt|Thomas Edison|Wright Kardeşler|Henry Ford
N|y|İlk motorlu uçağı uçuran kardeşler kimlerdir?|Wright Kardeşler|Lumiere Kardeşler|Grimm Kardeşler|Montgolfier Kardeşler
N|y|Matbaayı geliştiren kişi olarak bilinen kimdir?|Johannes Gutenberg|Leonardo da Vinci|Isaac Newton|Galileo Galilei
N|y|Bilgisayarda "CPU" hangi parçanın kısaltmasıdır?|İşlemci|Bellek|Ekran kartı|Sabit disk
N|y|Hangisi bir giriş birimidir?|Klavye|Monitör|Hoparlör|Yazıcı
N|y|Hangisi bir çıkış birimidir?|Yazıcı|Klavye|Fare|Mikrofon
N|y|Bir megabayt yaklaşık kaç kilobayttır?|1000|100|10|10.000
N|y|"www" kısaltması neyin ilk harflerinden oluşur?|World Wide Web|World Wide Wireless|Web World Wide|Wide Web Window
N|y|Türkiye'nin ilk yerli otomobili kabul edilen 1961 yapımı araç hangisidir?|Devrim|Anadol|Murat|Togg
N|y|Telsiz telgrafın (radyonun) öncüsü sayılan mucit kimdir?|Guglielmo Marconi|Graham Bell|Thomas Edison|Samuel Morse
N|c|Uzaktaki yıldızları incelemek için ne kullanılır?|Teleskop|Mikroskop|Büyüteç|Periskop
N|c|Çok küçük canlıları görmek için ne kullanılır?|Mikroskop|Teleskop|Dürbün|Ayna
N|c|Yönümüzü bulmak için hangi alet kullanılır?|Pusula|Termometre|Terazi|Saat
`;
