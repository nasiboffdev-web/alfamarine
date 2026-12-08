export const contact = {
  phone: '+994 (12) 496 71 79',
  phoneHref: 'tel:+994124967179',
  email: 'office@alfamarine.az',
  address: 'Noyabr pros. 8, AZ1025, Bakı, Azərbaycan',
  mapHref: 'https://maps.google.com/?q=Noyabr+prospekti+8+Baku',
  hours: 'B.e. – Şənbə · 10:00 – 19:00',
}

export const navLinks = [
  { href: '/haqqimizda', label: 'Haqqımızda' },
  { href: '/#kateqoriyalar', label: 'Kateqoriyalar' },
  { href: '/xeberler', label: 'Xəbərlər' },
  { href: '/blog', label: 'Blog' },
  { href: '/#elaqe', label: 'Əlaqə' },
]

export type Slide = {
  id: string
  image: string
  alt: string
  eyebrow: string
  title: string
  accent: string
  description: string
  cta: { href: string; label: string }
}

export const slides: Slide[] = [
  {
    id: 'jetski-race',
    image: '/images/hero-1.jpg',
    alt: 'Kawasaki su motosikleti ilə yarış şamandırasının ətrafında kəskin dönüş edən sürücü',
    eyebrow: 'Kawasaki Jet Ski · SX-R',
    title: 'Hər dönüşdə',
    accent: 'tam nəzarət.',
    description:
      'Yarış ruhlu, ayaq üstə idarə olunan su motosikletləri — çeviklik, güc və peşəkar sürücülər üçün dəqiq idarəetmə.',
    cta: { href: '/kateqoriya/kater-ve-yaxtalar', label: 'Su texnikasına bax' },
  },
  {
    id: 'jetski-open-water',
    image: '/images/hero-2.jpg',
    alt: 'Sahil yaxınlığında dalğaların arasında su motosikleti sürən gənc qadın',
    eyebrow: 'Açıq su · İstirahət',
    title: 'Dalğaların',
    accent: 'ritmi ilə.',
    description:
      'Xəzər sahillərində həftəsonu macərası üçün su motosikletləri, xilasedici jiletlər və hidrokostyumlar bir ünvanda.',
    cta: { href: '/kateqoriya/muxtelif-deniz-avadanliqlari', label: 'Təhlükəsizlik avadanlığı' },
  },
  {
    id: 'jetski-standup',
    image: '/images/hero-3.jpg',
    alt: 'Günəşli göy altında yaşıl Kawasaki su motosikletini ayaq üstə idarə edən sürücü',
    eyebrow: 'Servis · Ehtiyat hissələri',
    title: 'Güc daim',
    accent: 'hazır olsun.',
    description:
      'Mühərriklərin texniki xidməti, orijinal ehtiyat hissələri və mövsümdən əvvəl tam diaqnostika.',
    cta: { href: '/#xidmetler', label: 'Xidmətlərimiz' },
  },
]

export type Category = {
  slug: string
  name: string
  short: string
  image: string
  description: string
  items: string[]
}

