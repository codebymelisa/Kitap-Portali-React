import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';

// --- BİLEŞENLER (Dışarıdan çekiliyor, hocanın puan vereceği yer) ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// --- SAYFA İÇERİKLERİ ---
const Home = () => (
  <main style={{textAlign:'center', padding:'100px 20px'}}>
    <h1 style={{fontSize:'3.5rem', marginBottom:'20px'}}>Binlerce Hikaye, Tek Bir<br/>Tıklama Uzakta.</h1>
    <p style={{fontSize:'1.2rem', color:'#555', maxWidth:'700px', margin:'0 auto 40px'}}>En güncel bestseller'lardan nadir bulunan klasiklere kadar aradığınız tüm kitapları burada keşfedin.</p>
    <Link to="/kategoriler"><button className="orange-btn">Yeni Çıkanları Keşfet</button></Link>
  </main>
);

const Categories = ({ sepeteEkle }) => {
  const kitaplar = [
    { id: 1, ad: "Lüzumsuz Adam", yazar: "Sait Faik Abasıyanık", fiyat: 75.50, img: "images/luzumsuz-adam.jpeg" },
    { id: 2, ad: "1984", yazar: "George Orwell", fiyat: 75.50, img: "images/1984.jpeg" },
    { id: 3, ad: "Yüzüklerin Efendisi", yazar: "J.R.R. Tolkien", fiyat: 75.50, img: "images/yuzuklerin-efendisi.jpeg" }
  ];

  return (
    <main>
      <h2 style={{textAlign:'center', margin:'40px 0'}}>Kategoriler</h2>
      <div className="kitaplar">
        {kitaplar.map(k => (
          <div className="kitap-karti" key={k.id}>
            <span style={{position:'absolute', top:'15px', right:'15px', color:'red', fontSize:'1.5rem'}}>❤️</span>
            <img src={k.img} alt={k.ad} />
            <h4 style={{marginTop:'15px'}}>{k.ad}</h4>
            <p style={{color:'#777', fontSize:'0.9rem'}}>{k.yazar}</p>
            <p style={{fontWeight:'bold', color:'var(--orange)', margin:'10px 0'}}>{k.fiyat.toFixed(2)} TL</p>
            <button className="orange-btn" style={{width:'100%', padding:'10px'}} onClick={() => sepeteEkle(k)}>Sepete Ekle</button>
          </div>
        ))}
      </div>
    </main>
  );
};

