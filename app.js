const readline = require('readline');

// Konsol girdisi okumak için ayar (Standart Node.js yapısı)
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Yardımcı Fonksiyon: Kullanıcıdan veri istemeyi beklemek için (Promise yapısı)
// Node.js'de input almak asenkron olduğu için bu yapıyı kurduk.
function soruSor(soru) {
    return new Promise((resolve) => {
        rl.question(soru, (cevap) => {
            resolve(cevap);
        });
    });
}

// ==========================================
// 1. ÖZEL HATA YÖNETİMİ (CUSTOM EXCEPTION)
// ==========================================
// [Kaynak: 43] Sistem çöktüğünde fırlatılacak özel hata sınıfı.
// JS'de 'Error' sınıfından türeterek kendi hatamızı oluşturuyoruz.
class KuantumCokusuException extends Error {
    constructor(message) {
        super(message);
        this.name = "KuantumCokusuException"; // Hata yakalarken isminden tanıyacağız.
    }
}

// ==========================================
// 2. ARAYÜZ (INTERFACE) SİMÜLASYONU
// ==========================================
// [Kaynak: 25] JS'de Interface yoktur. Tehlikeli nesneleri ayırt etmek için
// "Mix-in" mantığıyla bir etiket objesi oluşturduk.
// Bunu taşıyan nesneler "IKritik" sayılacak.
const IKritik = {
    isKritik: true
};

// ==========================================
// 3. ANA SOYUT SINIF (ABSTRACT CLASS)
// ==========================================
// [Kaynak: 16] Tüm nesnelerin atası.
class KuantumNesnesi {
    constructor(id, tehlikeSeviyesi) {
        this.id = id; // [Kaynak: 18] Nesne kimliği
        this.tehlikeSeviyesi = tehlikeSeviyesi; // [Kaynak: 20] 1-10 arası
        this._stabilite = 100; // Başlangıçta full
    }

    // [Kaynak: 19] ENCAPSULATION (KAPSÜLLEME)
    // Değişkene doğrudan erişimi kapatıp get/set metotları ile kontrol ediyoruz.
    get stabilite() {
        return this._stabilite;
    }

    set stabilite(deger) {
        if (deger > 100) {
            this._stabilite = 100;
        } 
        // [Kaynak: 44] OYUN BİTİRİCİ KONTROL
        // Eğer stabilite 0 veya altına düşerse hata fırlatılır.
        else if (deger <= 0) { 
            this._stabilite = 0;
            throw new KuantumCokusuException(`${this.id} isimli nesne kararsizlasti ve PATLADI!`);
        } else {
            this._stabilite = deger;
        }
    }

    // [Kaynak: 22] Soyut Metot
    // JS'de abstract keyword'ü olmadığı için, alt sınıfların bunu ezmesini (override) bekliyoruz.
    // Eğer ezmezlerse hata veriyoruz.
    analizEt() {
        throw new Error("Bu metot alt siniflar tarafindan doldurulmalidir!");
    }

    // [Kaynak: 23] Durum Bilgisi Raporlama
    durumBilgisi() {
        return `ID: ${this.id} | Stabilite: %${this.stabilite} | Tehlike: ${this.tehlikeSeviyesi}`;
    }
}

// ==========================================
// 4. NESNE ÇEŞİTLERİ (INHERITANCE)
// ==========================================

// A. Veri Paketi (Güvenli Nesne)
// IKritik değildir, soğutulamaz.
class VeriPaketi extends KuantumNesnesi {
    constructor(id) {
        super(id, 1); // Tehlike seviyesi 1
    }

    analizEt() {
        this.stabilite -= 5; // [Kaynak: 32] Sadece 5 birim hasar alır.
        console.log("Veri icerigi okundu.");
    }
}

// B. Karanlik Madde (Tehlikeli Nesne)
// IKritik özelliğine sahiptir.
class KaranlikMadde extends KuantumNesnesi {
    constructor(id) {
        super(id, 5); // Tehlike seviyesi 5
        // Interface özelliğini nesneye yapıştırıyoruz (Mixin)
        Object.assign(this, IKritik); 
    }

    analizEt() {
        this.stabilite -= 15; // [Kaynak: 35] Orta seviye hasar.
    }

    // [Kaynak: 26] Interface Metodu: Soğutma
    acilDurumSogutmasi() {
        let yeniDeger = this.stabilite + 50;
        if (yeniDeger > 100) yeniDeger = 100;
        this.stabilite = yeniDeger; // Setter tetiklenir
        console.log(`${this.id} sogutuldu. Yeni Stabilite: ${this.stabilite}`);
    }
}

