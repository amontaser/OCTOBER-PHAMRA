import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { a } from "@/assets";

export function Footer() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const navLinks = [
    { to: "/", key: "home" },
    { to: "/who-we-are", key: "who" },
    { to: "/products", key: "products" },
    { to: "/leadership", key: "leadership" },
    { to: "/news", key: "news" },
    { to: "/investor-relations", key: "investor" },
    { to: "/contact", key: "contact" },
  ] as const;

  const addressLines = t("contact.officeAddress").split("\n");
  const firstLine = addressLines[0];
  const restAddress = addressLines.slice(1).join("\n");

  return (
    <footer className="bg-[#414042] text-white" dir={isRtl ? "rtl" : "ltr"}>
      <div className="container-page py-14">
        <div className="grid gap-12 lg:grid-cols-[auto_1fr_auto] lg:gap-16">
          {/* LEFT: Logo + tagline */}
          <div className="flex items-start gap-6">
            <img loading="lazy" decoding="async" src={a.logoFooter} alt={t("brand")} className="h-16 w-auto" />
            <p className="mt-5 text-sm text-white">
              {t("footer.tagline")}
            </p>
          </div>

          {/* CENTER: Categories + Follow us */}
          <div>
            <h3 className="text-base font-bold text-white">
              {t("footer.categories")}
            </h3>
            <ul className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-white">
              {navLinks.map((l, i) => (
                <li key={l.to} className="flex items-center gap-2">
                  <Link to={l.to} className="hover:opacity-80">
                    {t(`nav.${l.key}`)}
                  </Link>
                  {i < navLinks.length - 1 && (
                    <span className="opacity-60">|</span>
                  )}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-base font-bold text-white">
              {t("footer.follow")}
            </h3>
            <div className="mt-3 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
              >
                <img loading="lazy" decoding="async" src={a.social.facebook} alt="" className="h-9 w-9" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
              >
                <img loading="lazy" decoding="async" src={a.social.instagram} alt="" className="h-9 w-9" />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
              >
                <img loading="lazy" decoding="async" src={a.social.x} alt="" className="h-9 w-9" />
              </a>
            </div>
          </div>

          {/* RIGHT: Contact Us */}
          <div className="min-w-[280px]">
            <h3 className="text-base font-bold text-white">
              {t("footer.contact")}
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-white">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <img loading="lazy" decoding="async" src={a.contactIcons.location} alt="" className="h-4 w-4" />
                </span>
                <span className="whitespace-pre-line leading-relaxed">
                  <span className="font-bold">{t("footer.headOffice")} </span>
                  {firstLine}
                  {restAddress ? `\n${restAddress}` : ""}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <img loading="lazy" decoding="async" src={a.contactIcons.mail} alt="" className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-bold">{t("footer.emailLabel")} </span>
                  <a href={`mailto:${t("contact.email")}`} className="hover:opacity-80">
                    {t("contact.email")}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <img loading="lazy" decoding="async" src={a.contactIcons.website} alt="" className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-bold">{t("footer.websiteLabel")} </span>
                  {t("contact.website")}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <img loading="lazy" decoding="async" src={a.contactIcons.phone} alt="" className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-bold">{t("footer.phoneLabel")} </span>
                  <span dir="ltr">{t("contact.phone")}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <img loading="lazy" decoding="async" src={a.contactIcons.fax} alt="" className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-bold">{t("footer.faxLabel")} </span>
                  <span dir="ltr">{t("contact.fax")}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="container-page py-5 text-center text-sm text-white">
          <p>{t("footer.copyright")}</p>
          <p className="mt-1">
            {t("footer.designedByPrefix")}{" "}
            <a
              href="https://christinedesigns.info/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
            >
              {t("footer.designedByName")}
            </a>{" "}
            {t("footer.designedBySuffix")}{" "}
            <a
              href="https://www.egidegypt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
            >
              EGID
            </a>
            {t("footer.period")}
          </p>
        </div>
      </div>
    </footer>
  );
}
