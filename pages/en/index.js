import Head from 'next/head'
import Link from 'next/link'
import MasterPage from '../../components/masterpage-eng'
import Header from '../../components/header-eng'
import Footer from '../../components/footer-eng'
import Navigation from '../../components/navigation-eng'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHourglassStart,faCheck,faFileAlt,faFile,faImages,faChevronRight,faChevronLeft,faPencilAlt,faBalanceScale } from '@fortawesome/free-solid-svg-icons'

const Anasayfa = () => (
  <div>
    <Head>
      <title>HEPDAK | Association for Evaluation and Accreditation of Nursing Education Programs</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width"/>
      <meta name="description" content="HEPDAK olarak amacımız; hemşirelik eğitim programları için akreditasyon, değerlendirme vebilgilendirme çalışmaları yaparak Türkiye'de hemşirelik eğitiminin kalitesinin yükseltilmesine, daha iyi eğitilmiş ve daha nitelikli hemşireler yetiştirilerek güvenli ve etkili bakım sunulması ve toplumun sağlığının geliştirilmesine katkıda bulunmaktır."/>
      <meta name="keywords" content="hepdak,eğitim,uzaktan,değerlendirme,akreditasyon,hemşirelik,hemşirelik eğitim programları,eğitim programları,hemşirelik akreditasyon,dernek,hemşirelik dernek,akreditasyon dernek,değerlendirme,uzaktan eğitim,çalıştay,hepdak çalıştay"/>
      <link rel="icon" href="img/faviconnew.png"/>
      <link href="http://fonts.cdnfonts.com/css/gotham" rel="stylesheet"/>
      <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.16.0/umd/popper.min.js"></script>
      <script src="js/bootstrap.js"></script>
    </Head>
    <Header/>
    <Navigation/>
    {/*
    <div className="home-duyuru">
      <Link href="https://www.hegk2025.com" target="_blank">
      <img className="slider-full-img" src="img/kongre-en.jpg"/>
      </Link>
    </div>
    */}
    <div className="main-top">
      <div className="main-top-nav">
        <ul className="main-top-akredite">
          <li className="nav-item">
            <div><img className="main-bottom-tanınma" src="img/duyurular/YOKAK_tescil.png" title="Yükseköğretim Akademik Değerlendirme ve Kalite Geliştirme Komisyonu"/></div>
          </li>
          <li className="nav-item">
            <div><img className="main-bottom-tanınma" src="img/duyurular/CEENQA_tescil.png" title="Yükseköğretim Akademik Değerlendirme ve Kalite Geliştirme Komisyonu"/></div>
          </li>
          <li className="nav-item">
            <div><img className="main-bottom-tanınma" src="img/duyurular/INQAAHE_tescil.png" title="Yükseköğretim Akademik Değerlendirme ve Kalite Geliştirme Komisyonu"/></div>
          </li>
        </ul>
      </div>
      <div className="tab-content">
        <div className="tab-pane active" id="son">
          <div className="main-top-one">
            <div id="carouselExampleControls" className="carousel slide" data-ride="carousel">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <Link href="../doc/en/2026-meeting-calendar.pdf" target="_blank">
                    <div className="main-top-one-content-full"><img className="slider-full-img" src="../img/banner/2026/en/toplanti-takvim.jpeg"/></div>
                  </Link>
                </div>
                <div className="carousel-item">
                  <Link href="../doc/en/2026-training-calendar.pdf" target="_blank">
                    <div className="main-top-one-content-full"><img className="slider-full-img" src="../img/banner/2026/en/egitim-takvim.jpeg"/></div>
                  </Link>
                </div> 
                <div className="carousel-item">
                  <Link href="../doc/2025-2029-eylem-plani.pdf" target="_blank">
                    <div className="main-top-one-content-full"><img className="slider-full-img" src="img/banner/en/2025-eylem-plani.jpeg"/></div>
                  </Link>
                </div>
                <div className="carousel-item">
                  <Link href="../doc/en/hepdak-hemed.pdf" target="_blank">
                    <div className="main-top-one-content-full"><img className="slider-full-img" src="img/banner/en/2025-hepdak-hemed.jpeg"/></div>
                  </Link>
                </div>                
                <div className="carousel-item">
                  <div className="main-top-one-content-full"><img className="slider-full-img" src="img/banner/en/hepdak-registration.png"/></div>
                </div>

                
                {/*
                *** Desing 5 ***
                <div className="carousel-item">
                  <Link href="https://www.youtube.com/channel/UC96oXHHypl1WFXpOkvwwj9A"><a target="_blank">
                    <div className="main-top-one-content-full"><img className="slider-full-img" src="img/duyurular/youtube-duyuru.png"/></div>
                  </a></Link>
                </div>
                *** Design 4 ***
                <div className="carousel-item">
                  <div className="main-top-one-title">TAKIM BAŞKANLARI TOPLANTISI 2021</div>
                  <div className="main-top-one-content">2020-2021 HEPDAK Akreditasyon sürecinde çevrimiçi olarak gerçekleştirilen ziyaretlerdeki beş takım başkanı ve HEPDAK Yönetim Kurulu üyeleri 07 Ocak 2021 tarihinde çevrimiçi olarak yapılan toplantıda bir araya geldi. Takım başkanları ve Yönetim Kurulu üyeleri özellikle çevrimiçi ziyaret sürecinin yanı sıra tüm ziyaret süreci ile ilgili olarak karşılıklı bilgi alışverişinde bulundu.</div>
                </div>
                *** Desing 3 ***
                <div className="carousel-item">
                  <Link href="/cevrimici_degerlendirici_egitimi"><a target="_blank">
                    <div className="main-top-one-title">ÇEVRİMİÇİ DEĞERLENDİRİCİ EĞİTİMİ</div>
                    <div className="main-top-one-content">
                      <div className="main-top-one-content-side">
                        <div className="main-top-one-content-one">
                          <p>HEPDAK, tarafından 10-12 Ağustos 2020 tarihinde Zoom üzerinden “Çevrimiçi Değerlendirici Eğitimi” yapılmıştır. Eğitime 15 eski değerlendirici, 17 yeni değerlendirici adayı olmak üzere toplam 32 öğretim üyesi katılmıştır...</p>
                        </div>
                        <div className="main-top-one-content-two">
                          <img className="slider-img" src="img/degerlendirici_egitim_5/toplanti_1.png"/>
                        </div>
                      </div>
                    </div>
                    <div className="main-top-one-continue">Devamı -></div>
                  </a></Link>
                </div>
                *** Design 2 ***
                <div className="carousel-item">
                  <Link href="/doc/CEENQA_Application_HEPDAK_Decision.pdf"><a target="_blank">
                    <div className="main-top-one-title">CEENQA ÜYELİĞİ HAKKINDA</div>
                    <div className="main-top-one-content"><p>HEPDAK, 15 Mayıs 2020 tarihinden itibaren CEENQA - Central and Eastern European Network of Quality Assurance Agencies in Higher Education'ın tam üyesidir.</p></div>
                    <div className="main-top-one-continue">Devamı -></div>
                  </a></Link>
                </div>
                *** Design 1 ***
                <div className="carousel-item">
                  <Link href="https://yokak.gov.tr/akreditasyon-kuruluslari/tescil-suresi-devam-edenler"><a target="_blank">
                    <div className="main-top-one-title">HEPDAK, 2023 YILINA KADAR TESCİL EDİLDİ</div>
                    <div className="main-top-one-content">Hemşirelik Eğitim Programları Değerlendirme ve Akreditasyon Derneği (HEPDAK) Yükseköğretim Kalite Kurulu tarafından 25.12.2023 tarihine kadar beş yıllığına tescil edilmiştir.</div>
                  </a></Link>
                </div>
                */}
              </div>
              <a className="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
                <span aria-hidden="true"><FontAwesomeIcon className="main-carousel-icon" icon={faChevronLeft}/></span>
                <span className="sr-only">Previous</span>
              </a>
              <a className="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
                <span aria-hidden="true"><FontAwesomeIcon className="main-carousel-icon" icon={faChevronRight}/></span>
                <span className="sr-only">Next</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
 
    <div className="main-new">
      <div className="main-new-block col-md-4 col-sm-12">
        <div className="main-new-block-alt">
          <div className="main-block-title">
            <div className="block-title-main">News</div>
            <div className="block-title-all"><Link href="en/all-news">All News</Link></div>
          </div>

          <Link href="en/all-news#121225" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">12</div>
              <div className="date-month">December</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEMDEK Meeting</div>
          </div>
          </Link>

          <Link href="en/all-news#031225" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">03</div>
              <div className="date-month">December</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">Webinar: Social Determinants of Health and Nursing Education</div>
          </div>
          </Link>

          <Link href="en/all-news#28291125" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">28-29</div>
              <div className="date-month">November</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">SABDEK General Assembly Meeting</div>
          </div>
          </Link>

          <Link href="en/all-news#06071125" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">06-07</div>
              <div className="date-month">November</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEPDAK 13th Institutional Training Workshop</div>
          </div>
          </Link>

          <Link href="en/all-news#171025" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">17</div>
              <div className="date-month">October</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">STAR Accreditation Agency Conference</div>
          </div>
          </Link>

          <Link href="en/all-news#141025" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">14</div>
              <div className="date-month">October</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">Higher Education Quality Board (YÖKAK) Stakeholder Meeting</div>
          </div>
          </Link>

          <Link href="en/all-news#041025" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">04</div>
              <div className="date-month">October</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEPDAK 2025 Student Evaluator Training Held</div>
          </div>
          </Link>

          <Link href="en/all-news#290925" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">29</div>
              <div className="date-month">September</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">Ondokuz Mayıs University Accreditation Certificate Ceremony</div>
          </div>
          </Link>

          <Link href="en/all-news#17190925" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">17-19</div>
              <div className="date-month">September</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">The 2nd International Congress on the Future of Nursing Education</div>
          </div>
          </Link>

          <Link href="en/all-news#190625" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">19</div>
              <div className="date-month">June</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEPDAK 2025 Meetings with Evaluation Teams</div>
          </div>
          </Link>

          <Link href="en/all-news#30310525" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">30-31</div>
              <div className="date-month">May</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEPDAK 2025 Evaluator Training</div>
          </div>
          </Link>

          <Link href="en/all-news#270525" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">27</div>
              <div className="date-month">May</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEPDAK Held a Refresher Workshop for Evaluator Training</div>
          </div>
          </Link>

          <Link href="en/all-news#300425" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">30</div>
              <div className="date-month">April</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">A monitoring visit organized by YÖKAK</div>
          </div>
          </Link>

          <Link href="en/all-news#260225" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">26</div>
              <div className="date-month">February</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">Meetings with Applicant Institution Directors</div>
          </div>
          </Link>

          <Link href="en/all-news#190225" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">19</div>
              <div className="date-month">February</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">Evaluation Meeting with Institutions Visited for Accreditation</div>
          </div>
          </Link>

          <Link href="en/all-news#070125" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day">07</div>
              <div className="date-month">January</div>
              <div className="date-year">2025</div>
            </div>
            <div className="block-subtitle-text">HEPDAK Team Leaders Meeting - 8</div>
          </div>
          </Link>
          
        </div>
      </div>
      <div className="main-new-block col-md-4 col-sm-12">
        <div className="main-new-block-alt">
          <div className="main-block-title">
            <div className="block-title-main">Announcements</div>
            <div className="block-title-all"><a href="/#">All Announcements</a></div>
          </div>

          <Link href="doc/en/2026-meeting-calendar.pdf" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day"></div>
              <div className="date-month">26'</div>
              <div className="date-year">Calendar</div>
            </div>
            <div className="block-subtitle-text">HEPDAK Meeting Calendar 2026</div>
          </div>
          </Link>

          <Link href="doc/en/2026-training-calendar.pdf" legacyBehavior>
          <div className="main-block-subtitle">
            <div className="block-subtitle-date">
              <div className="date-day"></div>
              <div className="date-month">26'</div>
              <div className="date-year">Calendar</div>
            </div>
            <div className="block-subtitle-text">HEPDAK Training Calendar 2026</div>
          </div>
          </Link>

        </div>
      </div>
      <div className="main-new-block col-md-4 col-sm-12">
        <div className="main-new-block-alt">
          <div className="main-block-title">
            <div className="block-title-main">Events</div>
            <div className="block-title-all"><a href="/#">All Events</a></div>
          </div>

        </div>
      </div>
    </div>
    
    <Footer/>
  </div>
)
export default Anasayfa
  