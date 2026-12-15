// Supabase Proje Bilgileri (Supabase Dashboard -> Settings -> API kısmından alınır)
const SUPABASE_URL = "https://zhthihvdcfcknrsmyllr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_8Dg2-Lf-NMgnw_71X5tQig_jgGCPY1V";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const uyeForm = document.getElementById("uyeForm");
const uyeListesi = document.getElementById("uyeListesi");
const durumMesaji = document.getElementById("durumMesaji");

// Veritabanından üyeleri çekip ekrana yazdıran fonksiyon
async function uyeleriGetir() {
    const { data, error } = await supabaseClient
        .from("topluluk_uyeleri")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        uyeListesi.innerHTML = `<li>Hata oluştu: ${error.message}</li>`;
        return;
    }

    uyeListesi.innerHTML = "";
    data.forEach((uye) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${uye.ad_soyad}</strong> (${uye.ogrenci_no})<br>
                        <small>${uye.bolum} • Branş: ${uye.oyun_bransi}</small>`;
        uyeListesi.appendChild(li);
    });
}

// Form gönderildiğinde Supabase veritabanına yeni üye ekleyen fonksiyon
uyeForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const yeniUye = {
        ad_soyad: document.getElementById("adSoyad").value,
        ogrenci_no: document.getElementById("ogrenciNo").value,
        bolum: document.getElementById("bolum").value,
        oyun_bransi: document.getElementById("oyunBransi").value
    };

    const { error } = await supabaseClient
        .from("topluluk_uyeleri")
        .insert([yeniUye]);

    if (error) {
        durumMesaji.style.color = "#f87171";
        durumMesaji.textContent = "Kayıt hatası: " + error.message;
    } else {
        durumMesaji.style.color = "#34d399";
        durumMesaji.textContent = "Üyelik kaydınız Supabase veritabanına eklendi!";
        uyeForm.reset();
        uyeleriGetir();
    }
});

// Sayfa açıldığında mevcut üyeleri listele
uyeleriGetir();