// C. Anti Madde (Çok Tehlikeli Nesne)
// IKritik özelliğine sahiptir.
class AntiMadde extends KuantumNesnesi {
    constructor(id) {
        super(id, 10); // Tehlike seviyesi 10
        Object.assign(this, IKritik);
    }

    analizEt() {
        this.stabilite -= 25; // [Kaynak: 39] Yüksek hasar.
        console.log("Evrenin dokusu titriyor..."); // [Kaynak: 40]
    }

    acilDurumSogutmasi() {
        let yeniDeger = this.stabilite + 50;
        if (yeniDeger > 100) yeniDeger = 100;
        this.stabilite = yeniDeger;
        console.log(`${this.id} için kritik sogutma uygulandi.`);
    }
}

// ==========================================
// 5. OYUN DÖNGÜSÜ (MAIN LOOP)
// ==========================================
async function main() {
    let envanter = []; // [Kaynak: 55] Generic List yerine Array kullanılır.
    console.log("SİSTEM BAŞLATILIYOR (JAVASCRIPT)...");

    // [Kaynak: 46] Sonsuz Döngü
    while (true) { 
        console.log("\n=== OMEGA SEKTÖRÜ (JS) ===");
        console.log("1. Yeni Nesne Ekle");
        console.log("2. Tüm Envanteri Listele");
        console.log("3. Nesneyi Analiz Et");
        console.log("4. Acil Durum Sogutmasi Yap");
        console.log("5. Cikis");

        try {
            // await ile kullanıcının cevabını bekliyoruz
            let secim = await soruSor("Seciminiz: ");

            if (secim === "1") {
                console.log("\nTip Seç: (1) Veri, (2) Karanlik M., (3) Anti M.");
                let tip = await soruSor("Tip: ");
                let id = await soruSor("ID Giriniz: ");
                
                // Factory Pattern benzeri üretim
                if (tip === "1") envanter.push(new VeriPaketi(id));
                else if (tip === "2") envanter.push(new KaranlikMadde(id));
                else if (tip === "3") envanter.push(new AntiMadde(id));
                else console.log("Gecersiz tip.");
                
                if(["1","2","3"].includes(tip)) console.log(`${id} envantere eklendi.`);

            } else if (secim === "2") {
                console.log("\n--- Envanter Raporu ---");
                // [Kaynak: 56] POLİMORFİZM
                // Her nesne kendi tipine göre davranır.
                envanter.forEach(nesne => {
                    console.log(nesne.durumBilgisi());
                });

            } else if (secim === "3") {
                let id = await soruSor("Analiz Edilecek ID: ");
                let nesne = envanter.find(n => n.id === id);
                
                if (nesne) {
                    // DİKKAT: Analiz sırasında patlama olabilir!
                    nesne.analizEt(); 
                    console.log(`Güncel Stabilite: %${nesne.stabilite}`);
                } else {
                    console.log("Nesne bulunamadi.");
                }

            } else if (secim === "4") {
                let id = await soruSor("Sogutulacak ID: ");
                let nesne = envanter.find(n => n.id === id);

                // [Kaynak: 57] TYPE CHECKING (TÜR KONTROLÜ)
                // Nesnenin IKritik özelliğine sahip olup olmadığına bakıyoruz.
                if (nesne && nesne.isKritik) {
                    nesne.acilDurumSogutmasi();
                } else if (nesne) {
                    // [Kaynak: 58] Kritik değilse hata
                    console.log("HATA: Bu nesne sogutulamaz! (IKritik degil)");
                } else {
                    console.log("Nesne bulunamadi.");
                }

            } else if (secim === "5") {
                console.log("Cikis yapiliyor...");
                rl.close();
                break; // Döngüyü kır
            } else {
                console.log("Gecersiz secim.");
            }

        } catch (error) {
            // [Kaynak: 59] GAME OVER YAKALAMA (Exception Handling)
            // Eğer yakalanan hata bizim özel hatamız ise oyunu bitir.
            if (error.name === "KuantumCokusuException") {
                console.log("\n************************************************");
                console.log("SISTEM COKTU! TAHLIE BASLATILIYOR...");
                console.log(`SEBEP: ${error.message}`);
                console.log("************************************************\n");
                rl.close();
                break;
            } else {
                // Beklenmedik diğer hatalar
                console.log("Beklenmedik Hata:", error.message);
            }
        }
    }
}

main();