import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { a } from "@/assets";
import leadershipBannerAr from "@/assets/images/leadership-banner-ar.png.asset.json";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership — October Pharma" },
      {
        name: "description",
        content:
          "The board and executive committee guiding October Pharma's vision and operations.",
      },
      { property: "og:title", content: "Leadership — October Pharma" },
      { property: "og:description", content: "Guiding innovation, shaping the future of healthcare." },
      { property: "og:url", content: "/leadership" },
      { property: "og:image", content: a.banners_page.leadership.img },
    ],
    links: [{ rel: "canonical", href: "/leadership" }],
  }),
  component: LeadershipPage,
});

interface Person {
  name: string;
  role: string;
}

const LEADERSHIP_EN: Person[] = [
  { name: "Mr. Sayed Zakaria Elabahi", role: "Chairman — Non-Executive" },
  { name: "Dr. Ahmed Abdel Raouf Abou El Hassan", role: "Managing Director — Executive" },
];

const LEADERSHIP_AR: Person[] = [
  { name: "الأستاذ/ سيد زكريا البهي", role: "رئيس مجلس الإدارة — غير تنفيذي" },
  { name: "الدكتور/ أحمد عبد الرءوف أبو الحسن", role: "العضو المنتدب — تنفيذي" },
];

const BOARD_EN: Person[] = [
  { name: "Mr. Fattouh Mohamed Salama", role: "Board Member — Non-Executive" },
  { name: "Ms. Enas Salah Elsafty", role: "Board Member — Non-Executive" },
  { name: "Mr. Amr Ben Abdel Aziz ElJalal", role: "Board Member — Non-Executive" },
  { name: "Mr. Saad Abd Rabou Elzenainy", role: "Board Member — Non-Executive" },
  { name: "Mr. Saeed Khalfan Mohamed Salem Elmararr", role: "Board Member — Non-Executive" },
  { name: "Eng. Adnan Talaal Amin Ghazawi", role: "Board Member — Non-Executive" },
  { name: "Mr. Ahmed Samir Abdel Kader Elsebaei", role: "Board Member — Non-Executive" },
  { name: "Dr. Sherif Kamal Eldin Mohamed Hosny", role: "Board Member — Independent" },
  { name: "Dr. Ola Abdel Kader Ibrahim", role: "Board Member — Independent" },
];

const BOARD_AR: Person[] = [
  { name: "الأستاذ/ فتوح محمد سلامة", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "الأستاذة/ إيناس صلاح الصفتي", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "الأستاذ/ عمرو بن عبد العزيز الجلال", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "الأستاذ/ سعد الدين عبد ربه الزنيني", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "الأستاذ/ سعيد خلفان محمد سالم المرر", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "المهندس/ عدنان طلال أمين غزاوي", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "الأستاذ/ أحمد سمير عبد القادر السباعي", role: "عضو مجلس إدارة — غير تنفيذي" },
  { name: "الدكتور/ شريف كمال الدين محمد حسني", role: "عضو مجلس إدارة — مستقل" },
  { name: "الدكتورة/ علا عبد القادر إبراهيم", role: "عضو مجلس إدارة — مستقل" },
];

function PersonRow({ person }: { person: Person }) {
  return (
    <div className="flex items-center gap-6 py-4">
      <img loading="lazy" decoding="async"
        src={a.leaders[0]}
        alt=""
        className="h-24 w-20 flex-shrink-0 rounded-xl object-cover sm:h-28 sm:w-24"
      />
      <div>
        <h3 className="text-lg font-bold text-foreground sm:text-xl">{person.name}</h3>
        <p className="mt-1 text-sm text-brand">{person.role}</p>
      </div>
    </div>
  );
}

function LeadershipPage() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const leadership = isRtl ? LEADERSHIP_AR : LEADERSHIP_EN;
  const board = isRtl ? BOARD_AR : BOARD_EN;

  const T = {
    leadershipTitle: isRtl ? "القيادة" : "LEADERSHIP",
    leadershipIntro: isRtl
      ? "في أكتوبر فارما، تُمثّل القيادة القوية أساس نجاحنا. تلتزم فرق القيادة لدينا، بقيادة رؤية واضحة وخبرة عميقة في الصناعة، بدفع الابتكار وصون أعلى معايير الأخلاق والنهوض بالرعاية الصحية في مصر والمنطقة."
      : "At October Pharma, strong leadership is the foundation of our success. Guided by a clear vision and deep industry expertise, our leadership teams are committed to driving innovation, upholding the highest standards of ethics, and advancing healthcare across Egypt and the region.",
    boardTitle: isRtl ? "مجلس الإدارة" : "BOARD OF DIRECTORS",
    boardIntro: isRtl
      ? "يلعب مجلس الإدارة دورًا محوريًا في تحديد التوجّه الاستراتيجي والرؤية طويلة المدى لأكتوبر فارما. ويضمّ نخبة من المهنيين وخبراء الصناعة، ويعمل على تعزيز المساءلة والحوكمة والنمو المستدام بما يتوافق مع قيم الشركة وأهدافها."
      : "The Board of Directors plays a critical role in setting October Pharma's strategic direction and long-term vision. Comprising seasoned professionals and industry experts, the board ensures accountability, governance, and sustainable growth while aligning business operations with the company's values and purpose.",
    bannerSubtitle: isRtl ? (
      <>
        نقود الابتكار، ونصنع
        <br className="hidden sm:block" />
        مستقبل الرعاية الصحية.
      </>
    ) : (
      <>
        Guiding innovation, shaping
        <br className="hidden sm:block" />
        the future of healthcare.
      </>
    ),
  };

  return (
    <SiteLayout>
      {/* Banner */}
      <section className="relative">
        <div className="relative w-full">
          <img loading="lazy" decoding="async"
            src={isRtl ? leadershipBannerAr.url : a.banners_page.leadership.img}
            alt=""
            className="block h-auto w-full"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="container-page grid w-full grid-cols-12">
              <div
                className={cn(
                  "col-span-4 col-start-9 pl-6 sm:pl-12 md:pl-16",
                  isRtl && "text-right",
                )}
              >
                <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight text-brand sm:text-[3.75rem] md:text-[5rem]">
                  {T.leadershipTitle}
                </h1>
                <p className="mt-3 max-w-sm text-sm text-foreground sm:mt-5 sm:text-base">
                  {T.bannerSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white" dir={isRtl ? "rtl" : "ltr"}>
        <div className="container-page max-w-5xl py-16">
          <h2 className="text-2xl font-bold text-brand sm:text-3xl">{T.leadershipTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
            {T.leadershipIntro}
          </p>

          <div className="mt-8 divide-y divide-foreground/10">
            {leadership.map((p) => (
              <PersonRow key={p.name} person={p} />
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-bold text-brand sm:text-3xl">{T.boardTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">{T.boardIntro}</p>

          <div className="mt-8 divide-y divide-foreground/10">
            {board.map((p) => (
              <PersonRow key={p.name} person={p} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
