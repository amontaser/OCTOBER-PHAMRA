import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logoAsset from "@/assets/october-pharma-header-clean.png.asset.json";
import { LanguageToggle } from "@/components/common/LanguageToggle";
import { cn } from "@/lib/utils";

type SubItem = { to: string; hash?: string; label: string; labelAr: string };
type NavItem = {
  to: string;
  key: string;
  exact?: boolean;
  children?: SubItem[];
};

const NAV: NavItem[] = [
  { to: "/", key: "home", exact: true },
  { to: "/who-we-are", key: "who" },
  {
    to: "/products",
    key: "products",
    children: [
      { to: "/products", hash: "pharmaceutical", label: "Pharmaceutical Products", labelAr: "المنتجات الدوائية" },
      { to: "/products", hash: "herbal", label: "Herbal Product", labelAr: "المنتجات العشبية" },
      { to: "/products", hash: "food-supplement", label: "Food Supplement Products", labelAr: "المكمّلات الغذائية" },
      { to: "/products", hash: "cosmeceutical", label: "Cosmeceutical Products", labelAr: "منتجات التجميل العلاجية" },
    ],
  },
  { to: "/leadership", key: "leadership" },
  { to: "/news", key: "news" },
  { to: "/investor-relations", key: "investor" },
  { to: "/contact", key: "contact" },
];

const linkClass =
  "font-sans whitespace-nowrap rounded-md px-3 py-2 text-sm font-normal normal-case tracking-wide text-primary-foreground/90 transition-colors hover:text-primary-foreground hover:bg-white/10";

export function Header() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");


  const [open, setOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-brand text-primary-foreground shadow-md">
      <div className="flex h-20 w-full items-center justify-between gap-4 pl-2 pr-5">
        <Link to="/" className="flex items-center -ms-2" onClick={() => setOpen(false)}>
          <img loading="lazy" decoding="async" src={logoAsset.url} alt={t("brand")} className="h-16 w-auto object-contain" />
        </Link>

        <nav className="hidden flex-nowrap items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.to} className="group relative">
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.exact ?? false }}
                  className={cn(linkClass, "inline-flex items-center gap-1")}
                  activeProps={{ className: "!text-primary-foreground bg-white/15" }}
                >
                  {t(`nav.${item.key}`)}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-6 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="flex w-64 flex-col gap-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.to}
                        hash={child.hash}
                        className="block bg-brand px-4 py-3 text-center text-sm font-normal text-primary-foreground shadow-lg ring-1 ring-white/20 transition hover:bg-brand/80"
                      >
                        {isRtl ? child.labelAr : child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact ?? false }}
                className={linkClass}
                activeProps={{ className: "!text-primary-foreground bg-white/15" }}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            aria-label="Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/30 text-primary-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/20 bg-brand lg:hidden">
          <div className="flex w-full flex-col px-5 py-2">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.to} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileMenu((cur) => (cur === item.key ? null : item.key))
                    }
                    className="flex items-center justify-between rounded-md px-3 py-3 text-start text-sm font-normal normal-case tracking-wide text-primary-foreground/90 hover:bg-white/10"
                  >
                    {t(`nav.${item.key}`)}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        openMobileMenu === item.key && "rotate-180",
                      )}
                    />
                  </button>
                  {openMobileMenu === item.key && (
                    <div className="ms-3 flex flex-col border-s border-white/20 ps-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          hash={child.hash}
                          onClick={() => {
                            setOpen(false);
                            setOpenMobileMenu(null);
                          }}
                          className="block px-3 py-2 text-sm text-primary-foreground/90 hover:bg-white/10"
                        >
                          {isRtl ? child.labelAr : child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.exact ?? false }}
                  onClick={() => setOpen(false)}
                  className="font-sans rounded-md px-3 py-3 text-sm font-normal normal-case tracking-wide text-primary-foreground/90 hover:bg-white/10"
                  activeProps={{ className: "!text-primary-foreground bg-white/15" }}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              ),
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