export const categories: Category[] = [
  {
    slug: 'asma-muherrikler',
    name: 'Asma Mühərriklər',
    short: 'Asma mühərrik',
    image: '/images/cat-engines.png',
    description:
      '2 və 4 taktlı asma qayıq mühərrikləri — kiçik balıqçı qayığından güclü katerə qədər, rəsmi zəmanət və servis dəstəyi ilə.',
    items: ['2 taktlı mühərriklər', '4 taktlı mühərriklər', 'Elektrik mühərriklər', 'Pərlər', 'Ehtiyat hissələri'],
  },
  {
    slug: 'stasionar-benzin-muherrikler',
    name: 'Stasionar Benzin Mühərriklər',
    short: 'Benzin',
    image: '/images/cat-inboard-petrol.png',
    description:
      'Kater və yaxtalar üçün daxili quraşdırılan benzin mühərrikləri və sterndrive sistemləri.',
    items: ['Sterndrive sistemləri', 'Inboard mühərriklər', 'Soyutma sistemləri', 'Ehtiyat hissələri'],
  },
  {
    slug: 'stasionar-dizel-muherrikler',
    name: 'Stasionar Dizel Mühərriklər',
    short: 'Dizel',
    image: '/images/cat-inboard-diesel.png',
    description:
      'Uzun məsafəli səyahət və kommersiya gəmiləri üçün etibarlı, qənaətcil dəniz dizel mühərrikləri.',
    items: ['Dəniz dizel mühərrikləri', 'Reduktorlar', 'Generatorlar', 'Filtrlər və baxım'],
  },
  {
    slug: 'dalgic-avadanliqlari',
    name: 'Dalğıc avadanlıqları',
    short: 'Dalğıc',
    image: '/images/cat-scuba.png',
    description:
      'Regulyatorlar, kompensatorlar, hidrokostyumlar, maskalar və üzgəclər — sertifikatlı və servis dəstəkli.',
    items: ['Regulyatorlar', 'BCD jiletlər', 'Hidrokostyumlar', 'Maska və şnorkel', 'Üzgəclər'],
  },
  {
    slug: 'aksesuarlar',
    name: 'Aksesuarlar',
    short: 'Aksesuarlar',
    image: '/images/cat-accessories.png',
    description:
      'Qayıq və kater sahibləri üçün gündəlik lazım olan aksesuarlar: iplər, bağlayıcılar, yanacaq çənləri və daha çoxu.',
    items: ['İplər və kəndirlər', 'Klitslər', 'Yanacaq çənləri', 'Su keçirməz çantalar'],
  },
  {
    slug: 'muxtelif-deniz-avadanliqlari',
    name: 'Müxtəlif Dəniz Avadanlıqları',
    short: 'Dəniz avad.',
    image: '/images/cat-marine-equipment.png',
    description:
      'Lövbərlər, fenderlər, naviqasiya cihazları və xilasedici vasitələr — təhlükəsiz səyahət üçün hər şey.',
    items: ['Lövbər və zəncirlər', 'Fenderlər', 'Naviqasiya cihazları', 'Xilasedici vasitələr'],
  },
  {
    slug: 'kater-ve-yaxtalar',
    name: 'Kater və yaxtalar',
    short: 'Yaxtalar',
    image: '/images/cat-yachts.png',
    description:
      'İstirahət və səyahət üçün müasir katerlər və motorlu yaxtalar — seçim, çatdırılma və qeydiyyat dəstəyi.',
    items: ['Motorlu katerlər', 'Motorlu yaxtalar', 'Su motosikletləri', 'Treylerlər'],
  },
  {
    slug: 'qayiqlar',
    name: 'Qayıqlar',
    short: 'Qayıqlar',
    image: '/images/cat-boats.png',
    description:
      'Balıqçılıq və istirahət üçün alüminium, plastik və şişmə qayıqlar.',
    items: ['Alüminium qayıqlar', 'Plastik qayıqlar', 'Şişmə qayıqlar', 'Avarlar və aksesuarlar'],
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}

export type Article = {
  slug: string
  title: string
  excerpt: string
  date: string
  tag: string
  image: string
  readTime: string
  body: string[]
}

export const news: Article[] = [
  {
    slug: 'kawasaki-2027-su-motosikletleri',
    title: '2027 Kawasaki Jet Ski modelləri artıq Bakıda',
    excerpt:
      'SX-R və STX seriyasının yeni modelləri showroomumuzda nümayiş olunur. Test sürüşü üçün əvvəlcədən qeydiyyat açıqdır.',
    date: '2026-11-18',
    tag: 'Yeni məhsul',
    image: '/images/hero-3.jpg',
    readTime: '3 dəq',
    body: [
      'Kawasaki-nin 2027 model ili su motosikletləri AlfaMarine showroomuna çatdırıldı. Yeni SX-R yüngülləşdirilmiş gövdə və təkmilləşdirilmiş idarəetmə sükanı ilə gəlir.',
      'STX seriyası isə ailə və istirahət üçün nəzərdə tutulub: daha geniş oturacaq, artırılmış yanacaq çəni və sakit mühərrik iş rejimi.',
      'Test sürüşləri hava şəraitindən asılı olaraq şənbə günləri Bilgəh sahilində təşkil olunur. Qeydiyyat üçün bizimlə əlaqə saxlayın.',
    ],
  },
  {
    slug: 'qis-servis-kampaniyasi',
    title: 'Qış servis kampaniyası: mühərrik baxımına 20% endirim',
    excerpt:
      'Dekabr–fevral aylarında asma mühərriklərin və su motosikletlərinin mövsümlük konservasiyası güzəştli qiymətlərlə.',
    date: '2026-11-05',
    tag: 'Kampaniya',
    image: '/images/cat-engines.png',
    readTime: '2 dəq',
    body: [
      'Mövsüm bitdikdən sonra mühərrikin düzgün konservasiyası onun ömrünü illərlə uzadır. Kampaniya çərçivəsində yağ dəyişimi, yanacaq sisteminin təmizlənməsi və korroziyaya qarşı emal daxildir.',
      'Endirim 28 fevrala qədər bütün markalara şamil olunur. Yerlər məhdud olduğu üçün əvvəlcədən növbə götürməyiniz tövsiyə olunur.',
    ],
  },
  {
    slug: 'beuchat-yeni-kolleksiya',
    title: 'Beuchat 2027 kolleksiyası: yeni nəsil hidrokostyumlar',
    excerpt:
      'Fransız brendinin ən isti neopren kostyumları və karbon üzgəcləri ilk partiya ilə anbarımıza daxil olub.',
    date: '2026-10-21',
    tag: 'Beuchat',
    image: '/images/cat-wetsuits.png',
    readTime: '4 dəq',
    body: [
      'Beuchat-ın yeni Focea seriyası daxili termal astar və möhkəmləndirilmiş diz hissəsi ilə təqdim olunur.',
      'Kolleksiyaya həmçinin Mundial karbon üzgəcləri və aşağı həcmli Maxlux S maskası daxildir. Bütün məhsullar rəsmi zəmanətlə satılır.',
    ],
  },
]

export const posts: Article[] = [
  {
    slug: 'hidrokostyum-qalinligi-nece-secilir',
    title: 'Hidrokostyumun qalınlığı necə seçilir?',
    excerpt:
      'Xəzərin su temperaturuna görə 3, 5 və 7 mm kostyumlar arasında fərq və düzgün ölçü seçiminin sirləri.',
    date: '2026-11-12',
    tag: 'Bələdçi',
    image: '/images/cat-masks.png',
    readTime: '6 dəq',
    body: [
      'Su temperaturu 22°C-dən yuxarı olduqda 3 mm kostyum kifayətdir. 16–22°C aralığında 5 mm, daha soyuq suda isə 7 mm və başlıqlı model seçilməlidir.',
      'Kostyum bədənə sıx oturmalı, lakin nəfəs almağa mane olmamalıdır. Çiyin və qoltuq altında boşluq qalırsa, soyuq su içəri dolacaq.',
      'Ən doğru seçim üçün ofisimizə yaxınlaşıb bir neçə ölçünü sınamağınızı tövsiyə edirik.',
    ],
  },
  {
    slug: 'su-motosikletine-ilk-baxim',
    title: 'Su motosikletinə ilk baxım: hər sürüşdən sonra 5 addım',
    excerpt:
      'Duzlu sudan sonra şirin su ilə yuyulma, mühərrikin yaxalanması və saxlanma qaydaları.',
    date: '2026-10-30',
    tag: 'Texniki',
    image: '/images/hero-2.jpg',
    readTime: '5 dəq',
    body: [
      'Hər sürüşdən sonra soyutma sistemini şirin su ilə yaxalayın — bu, duz çöküntülərinin qarşısını alır.',
      'Gövdəni yumşaq sabunlu su ilə yuyun, oturacağı açıb mühərrik bölməsini qurudun və akkumulyatorun klemlərini yoxlayın.',
      'Uzun müddət istifadə olunmayacaqsa, yanacağa stabilizator əlavə edin və örtük altında quru yerdə saxlayın.',
    ],
  },
  {
    slug: 'nize-ovuna-baslayanlar-ucun',
    title: 'Nizə ovuna başlayanlar üçün avadanlıq siyahısı',
    excerpt:
      'İlk tüfəngdən təhlükəsizlik şamandırasına qədər — yeni başlayanın ehtiyac duyduğu əsas dəst.',
    date: '2026-10-14',
    tag: 'Bələdçi',
    image: '/images/cat-spearfishing.png',
    readTime: '7 dəq',
    body: [
      'Başlanğıc üçün 75–90 sm uzunluğunda rezinli tüfəng ən universal seçimdir. Aşağı həcmli maska və uzun üzgəclər nəfəs tutma müddətini artırır.',
      'Şamandıra və bayraq mütləqdir: qayıqlar sizi uzaqdan görməlidir. Heç vaxt tək dalmayın və öz limitlərinizi tədricən artırın.',
    ],
  },
]

export function getNews(slug: string) {
  return news.find((item) => item.slug === slug)
}

export function getPost(slug: string) {
  return posts.find((item) => item.slug === slug)
}

const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']

export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${months[month - 1]} ${year}`
}

export const partners = [
  { name: 'Beuchat', origin: 'Fransa', style: 'serif' },
  { name: 'Kawasaki', origin: 'Yaponiya', style: 'sans' },
  { name: 'Mares', origin: 'İtaliya', style: 'serif' },
  { name: 'Yamaha', origin: 'Yaponiya', style: 'sans' },
  { name: 'Cressi', origin: 'İtaliya', style: 'serif' },
  { name: 'Suzuki Marine', origin: 'Yaponiya', style: 'sans' },
  { name: 'Omer', origin: 'İtaliya', style: 'serif' },
  { name: 'Salvimar', origin: 'İtaliya', style: 'sans' },
  { name: 'Seac', origin: 'İtaliya', style: 'serif' },
  { name: 'Plastimo', origin: 'Fransa', style: 'sans' },
] as const

export const services = [
  {
    title: 'Ölçü və avadanlıq seçimi',
    description:
      'Kostyum qalınlığından üzgəc sərtliyinə qədər — mütəxəssislərimiz sizin suyunuza və təcrübənizə uyğun dəsti seçir.',
  },
  {
    title: 'Servis və təmir',
    description:
      'Regulyatorların illik baxımı, tüfəng rezinlərinin dəyişdirilməsi və mühərriklərin texniki xidməti.',
  },
  {
    title: 'Korporativ təchizat',
    description:
      'Dalğıc mərkəzləri, sahil xidmətləri və dəniz təşkilatları üçün topdan təchizat və sənədləşmə.',
  },
  {
    title: 'Bakı üzrə çatdırılma',
    description:
      'Sifarişlər ofisdən götürülə və ya Bakı daxilində ünvana çatdırıla bilər.',
  },
]
