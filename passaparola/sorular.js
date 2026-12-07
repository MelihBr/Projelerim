// Passaparola soru bankası
// Biçim: kategori | harf | soru | cevap (birden fazla kabul edilen cevap "/" ile ayrılır)
// Kategoriler: G genel kültür, C coğrafya, T tarih, B bilim, S spor, E sanat ve edebiyat, Y yemek, D doğa ve hayvanlar
// Cevap harfle başlamıyorsa oyun "harfini içerir" diye gösterir.
window.SORULAR = `
C|A|Türkiye'nin başkenti|ANKARA
C|A|Akdeniz kıyısında, turizmiyle ünlü, plaka kodu 07 olan il|ANTALYA
C|A|Kanguru ve koalanın anavatanı olan kıta ülkesi|AVUSTRALYA
C|A|Güney Amerika'nın batısı boyunca uzanan, dünyanın en uzun sıradağları|AND/AND DAĞLARI
C|A|Başkenti Berlin olan ülke|ALMANYA
T|A|Türkiye Cumhuriyeti'nin kurucusu|ATATÜRK
T|A|1071'de Malazgirt Savaşı'nı kazanan Selçuklu sultanı|ALPARSLAN
B|A|Dünya'nın tek doğal uydusu|AY
B|A|Kanı kalpten vücuda taşıyan damar|ATARDAMAR
S|A|Koşu, atlama ve atma dallarından oluşan spor|ATLETİZM
E|A|Masallarda "Açıl susam açıl" diyerek mağaraya giren kahraman|ALİ BABA
Y|A|Acılı kıyma kebabıyla ünlü güney ilimiz|ADANA
Y|A|Muharrem ayında pişirilip komşulara dağıtılan, tahıllı ve kuru meyveli tatlı|AŞURE
D|A|Bal yapan böcek|ARI
D|A|Kış uykusuna yatan, bal seven iri memeli|AYI
D|A|Sekiz kollu deniz canlısı|AHTAPOT
D|A|Gövdesi, dalları ve yaprakları olan uzun ömürlü bitki|AĞAÇ
G|A|Temmuz'dan sonra gelen ay|AĞUSTOS
G|A|Yılın son ayı|ARALIK

C|B|Osmanlı Devleti'nin ilk başkenti olan, Uludağ'ın eteklerindeki il|BURSA
C|B|Almanya'nın başkenti|BERLİN
C|B|Güney Amerika'nın yüzölçümü en büyük ülkesi|BREZİLYA
T|B|Mustafa Kemal'in 19 Mayıs 1919'da Samsun'a çıktığı gemi|BANDIRMA
B|B|Canlıları inceleyen bilim dalı|BİYOLOJİ
B|B|İnsanın düşünme organı|BEYİN
B|B|Bilgisayarda 8 bitten oluşan bellek birimi|BAYT/BYTE
S|B|Potaya top atılan, beşer kişilik takımlarla oynanan spor|BASKETBOL
S|B|Raket ve tüylü topla oynanan spor|BADMİNTON
S|B|Ringde eldivenlerle yapılan dövüş sporu|BOKS
E|B|Âşık Veysel'in çaldığı telli halk çalgısı|BAĞLAMA/SAZ
E|B|"Ay Işığı Sonatı" ve 9. Senfoni'nin bestecisi Ludwig van ...|BEETHOVEN
Y|B|Yufka katları arasında ceviz ya da fıstıkla yapılan şerbetli tatlı|BAKLAVA
Y|B|Yufkayla yapılan, içi peynirli ya da kıymalı olabilen hamur işi|BÖREK
D|B|Solungaçlarıyla nefes alan su canlısı|BALIK
D|B|"Mavi" türü dünyanın en büyük hayvanı olan deniz memelisi|BALİNA
G|B|İki tekerlekli, pedal çevrilerek giden taşıt|BİSİKLET
G|B|Yiyecekleri soğuk tutan mutfak aleti|BUZDOLABI

C|C|Afrika'nın yüzölçümü en büyük ülkesi; başkenti de aynı adı taşır|CEZAYİR
C|C|Akdeniz'i Atlas Okyanusu'na bağlayan boğaz|CEBELİTARIK
C|C|İsviçre'de, Birleşmiş Milletler'in Avrupa merkezinin bulunduğu şehir|CENEVRE
T|C|29 Ekim 1923'te ilan edilen yönetim biçimi|CUMHURİYET
T|C|Moğol İmparatorluğu'nun kurucusu ... Han|CENGİZ
B|C|Oda sıcaklığında sıvı hâlde bulunan metal|CIVA
B|C|Düz çizgi çizmeye ve uzunluk ölçmeye yarayan araç|CETVEL
S|C|At üstünde birbirine değnek fırlatılarak oynanan geleneksel Türk sporu|CİRİT
E|C|"Simyacı" kitabının Brezilyalı yazarı Paulo ...|COELHO
Y|C|Yoğurt, salatalık ve sarımsakla yapılan soğuk yan yemek|CACIK
Y|C|Kabuğu kırılarak yenen, beyne benzeyen kuruyemiş|CEVİZ
Y|C|Edirne'nin tavada kızartılan meşhur sakatat yemeği|CİĞER
D|C|Hızlı koşan, iri gözlü, zarif otçul hayvan|CEYLAN
G|C|Cuma'dan sonra gelen gün|CUMARTESİ
G|C|Bir soruya verilen karşılık|CEVAP
G|C|Para ve kart taşımaya yarayan katlanır kılıf|CÜZDAN

C|Ç|Gelibolu Yarımadası'nın bulunduğu, 1915 savaşıyla anılan il|ÇANAKKALE
C|Ç|Başkenti Pekin olan ülke|ÇİN
C|Ç|Başkenti Prag olan ülke|ÇEKYA/ÇEK CUMHURİYETİ
C|Ç|Sahra gibi kurak, kumlu geniş alan|ÇÖL
T|Ç|Mustafa Kemal'in "Ben size taarruzu değil, ölmeyi emrediyorum" dediği cephe|ÇANAKKALE/GELİBOLU
B|Ç|Demir ile karbonun birleşmesinden elde edilen sağlam alaşım|ÇELİK
B|Ç|Hücrenin yönetim merkezi olan, kalıtsal bilgiyi taşıyan kısım|ÇEKİRDEK
S|Ç|Atletizmde zincirli ağır topu fırlatma dalı: ... atma|ÇEKİÇ
E|Ç|Reşat Nuri Güntekin'in Feride'yi anlatan ünlü romanı|ÇALIKUŞU
E|Ç|İznik'le ünlü, desenli ve sırlı süs karosu|ÇİNİ
Y|Ç|Yaprakları demlenerek içilen sıcak içecek|ÇAY
Y|Ç|Yemeğe genellikle onunla başlanır; mercimeklisi meşhurdur|ÇORBA
Y|Ç|Kırmızı, üzeri küçük tohumlarla kaplı, pastalara da konan meyve|ÇİLEK
Y|Ç|Bulgur ve isotla yoğrulan acılı Urfa yemeği: ... köfte|ÇİĞ/ÇİĞ KÖFTE
D|Ç|Uzun arka bacaklarıyla sıçrayan, bazen tarlaları istila eden böcek|ÇEKİRGE
D|Ç|Kurda benzeyen, geceleri uluyan yabani köpekgil|ÇAKAL
D|Ç|Yaprakları iğne gibi olan, kışın da yeşil kalan ağaç|ÇAM
D|Ç|Bitkilerin renkli taç yapraklı, üreme organını taşıyan kısmı|ÇİÇEK
G|Ç|Küçük yaştaki insan|ÇOCUK
G|Ç|Salı'dan sonra gelen gün|ÇARŞAMBA

C|D|Yeryüzünün büyük bölümünü kaplayan tuzlu su kütlesi|DENİZ
C|D|Surlarıyla ve karpuzuyla ünlü Güneydoğu ili|DİYARBAKIR
C|D|Başkenti Kopenhag olan ülke|DANİMARKA
C|D|Pamukkale travertenlerinin bulunduğu il|DENİZLİ
C|D|Fırat'la birlikte Mezopotamya'yı sulayan nehir|DİCLE
T|D|30 Ağustos 1922'de kazanılan Başkomutanlık Meydan Muharebesi'nin diğer adı|DUMLUPINAR
T|D|Atatürk'ün hayatını kaybettiği İstanbul'daki saray|DOLMABAHÇE
B|D|Güneş'e üçüncü en yakın gezegen|DÜNYA
B|D|Kandaki hemoglobinde bulunan, paslanabilen metal|DEMİR
B|D|Yer kabuğundaki kırılmalarla oluşan sarsıntı|DEPREM
S|D|Hedef tahtasına küçük oklar fırlatılan oyun|DART
S|D|64 kareli tahtada pullarla oynanan, rakibin taşı üzerinden atlanarak alınan oyun|DAMA
E|D|Oğuz boylarının hikâyelerini anlatan destansı eser: Kitab-ı ... Korkut|DEDE
E|D|Zurnayla birlikte çalınan, tokmakla vurulan büyük çalgı|DAVUL
E|D|Cervantes'in yel değirmenleriyle savaşan şövalyesi|DON KİŞOT
E|D|"Mona Lisa"yı yapan Leonardo ...|DA VİNCİ
Y|D|Maraş usulü sakızlı olanı ünlü soğuk tatlı|DONDURMA
Y|D|Dikey şişte pişirilip ince dilimlenen et yemeği|DÖNER
Y|D|Biber, kabak ya da patlıcanın içi doldurularak yapılan yemek|DOLMA
Y|D|Kırmızı, yuvarlak, salatada çok kullanılan sebze|DOMATES
D|D|Milyonlarca yıl önce yaşamış, nesli tükenmiş dev sürüngen|DİNOZOR
D|D|Hörgücüyle bilinen çöl hayvanı|DEVE
G|D|Hastaları muayene edip tedavi eden kişi|DOKTOR
G|D|İçine not alınan, sayfaları ciltli kâğıt destesi|DEFTER

C|E|Selimiye Camii'nin bulunduğu, Yunanistan ve Bulgaristan'a sınır il|EDİRNE
C|E|Türkiye ile Yunanistan arasındaki, adalarıyla ünlü deniz|EGE
C|E|Dünyanın en yüksek dağı|EVEREST
C|E|Palandöken kayak merkezinin bulunduğu Doğu Anadolu ili|ERZURUM
C|E|Dünyayı kuzey ve güney yarımküre olarak ikiye ayıran hayali çizgi|EKVATOR
T|E|Osman Gazi'nin babası olan Kayı Boyu beyi|ERTUĞRUL
T|E|İzmir'in Selçuk ilçesindeki ünlü antik kent|EFES
B|E|Atom çekirdeği çevresinde dönen eksi yüklü tanecik|ELEKTRON
B|E|Görelilik kuramını geliştiren fizikçi Albert ...|EİNSTEİN
B|E|Dünya'nın kendi çevresinde dönerken etrafında döndüğü hayali çizgi|EKSEN
S|E|Kılıçla yapılan, maskeli dövüş sporu|ESKRİM
E|E|Su üzerine boya serpilerek kâğıda aktarılan geleneksel sanat|EBRU
E|E|"Gelin tanış olalım" diyen tasavvuf şairi Yunus ...|EMRE
E|E|Nasreddin Hoca'nın bindiği hayvan|EŞEK
Y|E|Unla yapılıp fırında pişirilen temel yiyecek|EKMEK
Y|E|Yeşil ve ekşi hâli tuzla yenen yaz başı meyvesi|ERİK
Y|E|Konya'nın ince, uzun, kıymalı hamur yemeği: ... ekmek|ETLİ
Y|E|Newton'ın başına düştüğü anlatılan meyve|ELMA
D|E|Anadolu'da da yaşayan zehirli bir yılan türü|ENGEREK
G|E|İçinde yaşadığımız konut|EV
G|E|Ağustos'tan sonra gelen, okulların genellikle açıldığı ay|EYLÜL

C|F|Başkenti Paris olan ülke|FRANSA
C|F|Keban ve Atatürk barajlarının kurulduğu büyük nehir|FIRAT
C|F|Başkenti Helsinki olan ülke|FİNLANDİYA
C|F|Ölüdeniz'in bulunduğu Muğla ilçesi|FETHİYE
T|F|İstanbul'u 1453'te fetheden II. Mehmet'in unvanı|FATİH
T|F|Eski Mısır krallarına verilen unvan|FİRAVUN
B|F|Madde, enerji ve hareketi inceleyen bilim|FİZİK
B|F|Bitkilerin güneş ışığıyla kendi besinini üretmesi|FOTOSENTEZ
B|F|Taşlaşmış canlı kalıntısı|FOSİL
S|F|Topun ayakla oynandığı, on birer kişilik takım sporu|FUTBOL
S|F|Futbolda kurallara aykırı hareket; hakemin düdük çaldığı ihlal|FAUL
S|F|Futbolda gol atmakla görevli hücum oyuncusu|FORVET
S|F|Kadıköy'deki Şükrü Saracoğlu Stadı'nın sahibi kulüp|FENERBAHÇE
E|F|"Leyla ile Mecnun" mesnevisini yazan 16. yüzyıl şairi|FUZULİ
E|F|Yan tutularak üflenen, gümüş renkli nefesli çalgı|FLÜT
Y|F|Kurusu pilavla birlikte yenen baklagil|FASULYE
Y|F|Antep'in meşhur yeşil kuruyemişi|FISTIK
Y|F|Karadeniz'de yetişen, Türkiye'nin dünya üretiminde lider olduğu kuruyemiş|FINDIK
D|F|Hortumu olan, karada yaşayan en büyük hayvan|FİL
D|F|Tek ayak üstünde durabilen pembe kuş|FLAMİNGO
D|F|Kutup sularında yaşayan, yüzgeç ayaklı deniz memelisi|FOK
G|F|Ekmek pişirilip satılan dükkân|FIRIN

C|G|Baklavasıyla ve Zeugma Mozaik Müzesi'yle ünlü il|GAZİANTEP
C|G|Fındığı ve adasıyla ünlü Karadeniz ili|GİRESUN
C|G|Başkenti Tiflis olan komşumuz|GÜRCİSTAN
T|G|Orhun Yazıtları'nı diken Türk devleti|GÖKTÜRK/GÖKTÜRKLER
T|G|Sakarya Zaferi'nden sonra TBMM'nin Mustafa Kemal'e verdiği unvan|GAZİ
B|G|Bir yıldızın çevresinde dolanan büyük gök cismi|GEZEGEN
B|G|Teleskopla Jüpiter'in uydularını keşfeden İtalyan bilim insanı|GALİLEO
B|G|Kalıtsal özellikleri taşıyan DNA parçası|GEN
S|G|2000 yılında UEFA Kupası'nı kazanan Türk kulübü|GALATASARAY
S|G|Delikli sahada sopa ve küçük topla oynanan spor|GOLF
S|G|Kırkpınar'da yağlısı yapılan spor|GÜREŞ
E|G|Karagöz ile Hacivat'ın perdede sergilendiği tiyatro: ... oyunu|GÖLGE
E|G|Altı telli, mızrapla ya da parmakla çalınan çalgı|GİTAR
Y|G|Sacda pişen, içine peynir ya da patates konan ince hamur işi|GÖZLEME
Y|G|Toprak kapta fırında pişirilen etli sebze yemeği|GÜVEÇ
D|G|Burnunun üstünde boynuz bulunan iri Afrika hayvanı|GERGEDAN
D|G|En iri maymun türü|GORİL
D|G|Barışın simgesi sayılan kuş|GÜVERCİN
D|G|Kırmızı taç yapraklı tarla çiçeği|GELİNCİK
G|G|Dünyaya ışık ve ısı veren yıldız|GÜNEŞ
G|G|Görme organımız|GÖZ
G|G|Yağmurdan sonra gökyüzünde beliren renkli yay|GÖKKUŞAĞI

C|Ğ|Türkiye'nin en yüksek dağı|AĞRI/AĞRI DAĞI
C|Ğ|Bodrum ve Marmaris'in bağlı olduğu il|MUĞLA
C|Ğ|Bursa'daki kayak merkezinin bulunduğu dağ|ULUDAĞ
C|Ğ|İstanbul'da Asya ile Avrupa'yı ayıran su yolu|BOĞAZ/İSTANBUL BOĞAZI
T|Ğ|Osmanlı padişahlarının imza yerine kullandığı süslü işaret|TUĞRA
T|Ğ|Türkmenlerin atası sayılan, 24 boydan oluşan Türk topluluğu|OĞUZ/OĞUZLAR
T|Ğ|Büyük Selçuklu Devleti'nin ilk sultanı ... Bey|TUĞRUL
B|Ğ|Besinlerin emildiği, ince ve kalın olarak ikiye ayrılan sindirim organı|BAĞIRSAK
B|Ğ|Kalbin ve akciğerlerin bulunduğu vücut bölümü|GÖĞÜS
S|Ğ|Zirvelere tırmanma sporu|DAĞCILIK
S|Ğ|Kırkpınar'da zeytinyağı sürülerek yapılan güreş: ... güreş|YAĞLI
Y|Ğ|Sütün mayalanmasıyla elde edilen, ayranı da yapılan besin|YOĞURT
Y|Ğ|Doğrarken göz yaşartan sebze|SOĞAN
D|Ğ|Tepeden çok daha yüksek yeryüzü şekli|DAĞ
D|Ğ|Gökten damla damla düşen su|YAĞMUR
D|Ğ|Hem karada hem suda yaşayan, vıraklayan hayvan|KURBAĞA
D|Ğ|Canlı ve cansız varlıkların tümü, tabiat|DOĞA
G|Ğ|Dikiş dikmeye yarayan ince, sivri uçlu araç|İĞNE
G|Ğ|Okulda ders veren kişi|ÖĞRETMEN

C|H|Lale ve yel değirmenleriyle ünlü, başkenti Amsterdam olan ülke|HOLLANDA
C|H|Tac Mahal'in bulunduğu ülke|HİNDİSTAN
C|H|Künefesiyle ünlü, Antakya'nın bağlı olduğu il|HATAY
C|H|Everest'in bulunduğu sıradağlar|HİMALAYALAR/HİMALAYA
C|H|Dünyanın en büyük gölü olan, "deniz" diye anılan iç su: ... Denizi|HAZAR
T|H|Başkenti Hattuşa olan Anadolu uygarlığı|HİTİT/HİTİTLER
T|H|Kanuni Sultan Süleyman'ın eşi ... Sultan|HÜRREM
T|H|Mete Han'ın yönettiği Türk devleti: Asya ... Devleti|HUN
B|H|Canlıların en küçük yapı birimi|HÜCRE
B|H|Evrende en çok bulunan, en hafif element|HİDROJEN
S|H|Topun elle atıldığı, yedişer kişilik takımlarla oynanan spor|HENTBOL
S|H|Maçı yöneten, kuralları uygulayan kişi|HAKEM
S|H|Naim Süleymanoğlu'nun dünya şampiyonu olduğu ağırlık kaldırma sporu|HALTER
E|H|Gölge oyununda Karagöz'ün bilgiç arkadaşı|HACİVAT
E|H|Shakespeare'in "Olmak ya da olmamak" repliğiyle bilinen Danimarka prensi|HAMLET
E|H|"Sefiller"in yazarı Victor ...|HUGO
Y|H|Tahinle ya da irmikle yapılan tatlı|HELVA
Y|H|Karadeniz'in meşhur küçük balığı|HAMSİ
Y|H|Tavşanların sevdiği turuncu sebze|HAVUÇ
D|H|Sabahları öten, tavuğun erkeği|HOROZ
D|H|Afrika nehirlerinde yaşayan iri gövdeli otçul|HİPOPOTAM
G|H|Hastaların tedavi edildiği yer|HASTANE
G|H|Yedi günden oluşan zaman dilimi|HAFTA
G|H|Mayıs'tan sonra gelen ay|HAZİRAN

C|I|Başkenti Bağdat olan komşumuz|IRAK
C|I|Ağrı Dağı'nın eteğinde, İran, Ermenistan ve Nahçıvan'a sınır il|IĞDIR
C|I|Gülleri ve gül yağıyla ünlü Göller Bölgesi ili|ISPARTA
C|I|Denize ya da göle dökülen büyük akarsu|IRMAK
B|I|Karanlığı aydınlatan şey|IŞIK
B|I|Sıcaklık farkından dolayı bir maddeden diğerine geçen enerji|ISI
S|I|Maça başlamadan önce yapılan hafif hareketler|ISINMA
Y|I|Temel Reis'in güç aldığı yeşil yapraklı sebze|ISPANAK
Y|I|Kömür ateşi üzerinde demir çubuklarda pişirme|IZGARA
Y|I|Ağacının çiçeğinden yapılan, kışın içilen bitki çayı|IHLAMUR
D|I|Büyük kıskaçlı deniz kabuklusu|ISTAKOZ
D|I|Dokunanı yakan tüylü yapraklı bitki: ... otu|ISIRGAN
G|I|Ne sıcak ne soğuk, ikisinin arası|ILIK
G|I|Kuru olmayan, suyla değmiş|ISLAK

C|İ|Türkiye'nin en kalabalık şehri|İSTANBUL
C|İ|Saat Kulesi ve Kordon'uyla ünlü Ege ili|İZMİR
C|İ|Haritada çizmeye benzeyen ülke|İTALYA
C|İ|Başkenti Madrid olan ülke|İSPANYA
C|İ|Gayzerleri ve buzullarıyla ünlü, başkenti Reykjavik olan ada ülkesi|İZLANDA
T|İ|Kurtuluş Savaşı'nda iki kez kazanılan muharebelerin adı|İNÖNÜ
T|İ|TBMM'nin 1921'de kabul ettiği ulusal marşımız: ... Marşı|İSTİKLAL
T|İ|Çin'i Avrupa'ya bağlayan tarihi ticaret yolu: ... Yolu|İPEK
B|İ|Bir bölgede uzun yıllar boyunca görülen ortalama hava koşulları|İKLİM
B|İ|Vücudumuzdaki kemiklerin bütünü|İSKELET
E|İ|Homeros'un Truva Savaşı'nı anlatan destanı|İLYADA
E|İ|Yaşar Kemal'in Çukurova eşkıyasını anlatan romanı: ... Memed|İNCE
Y|İ|Buğdaydan elde edilen, helvası yapılan iri taneli un|İRMİK
Y|İ|Aydın'ın meşhur, kurusu da yenen meyvesi|İNCİR
Y|İ|Bursa'nın yoğurtlu ve tereyağlı meşhur döner kebabı|İSKENDER
D|İ|Süt veren, böğüren çiftlik hayvanı|İNEK
D|İ|İçinde inci oluşabilen kabuklu deniz canlısı|İSTİRİDYE
G|İ|Bir kişinin ya da şeyin adı|İSİM/AD
G|İ|Kıştan sonra gelen mevsim|İLKBAHAR

C|J|Başkenti Tokyo olan ada ülkesi|JAPONYA
C|J|Reggae müziğinin doğduğu Karayip ada ülkesi|JAMAİKA
T|J|Kırsal kesimde güvenliği sağlayan askeri kolluk kuvveti|JANDARMA
B|J|Güneş Sistemi'nin en büyük gezegeni|JÜPİTER
B|J|Yer kabuğunu ve kayaçları inceleyen bilim|JEOLOJİ
B|J|Mekanik enerjiyi elektriğe çeviren makine|JENERATÖR
S|J|Bedeni esnetip güçlendiren, aletlerle de yapılan spor dalı|JİMNASTİK
S|J|Japonya kökenli, rakibi yere atmaya dayalı dövüş sporu|JUDO
S|J|Yarış atlarını süren binici|JOKEY
S|J|Bir sporcunun kariyerine veda ettiği maç|JÜBİLE
E|J|Havaya birden çok top atıp tutan gösteri sanatçısı|JONGLÖR
E|J|"Seksen Günde Devriâlem"in yazarı ... Verne|JULES/JÜL
E|J|Bir yarışmada değerlendirme yapan kurul|JÜRİ
Y|J|Jelatinle yapılan, titreyen meyveli tatlı|JÖLE
D|J|Güney Amerika'da yaşayan benekli büyük kedi|JAGUAR
G|J|Para yerine kullanılan madeni pul|JETON

C|K|Peribacaları ve balon turlarıyla ünlü bölge|KAPADOKYA
C|K|Türkiye'nin kuzeyindeki deniz|KARADENİZ
C|K|Türkiye'de doğup denize dökülen en uzun nehir|KIZILIRMAK
C|K|Türkiye'nin yüzölçümü en büyük ili|KONYA
C|K|Mısır'ın başkenti|KAHİRE
C|K|Başkenti Ottawa olan ülke|KANADA
T|K|Osmanlı'nın en uzun süre tahtta kalan padişahı Süleyman'ın lakabı|KANUNİ
T|K|1492'de Amerika kıtasına ulaşan denizci Kristof ...|KOLOMB
B|K|Kanı vücuda pompalayan organ|KALP
B|K|Maddelerin yapısını ve tepkimelerini inceleyen bilim|KİMYA
B|K|Güneş'e yaklaştıkça parlak kuyruk oluşturan gök cismi|KUYRUKLUYILDIZ
S|K|Kaleyi koruyan, elle oynayabilen oyuncu|KALECİ
S|K|Futbolda köşe vuruşu|KORNER
S|K|Edirne'de düzenlenen tarihi yağlı güreş turnuvası|KIRKPINAR
E|K|Yayla çalınan, çenenin altında tutulan telli çalgı|KEMAN
E|K|"Vatan Yahut Silistre"nin yazarı Namık ...|KEMAL
E|K|Türk masallarının saçsız, kurnaz kahramanı|KELOĞLAN
Y|K|Hatay'ın meşhur peynirli kadayıf tatlısı|KÜNEFE
Y|K|Malatya'nın meşhur turuncu meyvesi|KAYISI
Y|K|Türk usulü köpüklü pişirilen sıcak içecek|KAHVE
Y|K|Yeşil kabuklu, kırmızı içli büyük yaz meyvesi|KARPUZ
D|K|Kabuğunu sırtında taşıyan yavaş hayvan|KAPLUMBAĞA
D|K|Pençeleri güçlü, birçok armada simge olan yırtıcı kuş|KARTAL
D|K|Yavrusunu karnındaki kesede taşıyan Avustralya hayvanı|KANGURU
G|K|Kışın gökten yağan beyaz yağış|KAR
G|K|Ekim'den sonra gelen ay|KASIM

C|L|İngiltere'nin başkenti|LONDRA
C|L|Portekiz'in başkenti|LİZBON
C|L|Başkenti Beyrut olan ülke|LÜBNAN
C|L|Gemilerin yanaştığı korunaklı kıyı|LİMAN
T|L|1923'te Türkiye'nin bağımsızlığının tanındığı antlaşma|LOZAN
T|L|III. Ahmet dönemindeki eğlence ve zevk çağı: ... Devri|LALE
B|L|Deneylerin yapıldığı bilimsel çalışma yeri|LABORATUVAR
B|L|Yanardağdan çıkan erimiş kaya|LAV
S|L|Takımların bir sezon boyunca puan için karşılaştığı organizasyon|LİG
S|L|Voleybolda farklı renk forma giyen savunma oyuncusu|LİBERO
E|L|Fuzuli'nin mesnevisinde Mecnun'un sevdiği kız|LEYLA
E|L|"Mona Lisa"nın sergilendiği Paris müzesi|LOUVRE/LUVR
Y|L|İnce hamura kıymalı harç sürülerek yapılan, limonla yenen yemek|LAHMACUN
Y|L|Gül ya da fıstıklı, şekerli yumuşak Türk tatlısı|LOKUM
Y|L|Sarması ve turşusu yapılan yapraklı sebze|LAHANA
Y|L|Sarı renkli, ekşi tadı olan meyve|LİMON
D|L|Osmanlı'nın simgesi olan çiçek|LALE
D|L|Uzun bacaklı, göçmen; bebek getirdiği anlatılan kuş|LEYLEK
D|L|And Dağları'nda yaşayan yünlü yük hayvanı|LAMA
G|L|Ortaokuldan sonra gidilen okul|LİSE

C|M|Piramitleriyle ünlü, başkenti Kahire olan ülke|MISIR
C|M|Tamamen Türkiye sınırları içinde kalan iç deniz|MARMARA
C|M|Taş evleri ve Mezopotamya manzarasıyla ünlü il|MARDİN
C|M|Rusya'nın başkenti|MOSKOVA
T|M|1071'de Anadolu'nun kapılarını Türklere açan savaş|MALAZGİRT
T|M|Orduda onlu sistemi kuran Asya Hun hükümdarı ... Han|METE
B|M|"Kızıl gezegen" diye bilinen gezegen|MARS
B|M|Güneş'e en yakın gezegen|MERKÜR
B|M|Demiri çeken cisim|MIKNATIS
B|M|Çok küçük canlıları büyüterek gösteren alet|MİKROSKOP
S|M|Yaklaşık 42 kilometrelik uzun koşu|MARATON
S|M|Kürsüde dereceye girenlere verilen ödül|MADALYA
E|M|Konya'da türbesi bulunan, "Mesnevi"nin şairi|MEVLANA
E|M|Selimiye Camii'ni yapan ... Sinan|MİMAR
E|M|"Sihirli Flüt" operasının Avusturyalı bestecisi|MOZART
Y|M|Kayseri'nin meşhur, yoğurtlu küçük hamur yemeği|MANTI
Y|M|Domates, biber ve yumurtayla yapılan kahvaltı yemeği|MENEMEN
Y|M|Kırmızısının çorbası meşhur olan baklagil|MERCİMEK
D|M|Deniz kıyısında simit kapan kuş|MARTI
D|M|Ne bitki ne hayvan; yenebilen ya da zehirli olabilen canlı|MANTAR
G|M|Yemeklerin pişirildiği oda|MUTFAK
G|M|Üzerinde yemek yenen ya da çalışılan, ayaklı eşya|MASA

C|N|Afrika'nın en uzun nehri|NİL
C|N|Başkenti Oslo olan, fiyortlarıyla ünlü ülke|NORVEÇ
C|N|Kapadokya'nın merkezi sayılan il|NEVŞEHİR
C|N|Zirvesinde dev heykeller bulunan Adıyaman'daki dağ|NEMRUT
T|N|Fransız İmparatoru ... Bonapart|NAPOLYON
T|N|93 Harbi'nde Erzurum'u savunan kahraman kadın ... Hatun|NENE
B|N|Atom çekirdeğindeki yüksüz tanecik|NÖTRON
B|N|Güneş'ten en uzak gezegen|NEPTÜN
B|N|Hareket ve kütle çekim yasalarını bulan Isaac ...|NEWTON
S|N|"Cep Herkülü" lakaplı halterci ... Süleymanoğlu|NAİM
S|N|Boksta rakibin yerden kalkamaması|NAKAVT
E|N|Akşehirli ünlü fıkra kahramanı ... Hoca|NASREDDİN
E|N|"Memleketimden İnsan Manzaraları"nın şairi ... Hikmet|NAZIM
E|N|Mevlevi müziğinin kamıştan yapılan nefesli çalgısı|NEY
Y|N|Kırmızı kabuklu, içi tane tane meyve|NAR
Y|N|Ferah kokulu, yaprakları yemeklere ve çaya konan bitki|NANE
Y|N|Leblebisi ve humusu yapılan baklagil|NOHUT
D|N|Göl yüzeyinde açan su bitkisi|NİLÜFER
G|N|Mart'tan sonra gelen ay|NİSAN
G|N|Bir ülkede yaşayan insanların toplam sayısı|NÜFUS

C|O|Boztepe'siyle ünlü Karadeniz ili|ORDU
C|O|Kıtaları birbirinden ayıran en büyük su kütleleri|OKYANUS
C|O|Norveç'in başkenti|OSLO
T|O|Osmanlı Devleti'nin kurucusu ... Gazi|OSMAN
T|O|Göktürk yazıtlarının bulunduğu vadi|ORHUN
B|O|Solunumda aldığımız gaz|OKSİJEN
B|O|Güneş'in zararlı ışınlarından koruyan atmosfer tabakası|OZON
S|O|Dört yılda bir düzenlenen büyük uluslararası spor oyunları|OLİMPİYAT/OLİMPİYATLAR
S|O|Futbolda rakip savunmanın gerisinde kalma ihlali|OFSAYT
S|O|Yay ve okla hedefe atış sporu|OKÇULUK
E|O|Nobel Edebiyat Ödülü'nü kazanan Türk yazar ... Pamuk|ORHAN
E|O|Şef yönetiminde çalan büyük müzik topluluğu|ORKESTRA
E|O|Şarkıların sahnede dekor ve kostümle söylendiği müzikli tiyatro|OPERA
Y|O|Çırpılmış yumurtanın tavada pişirilmesiyle yapılan yemek|OMLET
D|O|Ağaçların sık bulunduğu geniş alan|ORMAN
D|O|Borneo ve Sumatra'da yaşayan turuncu tüylü büyük maymun|ORANGUTAN
G|O|Öğrencilerin eğitim gördüğü yer|OKUL
G|O|Sahnede ya da filmde rol alan kişi|OYUNCU
G|O|Yılın ilk ayı|OCAK

C|Ö|Başkenti Taşkent olan Türk cumhuriyeti|ÖZBEKİSTAN
C|Ö|Fethiye'deki turkuaz renkli ünlü lagün|ÖLÜDENİZ
T|Ö|Göktürklerin kutsal saydığı yurt ve başkent bölgesi|ÖTÜKEN
E|Ö|"Kaşağı" hikâyesinin yazarı ... Seyfettin|ÖMER
E|Ö|Başı, gelişmesi ve sonu olan kısa anlatı|ÖYKÜ/HİKAYE
Y|Ö|Kahvaltı, öğle ve akşam yemeğinin her biri|ÖĞÜN
D|Ö|"Vak vak" diye ses çıkaran su kuşu|ÖRDEK
D|Ö|Ağ ören sekiz bacaklı canlı|ÖRÜMCEK
D|Ö|Tarlada sabanı çeken iri erkek sığır|ÖKÜZ
G|Ö|Günün ortası, saat on iki civarı|ÖĞLE
G|Ö|Okuldan eve verilen çalışma|ÖDEV
G|Ö|Başarı için verilen armağan|ÖDÜL

C|P|Eyfel Kulesi'nin bulunduğu şehir|PARİS
C|P|Bembeyaz travertenleriyle ünlü Denizli'deki doğal alan|PAMUKKALE
C|P|Dünyanın en büyük okyanusu|PASİFİK/BÜYÜK OKYANUS
C|P|Machu Picchu'nun bulunduğu ülke|PERU
T|P|Amerika'yı da gösteren ünlü dünya haritasını çizen Osmanlı denizcisi ... Reis|PİRİ
T|P|Mısır firavunlarının mezarı olan dev yapılar|PİRAMİT/PİRAMİTLER
B|P|Kuzeyi gösteren alet|PUSULA
B|P|Kimyasal enerjiyi elektriğe çeviren küçük enerji kaynağı|PİL
S|P|Ceza sahasındaki faulden sonra 11 metreden yapılan atış|PENALTI
S|P|Üç Dünya Kupası kazanan efsane Brezilyalı futbolcu|PELE
E|P|Siyah ve beyaz tuşlu çalgı|PİYANO
E|P|Kübizmin öncüsü İspanyol ressam Pablo ...|PİCASSO
E|P|Yalan söyledikçe burnu uzayan tahta kukla|PİNOKYO
Y|P|Hamur üzerine malzeme konup fırında pişen İtalyan yemeği|PİZZA
Y|P|Kızartması da püresi de yapılan yumru sebze|PATATES
Y|P|Karadeniz usulü kayık biçimli hamur yemeği|PİDE
Y|P|Kayseri'nin çemenli kurutulmuş eti|PASTIRMA
D|P|Uçamayan, kutuplarda yaşayan siyah-beyaz kuş|PENGUEN
D|P|Bambu yiyen siyah-beyaz ayı|PANDA
D|P|Konuşmaları taklit edebilen renkli kuş|PAPAĞAN
G|P|Haftanın son günü|PAZAR
G|P|Alışverişte kullanılan madeni ya da kâğıt değer|PARA

C|R|İtalya'nın başkenti|ROMA
C|R|Çayıyla ünlü Karadeniz ili|RİZE
C|R|Yüzölçümü en büyük ülke|RUSYA
T|R|14-16. yüzyıllarda Avrupa'da yaşanan sanat ve bilim uyanışı|RÖNESANS
B|R|Kemikleri görüntülemek için çekilen ışın filmi|RÖNTGEN
B|R|Programlanarak iş yapan makine|ROBOT
S|R|Teniste topa vurulan alet|RAKET
S|R|Otomobillerin zorlu arazi yollarında yarıştığı motor sporu|RALLİ
S|R|Bir dalda o güne kadar ulaşılan en iyi derece|REKOR
E|R|Shakespeare'in Juliet'e âşık kahramanı|ROMEO
E|R|Resim yapan sanatçı|RESSAM
E|R|Uzun anlatı türünde edebi eser|ROMAN
Y|R|Meyvenin şekerle kaynatılmasıyla yapılan kahvaltılık|REÇEL
Y|R|İrmikle yapılan, şerbetli kek tatlısı|REVANİ
D|R|Yüzünde maske varmış gibi görünen, yiyeceğini yıkayan hayvan|RAKUN
D|R|Kuzeyde yaşayan, Noel Baba'nın kızağını çektiği anlatılan ... geyiği|REN
D|R|Esen hava akımı|RÜZGAR
G|R|Uyurken görülen hayal|RÜYA
G|R|Gökkuşağında yedi tane bulunan şey|RENK

C|S|Mustafa Kemal'in 19 Mayıs 1919'da çıktığı il|SAMSUN
C|S|Dünyanın en büyük sıcak çölü|SAHRA
C|S|Başkenti Şam olan komşumuz|SURİYE
C|S|Türkiye'nin en kuzey ucundaki il|SİNOP
T|S|Malazgirt'i kazanan devlet: Büyük ... Devleti|SELÇUKLU
T|S|1921'de Mustafa Kemal'e "Gazi" unvanını kazandıran meydan muharebesi|SAKARYA
B|S|Halkalarıyla ünlü gezegen|SATÜRN
B|S|Canlıların yaşamak için içtiği sıvı|SU
S|S|Şah ve vezirle oynanan zekâ sporu|SATRANÇ
S|S|Dalgaların üstünde tahta üzerinde kayma sporu|SÖRF
S|S|Voleybolda ve basketbolda yukarıdan yapılan sert vuruş|SMAÇ
E|S|"Semaver" öykü kitabının yazarı ... Faik Abasıyanık|SAİT
E|S|Hareketli görüntülerle yapılan sanat; yedinci sanat|SİNEMA
Y|S|Susamlı, halka biçimli ekmek|SİMİT
Y|S|Baharatlı, kurutulmuş kıyma; kahvaltıda yumurtayla yenir|SUCUK
Y|S|Fırında üstü kızartılan, pirinçli sütlü tatlı|SÜTLAÇ
D|S|Fındık toplayan, kabarık kuyruklu ağaç hayvanı|SİNCAP
D|S|Kabuğunu taşıyan, arkasında iz bırakan yavaş canlı|SALYANGOZ
G|S|Zamanı gösteren alet|SAAT
G|S|Haftanın ikinci günü|SALI

C|Ş|Göbeklitepe ve Balıklıgöl'ün bulunduğu il|ŞANLIURFA/URFA
C|Ş|Güney Amerika'nın batı kıyısı boyunca uzanan ince uzun ülke|ŞİLİ
C|Ş|Suyun yüksekten döküldüğü yer|ŞELALE
T|Ş|Osmanlı'da padişahın oğluna verilen unvan|ŞEHZADE
B|Ş|Fırtınada gökte çakan elektrik ışığı|ŞİMŞEK
S|Ş|Bir yarışmayı birinci bitiren|ŞAMPİYON
S|Ş|Kaleye yapılan sert vuruş|ŞUT
E|Ş|Dizelerden oluşan edebi tür|ŞİİR
E|Ş|Şiir yazan kişi|ŞAİR
Y|Ş|Tüylü kabuklu, sulu yaz meyvesi|ŞEFTALİ
Y|Ş|Adana'da kebapla içilen ekşi, mor renkli içecek|ŞALGAM
Y|Ş|Pancardan ya da şeker kamışından elde edilen tatlandırıcı|ŞEKER
D|Ş|İnsana genetik olarak en yakın maymunlardan biri|ŞEMPANZE
G|Ş|Yağmurdan korunmak için açılan araç|ŞEMSİYE
G|Ş|Yılın en kısa ayı|ŞUBAT
G|Ş|Köyden ve kasabadan büyük yerleşim yeri|ŞEHİR/KENT

C|T|Sümela Manastırı'nın bulunduğu il|TRABZON
C|T|Akdeniz kıyısına paralel uzanan sıradağlar|TOROS/TOROSLAR
C|T|Türkiye'nin ikinci büyük gölü: ... Gölü|TUZ
C|T|Japonya'nın başkenti|TOKYO
T|T|Tahta atıyla ünlü antik kent|TRUVA
T|T|Osmanlı padişahlarının yüzyıllarca yaşadığı İstanbul'daki saray|TOPKAPI
T|T|1839'da ilan edilen yenilik fermanının adı|TANZİMAT
B|T|Sıcaklık ölçen alet|TERMOMETRE
B|T|Uzaktaki gök cisimlerini yakın gösteren alet|TELESKOP
S|T|Fileli kortta raketle oynanan spor|TENİS
S|T|Seyircilerin oturduğu yer|TRİBÜN
S|T|Birlikte hareket eden oyuncu grubu|TAKIM
E|T|Oyuncuların sahnede canlandırdığı sanat|TİYATRO
E|T|"Savaş ve Barış"ın Rus yazarı|TOLSTOY
Y|T|Kurutulmuş yoğurt ve sebzeyle yapılan çorbalık|TARHANA
Y|T|Sirkeli ya da tuzlu suda bekletilen sebze|TURŞU
D|T|Uzun kulaklı, havuç seven hayvan|TAVŞAN
D|T|Kurnazlığıyla bilinen kızıl tüylü hayvan|TİLKİ
D|T|Nehirlerde yaşayan, güçlü çeneli iri sürüngen|TİMSAH
G|T|Yumurtlayan, kanatlı çiftlik hayvanı|TAVUK
G|T|Haziran'dan sonra gelen ay|TEMMUZ

C|U|Halısıyla ünlü Ege ili|UŞAK
C|U|Başkenti Kiev olan ülke|UKRAYNA
C|U|Bursa'daki ünlü kayak merkezi|ULUDAĞ
T|U|Kâğıt ve matbaa kullanan ilk Türk devleti|UYGUR/UYGURLAR
T|U|Semerkant'ta gözlemevi kuran Timurlu hükümdar ve gökbilimci ... Bey|ULUĞ
B|U|Bir gezegenin çevresinde dönen gök cismi|UYDU
B|U|Yıldızların, gezegenlerin bulunduğu sonsuz boşluk|UZAY
S|U|Koşup kum havuzuna atlanan atletizm dalı: ... atlama|UZUN
E|U|Armut biçimli gövdesi olan, perdesiz telli çalgı|UD
Y|U|Buğday öğütülerek elde edilen beyaz toz|UN
D|U|Kırmızı üzerine siyah benekli küçük böcek: ... böceği|UĞUR/UĞURBÖCEĞİ
G|U|Havada uçan yolcu taşıtı|UÇAK
G|U|Gece dinlenmek için uyuma hâli|UYKU
G|U|Rüzgârda iple uçurulan oyuncak|UÇURTMA

C|Ü|Kapadokya'da, Nevşehir'e bağlı ünlü ilçe|ÜRGÜP
C|Ü|Başkenti Amman olan ülke|ÜRDÜN
B|Ü|Üç kenarlı geometrik şekil|ÜÇGEN
S|Ü|Basketbolda yayın dışından atılan basket|ÜÇLÜK
Y|Ü|Bağda yetişen, salkım hâlinde meyve|ÜZÜM
G|Ü|Lisenin ardından okunan yükseköğretim kurumu|ÜNİVERSİTE
G|Ü|Kırışık giysileri düzelten ev aleti|ÜTÜ
G|Ü|Sınırları belli, kendi devleti olan toprak; memleket|ÜLKE

C|V|Türkiye'nin en büyük gölünün adını aldığı il|VAN
C|V|Kanalları ve gondollarıyla ünlü İtalyan şehri|VENEDİK
C|V|Başkenti Hanoi olan ülke|VİETNAM
T|V|Osmanlı'nın son padişahı VI. Mehmet ...|VAHDETTİN
B|V|Meyve ve sebzelerde bulunan, vücut için gerekli besin öğesi|VİTAMİN
B|V|Yanardağın diğer adı|VOLKAN
B|V|Güneş Sistemi'nin en sıcak gezegeni|VENÜS
S|V|Fileli sahada topa elle vurulan, altışar kişilik takım sporu|VOLEYBOL
E|V|"Yıldızlı Gece" tablosunun Hollandalı ressamı Vincent ...|VAN GOGH
Y|V|Kirazdan ekşi, şurubu yapılan kırmızı meyve|VİŞNE
D|V|Kulak uçları tüylü yabani kedi|VAŞAK
G|V|Çiçek konulan süs kabı|VAZO
G|V|Bir ili yöneten devlet görevlisi|VALİ

C|Y|Başkenti Atina olan komşumuz|YUNANİSTAN
C|Y|Termal kaplıcalarıyla bilinen, İstanbul'a feribotla bağlanan Marmara ili|YALOVA
T|Y|I. Bayezid'in hızından dolayı aldığı lakap|YILDIRIM
T|Y|Osmanlı'nın piyade asker ocağı|YENİÇERİ
T|Y|Mısır'ı alan padişah ... Sultan Selim|YAVUZ
B|Y|Cisimleri yere çeken kuvvet|YERÇEKİMİ
B|Y|Kendi ışığını üreten gök cismi|YILDIZ
S|Y|Havuzda yapılan su sporu|YÜZME
S|Y|Rüzgârla ilerleyen teknelerle yapılan spor|YELKEN
E|Y|"Gelin tanış olalım" diyen şair ... Emre|YUNUS
E|Y|Kitap yazan kişi|YAZAR
Y|Y|Tavuğun yaptığı kabuklu besin|YUMURTA
Y|Y|Sütün mayalanmasıyla elde edilen besin|YOĞURT
D|Y|Bacaksız, sürünerek ilerleyen hayvan|YILAN
D|Y|Uçabilen tek memeli|YARASA
D|Y|Ağaçların yeşil kısmı|YAPRAK
G|Y|Gökten düşen su damlaları|YAĞMUR

C|Z|Kömür madenleriyle ünlü Karadeniz ili|ZONGULDAK
T|Z|Gaziantep'te mozaikleriyle ünlü antik kent|ZEUGMA
T|Z|30 Ağustos'ta kutlanan bayram: ... Bayramı|ZAFER
S|Z|Tavlada atılan noktalı küp|ZAR
S|Z|Bir dağın en yüksek noktası|ZİRVE
E|Z|Davulla birlikte çalınan, keskin sesli nefesli çalgı|ZURNA
Y|Z|Siyah ya da yeşil olabilen, yağı çıkarılan meyve|ZEYTİN
D|Z|En uzun boylu hayvan|ZÜRAFA
D|Z|Siyah-beyaz çizgili Afrika atı|ZEBRA
G|Z|Kapıda çalınan ya da teneffüsü haber veren ses aracı|ZİL
`;