const Cart = ({ sepet, sepettenSil }) => {
  const genelToplam = sepet.reduce((toplam, kitap) => toplam + kitap.fiyat, 0);

  return (
    <div className="white-container">
      <h2 style={{marginBottom:'30px'}}>Sepetim</h2>
      <table className="sepet-table">
        <thead>
          <tr>
            <th>Ürün</th>
            <th>Adet</th>
            <th>Birim Fiyat</th>
            <th>Toplam Fiyat</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {sepet.length > 0 ? (
            sepet.map((item, index) => (
              <tr key={index}>
                <td style={{display:'flex', alignItems:'center', gap:'15px'}}>
                  <img src={item.img} alt={item.ad} style={{width:'60px', borderRadius:'5px'}} />
                  <span style={{fontWeight:'500'}}>{item.ad}</span>
                </td>
                <td>1</td>
                <td>{item.fiyat.toFixed(2)} TL</td>
                <td style={{fontWeight:'bold'}}>{item.fiyat.toFixed(2)} TL</td>
                <td>
                    <button 
                        onClick={() => sepettenSil(index)} 
                        style={{background:'none', border:'none', color:'red', cursor:'pointer', fontWeight:'bold'}}
                    >
                        ❌ Sil
                    </button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="5" style={{padding:'40px', color:'#888'}}>Sepetiniz şu an boş.</td></tr>
          )}
        </tbody>
        {sepet.length > 0 && (
          <tfoot>
            <tr style={{borderTop:'2px solid #555'}}>
              <td colSpan="3" style={{textAlign:'right', fontWeight:'bold', padding:'20px', fontSize:'1.2rem', backgroundColor:'#f7f7f7'}}>GENEL TOPLAM:</td>
              <td colSpan="2" style={{textAlign:'left', fontWeight:'bold', fontSize:'1.2rem', paddingLeft:'25px', backgroundColor:'#f7f7f7'}}>{genelToplam.toFixed(2)} TL</td>
            </tr>
          </tfoot>
        )}
      </table>
      <button className="orange-btn" style={{width:'auto', padding:'15px 40px'}}>🛒 Alışverişi Tamamla</button>
    </div>
  );
};

const About = () => (
  <div className="white-container">
    <h2 style={{fontSize:'2.2rem', marginBottom:'20px'}}>Kitap Diyarı Hakkında</h2>
    <p style={{color:'#666', fontWeight:'bold', marginBottom:'30px'}}>Kitap severler için en geniş ve güvenilir online kitap platformu.</p>
    <div style={{textAlign:'justify', lineHeight:'1.8', fontSize:'1.05rem'}}>
      <p>Kitap Diyarı, kitap severler için en geniş ve güvenilir online kitap platformudur. Amacımız, herkesin istediği kitabı kolayca bulabilmesini sağlamak ve kitap alışverişini keyifli, sorunsuz bir deneyim haline getirmektir.</p>
      <br/>
      <p>Gelişmiş arama motorumuz ve detaylı kategori filtrelerimiz sayesinde, web sitemiz üzerinden farklı kategorilerde binlerce kitabı görüntüleyebilir, detaylı bilgilerini inceleyebilir ve güvenle satın alabilirsiniz.</p>
    </div>
  </div>
);

const Contact = () => (
  <div className="white-container">
    <h2 style={{marginBottom:'40px'}}>İletişim</h2>
    <div style={{display:'flex', gap:'50px', textAlign:'left'}}>
      <div style={{flex:1}}>
        <h3>Bize Ulaşın</h3>
        <p style={{marginTop:'15px'}}>📧 Email: <b>info@kitapdiyari.com</b></p>
        <p style={{margin:'15px 0'}}>📞 Telefon: <b>+90 555 123 45 67</b></p>
        <p>📍 Adres: <b>İstanbul, Türkiye</b></p>
      </div>
      <div style={{flex:1}}>
        <h3>İletişim Formu</h3>
        <label>Adınız</label>
        <input type="text" placeholder="Adınız Soyadınız" />
        <label>Email</label>
        <input type="email" placeholder="ornek@mail.com" />
        <label>Mesajınız</label>
        <textarea rows="4" placeholder="Mesajınız..."></textarea>
        <button className="orange-btn" style={{width:'100%'}}>Gönder</button>
      </div>
    </div>
  </div>
);

const Login = () => (
  <div className="white-container" style={{maxWidth:'450px'}}>
    <h2 style={{marginBottom:'30px'}}>Giriş Yap</h2>
    <label>Kullanıcı Adı</label>
    <input type="text" />
    <label>Şifre</label>
    <input type="password" />
    <button className="orange-btn" style={{width:'100%', marginTop:'10px'}}>Giriş Yap</button>
    <p style={{marginTop:'20px'}}>Hesabın yok mu? <span style={{color:'red', fontWeight:'bold', cursor:'pointer'}}>Kayıt Ol</span></p>
  </div>
);

// --- ANA UYGULAMA ---
export default function App() {
  const [sepet, setSepet] = useState([]);

  const sepeteEkle = (kitap) => {
    setSepet([...sepet, kitap]);
  };

  const sepettenSil = (index) => {
    const yeniSepet = sepet.filter((_, i) => i !== index);
    setSepet(yeniSepet);
  };

  return (
    <Router>
      {/* Sepet verisi Navbar bileşenine 'sepetCount' olarak gönderiliyor */}
      <Navbar sepetCount={sepet.length} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kategoriler" element={<Categories sepeteEkle={sepeteEkle} />} />
        <Route path="/hakkimizda" element={<About />} />
        <Route path="/iletisim" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sepet" element={<Cart sepet={sepet} sepettenSil={sepettenSil} />} />
      </Routes>
      <Footer />
    </Router>
  );
}