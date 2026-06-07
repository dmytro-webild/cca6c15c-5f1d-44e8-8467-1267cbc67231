"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Compass, Globe, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "الرئيسية",
          id: "#hero",
        },
        {
          name: "خدماتنا",
          id: "#features",
        },
        {
          name: "باقاتنا",
          id: "#products",
        },
        {
          name: "شهادات العملاء",
          id: "#testimonials",
        },
        {
          name: "اتصل بنا",
          id: "#contact",
        },
      ]}
      button={{
        text: "اتصل الآن: 092-3112680",
        href: "tel:0923112680",
      }}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=sqevr0"
      logoAlt="مواكب للسياحة شعار"
      brandName="مواكب للسياحة"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="وجهتك الموثوقة للحج والعمرة والرحلات السياحية"
      description="نقدم تجارب سفر استثنائية مع خدمة عملاء لا مثيل لها، لرحلة مريحة وذكريات لا تُنسى."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-praying-sunlit-room-illustration_23-2151986499.jpg",
          imageAlt: "مكة المكرمة الكعبة المشرفة والحجاج",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/ancient-ribbons_181624-21043.jpg",
          imageAlt: "المدينة المنورة المسجد النبوي",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/illustration-egyptian-city_23-2151852282.jpg",
          imageAlt: "أفق دبي الحديث",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rock-formations-goblin-state-park-near-hanksville-utah-usa_181624-31737.jpg",
          imageAlt: "أهرامات الجيزة في مصر",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/monochrome-view-petra-world-heritage-day_23-2151360270.jpg",
          imageAlt: "مدينة البتراء الأثرية في الأردن",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/domed-building_1122-818.jpg",
          imageAlt: "مسجد السلطان أحمد في اسطنبول",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-visiting-luxurious-city-dubai_23-2151328558.jpg",
          imageAlt: "الحجاج يطوفون حول الكعبة",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blue-yellow-mosque-ruins-surrounded-by-greenery-wood-eastern-turkey_181624-46331.jpg",
          imageAlt: "قبة الصخرة في القدس",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/toronto-sunrise_649448-3410.jpg",
          imageAlt: "برج إيفل في باريس",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/space-needle-tower-seattle_181624-319.jpg",
          imageAlt: "الكولوسيوم في روما",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/runners-training-marathon_23-2149284962.jpg",
          imageAlt: "بيغ بن في لندن",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/drone-aerial-view-sea-rocks-olympiada-halkidiki-greece_1268-16130.jpg",
          imageAlt: "سانتوريني في اليونان",
        },
      ]}
      tag="خبرة 4.3 نجوم في جوجل"
      tagAnimation="slide-up"
      buttons={[
        {
          text: "اكتشف باقاتنا",
          href: "#products",
        },
        {
          text: "احجز الآن",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      carouselPosition="right"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/half-length-shot-cheerful-senior-man-smiles-happily-with-white-teeth-wears-optical-glasses-sweater-isolated-brown-wall_273609-44148.jpg",
          alt: "صورة عميل سعيد 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/religious-arabic-woman-has-cheerful-expression-covers-head-with-white-hijab-wears-denim-jacket-holds-chin-looks-away-stands-against-purple-wall-people-ethnicity-faith-concept_273609-26326.jpg",
          alt: "صورة عميل سعيد 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-hispanic-man-smiling-confident-standing-street_839833-34244.jpg",
          alt: "صورة عميل سعيد 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-family-enjoying-trips_23-2149176487.jpg",
          alt: "صورة عميل سعيد 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-excited-professional-celebrating-success_1262-20221.jpg",
          alt: "صورة عميل سعيد 5",
        },
      ]}
      avatarText="أكثر من 2000 عميل راضٍ"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/man-praying-sunlit-room-illustration_23-2151986499.jpg",
          alt: "Mecca Kaaba pilgrims praying",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/ancient-ribbons_181624-21043.jpg",
          alt: "Madinah Prophet's Mosque dome",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/illustration-egyptian-city_23-2151852282.jpg",
          alt: "Dubai modern skyline desert sunset",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/rock-formations-goblin-state-park-near-hanksville-utah-usa_181624-31737.jpg",
          alt: "Egyptian pyramids Giza ancient wonder",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/monochrome-view-petra-world-heritage-day_23-2151360270.jpg",
          alt: "Jordan Petra ancient city treasury",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="من نحن - مواكب للخدمات السياحية"
      description={[
        "في مواكب للسياحة، نلتزم بتقديم أرقى خدمات الحج والعمرة والرحلات السياحية لضمان راحة وسعادة عملائنا. خبرتنا الواسعة في تنظيم الرحلات تجعلنا خيارك الأول لتجربة سفر لا تُنسى.",
        "نحن نؤمن بأن كل رحلة هي قصة، ونسعى لجعل قصتك مليئة باللحظات الثمينة. من التخطيط الدقيق إلى التنفيذ السلس، نحن هنا في كل خطوة.",
      ]}
      buttons={[
        {
          text: "اعرف المزيد",
          href: "#features",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Globe,
          title: "وجهات عالمية متنوعة",
          description: "استكشف العالم معنا مع خيارات سفر متعددة تناسب جميع الأذواق.",
        },
        {
          icon: Compass,
          title: "إرشاد ودعم شامل",
          description: "فريقنا المتخصص يوفر لك الإرشاد والدعم في كل مراحل رحلتك.",
        },
        {
          icon: ShieldCheck,
          title: "أمان وراحة مضمونة",
          description: "نحرص على توفير أعلى معايير الأمان والراحة لتجربة سفر خالية من القلق.",
        },
      ]}
      title="لماذا تختار مواكب؟"
      description="نقدم خدمات متكاملة تضمن لك رحلة آمنة ومريحة وممتعة."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "60+",
          title: "عميل راضٍ",
          description: "تقييمات ممتازة ومراجعات إيجابية من عملائنا السعداء.",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-having-fun-by-sea-side_23-2149346976.jpg",
          imageAlt: "أشخاص سعداء يسافرون",
        },
        {
          id: "m2",
          value: "2000+",
          title: "رحلة حج وعمرة ناجحة",
          description: "أكثر من ألفي حاج ومعتمر وثقوا بنا لرحلتهم المقدسة.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-visiting-luxurious-city-dubai_23-2151328552.jpg",
          imageAlt: "حجاج حول الكعبة",
        },
        {
          id: "m3",
          value: "10+",
          title: "سنوات خبرة",
          description: "عقد من الخبرة في تنظيم الرحلات السياحية والحج والعمرة.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-working-as-travel-agent_23-2150433364.jpg",
          imageAlt: "وكلاء سفر محترفون",
        },
      ]}
      title="أرقام تتحدث عن نجاحنا"
      description="نفخر بسجلنا الحافل من الرحلات الناجحة والعملاء الراضين."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "عادل رمضان",
          handle: "@AdelRamadan",
          testimonial: "بكل صدق اسم ومعني 'مواكب' الشكر للشركة وكل العاملين بها وتحية خاصة لجميع المناديب في امعيتيقة وجدة والمدينة ومكة كانوا في الخدمة والموعد علي مدار الساعة وشكرا.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-old-man-with-long-beard-chair_23-2149833683.jpg",
          imageAlt: "صورة عادل رمضان",
        },
        {
          id: "t2",
          name: "معاذ فريد",
          handle: "@MoaadFarid",
          testimonial: "ما شاء الله تعبناهم معانا لكن الحق ما شاء الله.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-muslim-woman-pretty-young-woman-grey-hijab-with-good-make-up-looking-camera-smiling-standing-park-trees-background-beauty-happiness-concept_74855-21331.jpg",
          imageAlt: "صورة معاذ فريد",
        },
        {
          id: "t3",
          name: "محمد علي المقطوف",
          handle: "@MohamedAli",
          testimonial: "ربي يبارك أقوى شركة في ليبيا مصداقية وخدمات.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-andsome-business-man_23-2148479508.jpg",
          imageAlt: "صورة محمد علي المقطوف",
        },
        {
          id: "t4",
          name: "فاطمة أحمد",
          handle: "@FatimaAhmad",
          testimonial: "رحلة العمر كانت بفضل مواكب للسياحة، تنظيم رائع ومتابعة ممتازة. شكرًا لكم من القلب على كل شيء.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-multi-generational-family-sharing-house-due-unaffordable-price-increase-housing-market_23-2151490337.jpg",
          imageAlt: "صورة فاطمة أحمد",
        },
        {
          id: "t5",
          name: "يوسف سالم",
          handle: "@YousefSalem",
          testimonial: "خدمة عملاء ممتازة وباقات متنوعة تناسب الجميع. أنصح بالتعامل معهم لمن يبحث عن جودة واحترافية.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/helpdesk-support-information-support-concept_53876-121537.jpg",
          imageAlt: "صورة يوسف سالم",
        },
        {
          id: "t6",
          name: "ليلى خالد",
          handle: "@LaylaKhaled",
          testimonial: "كانت رحلة العمرة منظمة بشكل رائع، كل شيء سار بسلاسة ولم نواجه أي مشكلة. شكراً لفريق مواكب.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-fair-haired-woman-knited-hat-sweater-smiling-violet_176420-7668.jpg",
          imageAlt: "صورة ليلى خالد",
        },
      ]}
      showRating={true}
      title="ماذا يقول عملاؤنا؟"
      description="تقييم 4.3 نجوم على جوجل يعكس التزامنا بالتميز."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "p1",
          name: "باقة الحج الاقتصادي",
          price: "تبدأ من 8500 د.ل",
          variant: "رحلة 14 يوم",
          imageSrc: "http://img.b2bpic.net/free-photo/cowboy-background-with-spur-accessories_52683-87190.jpg",
          imageAlt: "باقة الحج الاقتصادي",
        },
        {
          id: "p2",
          name: "باقة العمرة المميزة",
          price: "تبدأ من 4500 د.ل",
          variant: "رحلة 7 أيام",
          imageSrc: "http://img.b2bpic.net/free-photo/women-wearing-hijab-having-good-time_23-2149255316.jpg",
          imageAlt: "باقة العمرة المميزة",
        },
        {
          id: "p3",
          name: "جولة أوروبية كلاسيكية",
          price: "تبدأ من 6000 د.ل",
          variant: "10 أيام / 3 دول",
          imageSrc: "http://img.b2bpic.net/free-photo/man-hugging-woman-near-fence_23-2147744616.jpg",
          imageAlt: "جولة أوروبية كلاسيكية",
        },
        {
          id: "p4",
          name: "مغامرة آسيوية استوائية",
          price: "تبدأ من 5500 د.ل",
          variant: "8 أيام / شواطئ وجزر",
          imageSrc: "http://img.b2bpic.net/free-photo/lady-ocean-summertime-woman-vacation_1232-3861.jpg",
          imageAlt: "مغامرة آسيوية استوائية",
        },
        {
          id: "p5",
          name: "استكشاف الشرق الأوسط",
          price: "تبدأ من 7000 د.ل",
          variant: "12 يوم / مدن تاريخية",
          imageSrc: "http://img.b2bpic.net/free-photo/traveling-with-off-road-car_23-2151472962.jpg",
          imageAlt: "استكشاف الشرق الأوسط",
        },
        {
          id: "p6",
          name: "رحلات مخصصة VIP",
          price: "حسب الطلب",
          variant: "تصميم رحلتك",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-looking-tablet_1169-184.jpg",
          imageAlt: "رحلات مخصصة VIP",
        },
      ]}
      title="باقات الحج والعمرة والرحلات السياحية"
      description="اختر باقتك المثالية من بين مجموعة واسعة من الخيارات المصممة لتناسب احتياجاتك وميزانيتك."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "كيف يمكنني حجز رحلة حج أو عمرة؟",
          content: "يمكنك الحجز عبر التواصل معنا مباشرة على رقم الهاتف الموضح، أو زيارة مكتبنا، أو تعبئة نموذج طلب عرض سعر على الموقع.",
        },
        {
          id: "q2",
          title: "ما هي الأوراق المطلوبة لتأشيرة الحج والعمرة؟",
          content: "نحتاج إلى جواز سفر ساري المفعول، صور شخصية حديثة، شهادة تطعيمات، وأوراق أخرى حسب متطلبات السفارة. سيقوم فريقنا بإرشادك خلال العملية.",
        },
        {
          id: "q3",
          title: "هل تقدمون خطط دفع ميسرة للباقات؟",
          content: "نعم، نقدم خيارات دفع مرنة تتناسب مع ميزانيتك. يرجى الاتصال بفريق المبيعات لدينا لمناقشة التفاصيل.",
        },
        {
          id: "q4",
          title: "ماذا تشمل باقاتكم السياحية؟",
          content: "باقاتنا السياحية تشمل عادة تذاكر الطيران، الإقامة في فنادق مختارة، وجولات سياحية مع مرشدين محترفين، بالإضافة إلى التأمين على السفر.",
        },
        {
          id: "q5",
          title: "هل يمكن تخصيص الرحلات؟",
          content: "بالتأكيد! نقدم خدمة تصميم رحلات خاصة لتلبية رغباتكم واحتياجاتكم الفردية، سواء كانت رحلات عائلية، شهر عسل، أو مغامرات خاصة.",
        },
      ]}
      title="الأسئلة الشائعة"
      description="نجيب عن استفساراتك الأكثر تكرارًا حول خدماتنا."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="فريق مواكب للسياحة جاهز لمساعدتك في التخطيط لرحلتك القادمة. اتصل بنا أو اطلب عرض سعر."
      buttons={[
        {
          text: "اتصل بنا: 092-3112680",
          href: "tel:0923112680",
        },
        {
          text: "اطلب عرض سعر",
          href: "#contact",
        },
      ]}
      title="تواصل معنا اليوم"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/chicago-dusk_649448-5107.jpg"
      imageAlt="خلفية سفر عالمية"
      videoAriaLabel="فيديو تذييل الموقع"
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=sqevr0"
      logoAlt="شعار مواكب للسياحة"
      logoText="مواكب للسياحة"
      columns={[
        {
          title: "الشركة",
          items: [
            {
              label: "الرئيسية",
              href: "#hero",
            },
            {
              label: "من نحن",
              href: "#about",
            },
            {
              label: "خدماتنا",
              href: "#features",
            },
          ],
        },
        {
          title: "الدعم",
          items: [
            {
              label: "الأسئلة الشائعة",
              href: "#faq",
            },
            {
              label: "اتصل بنا",
              href: "#contact",
            },
          ],
        },
        {
          title: "الباقات",
          items: [
            {
              label: "باقات الحج",
              href: "#products",
            },
            {
              label: "باقات العمرة",
              href: "#products",
            },
            {
              label: "الرحلات السياحية",
              href: "#products",
            },
          ],
        },
      ]}
      copyrightText="© 2024 مواكب للسياحة. جميع الحقوق محفوظة."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
