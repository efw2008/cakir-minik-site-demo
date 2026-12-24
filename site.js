const page = document.body.dataset.page;
const services = Object.entries(company.services);
const main = document.querySelector('main');
const logo = `<a href="index.html" class="brand"><img src="assets/logo.png" alt="${company.name}"></a>`;
const quote = '<a class="button" href="teklif-al.html">Teklif al <span aria-hidden="true">→</span></a>';

document.querySelector('header').innerHTML = `
  <div class="wrap bar">
    ${logo}
    <nav id="nav" aria-label="Ana menü">
      <a href="index.html">Ana sayfa</a>
      <a href="index.html#hizmetler">Hizmetler</a>
      <a href="index.html#hakkimizda">Hakkımızda</a>
      <a href="index.html#galeri">Galeri</a>
      <a href="teklif-al.html#iletisim">İletişim</a>
    </nav>
    ${quote}
    <button class="menu" aria-expanded="false" aria-controls="nav">Menü</button>
  </div>`;

const menu = document.querySelector('.menu');
menu.onclick = () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  menu.textContent = expanded ? 'Menü' : 'Kapat';
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.click();
    menu.focus();
  }
});
document.querySelector('nav').onclick = () => {
  if (menu.getAttribute('aria-expanded') === 'true') menu.click();
};

document.querySelector('footer').innerHTML = `
  <div class="wrap bar"><strong>${company.name} · Tasarım demosu</strong>
    <span>${company.phone}</span><span>${company.secondPhone}</span>
    <a href="teklif-al.html#iletisim">İletişim bilgileri →</a>
  </div>`;

function homepage() {
  return `
    <section class="hero">
      <div class="wrap split">
        <div>
          <h1>Aydın’da asansörlü <em>evden eve nakliyat</em></h1>
          <p>1974’te Aydın’da kurulan Çakır Minik Nakliyat, ev ve ofis taşımacılığında paketlemeden mobilya kurulumuna kadar her adımı üstlenir.</p>
          <div class="actions">${quote}<a href="#hizmetler">Hizmetleri incele</a></div>
        </div>
        <img class="fleet" src="assets/vitrin.jpg" alt="Çakır Minik Nakliyat’ın kırmızı asansör aracı">
      </div>
    </section>
    <section class="wrap services" id="hizmetler">
      <h2>Taşınma hizmetlerimiz</h2>
      <div class="cards">
        ${services.map(([id, service]) => `
          <a href="${id}.html" class="card">
            <img src="assets/${service.photo}.jpg" alt="${service.alt}">
            <h3>${service.title}<span aria-hidden="true">↗</span></h3>
          </a>`).join('')}
      </div>
      <div class="extras">
        ${Object.entries(company.extras).map(([label, description]) => `
          <details><summary>${label}</summary><p>${description}</p>
          <a href="teklif-al.html?hizmet=${encodeURIComponent(label)}">Teklif al →</a></details>`).join('')}
      </div>
    </section>
    <section class="hero" id="hakkimizda">
      <div class="wrap split team">
        <img src="assets/paket.jpg" alt="Bir koltuk koruyucu örtüyle sarılıyor" loading="lazy">
        <div>
          <h2>1974’te Aydın’da başladık</h2>
          <p>Sami Çakır’ın Aydın’da kurduğu Çakır Minik Nakliyat olarak şehir içinde ve Türkiye genelinde evden eve taşıma hizmeti sunuyoruz.</p>
          <p>Cam eşyaları ayrı paketliyor, mobilyaları koruyucu örtülerle sarıyor ve eşyalarınızı kapalı kasa araçlarla taşıyoruz.</p>
          <a href="teklif-al.html#iletisim">İletişim bilgileri →</a>
        </div>
      </div>
    </section>
    <section class="wrap regions" id="galeri">
      <h2>Taşınma gününden kareler</h2>
      <div class="gallery">
        <img src="assets/platform.jpg" alt="Apartman cephesindeki Çakır taşıma platformu" loading="lazy">
        <img src="assets/ambalaj.jpg" alt="Taşıma için ambalajlanan koltuklar" loading="lazy">
        <img src="assets/arac.jpg" alt="Çakır Minik Nakliyat kamyonuna yükleme" loading="lazy">
      </div>
      ${quote}
    </section>`;
}

function servicePage(service) {
  return `
    <section class="hero">
      <div class="wrap split">
        <div>
          <a href="index.html#hizmetler">← Tüm hizmetler</a>
          <h1>${service.title}</h1>
          <p>${service.intro}</p>
          <a class="button" href="teklif-al.html?hizmet=${encodeURIComponent(service.title)}">Teklif al →</a>
        </div>
        <img src="assets/${service.photo}.jpg" alt="${service.alt}">
      </div>
    </section>
    <section class="wrap steps">
      <h2>Taşınma nasıl ilerliyor?</h2>
      <ol>${service.steps.map(([title, description]) => `
        <li><h3>${title}</h3><p>${description}</p></li>`).join('')}</ol>
    </section>`;
}

function quotePage() {
  const options = [...services.map(([, service]) => service.title), ...Object.keys(company.extras)];
  main.innerHTML = `
    <section class="wrap offer">
      <div>
        <h1>Taşınma teklifi</h1>
        <p>Taşınma bilgilerinizi girip teklif talebinizin özetini görün.</p>
        <form>
          <label class="wide">Hizmet<select name="service">${options.map(label => `<option>${label}</option>`).join('')}</select></label>
          <label>Nereden?<input required name="from" placeholder="Aydın, Efeler" maxlength="80"></label>
          <label>Nereye?<input required name="to" placeholder="Aydın, Nazilli" maxlength="80"></label>
          <label>Çıkış katı<input type="number" required name="fromFloor" min="-5" max="100" placeholder="3"></label>
          <label>Varış katı<input type="number" required name="toFloor" min="-5" max="100" placeholder="5"></label>
          <label>Taşınma tarihi<input type="date" name="date" required></label>
          <label>Eşya miktarı<select name="size"><option>1+1</option><option>2+1</option><option>3+1</option><option>4+1 ve üzeri</option><option>Ofis</option><option>Parça eşya</option></select></label>
          <button class="button wide">Talebi önizle →</button>
        </form>
        <div id="summary" role="status" tabindex="-1"></div>
      </div>
      <aside id="iletisim">
        <img src="assets/vitrin.jpg" alt="Çakır Minik Nakliyat asansör aracı">
        <h2>İletişim</h2>
        <p>${company.phone}<br>${company.secondPhone}</p>
        <p>${company.address}</p>
      </aside>
    </section>`;
  const form = document.querySelector('form');
  const selected = new URLSearchParams(location.search).get('hizmet');
  if (options.includes(selected)) form.elements.service.value = selected;
  const summary = document.querySelector('#summary');
  form.oninput = () => summary.textContent = '';
  form.onsubmit = event => {
    event.preventDefault();
    const { service, from, to, date, size, fromFloor, toFloor } = Object.fromEntries(new FormData(form));
    summary.textContent = `${service} · ${size}\n${from} (Kat ${fromFloor}) → ${to} (Kat ${toFloor})\n${date.split('-').reverse().join('.')}\nDemo önizlemesi. Talep gönderilmedi.`;
    summary.focus();
  };
}

if (page === 'teklif-al') quotePage();
else main.innerHTML = page === 'index' ? homepage() : servicePage(company.services[page]);
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
