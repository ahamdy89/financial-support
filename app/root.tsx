import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Link } from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { App as AntdApp, Button, ConfigProvider, Dropdown } from "antd";
import { I18nProvider, useI18n } from "./i18n";
import { BurgerMenu } from "./components/BurgerMenu";
import styles from "./root.module.css";
import Logo from "../public/images/logo.png";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { t, locale, locales, changeLocale } = useI18n();

  return (
    <ConfigProvider direction={locale.direction}>
      <I18nProvider>
        <AntdApp>
          <div className="min-h-dvh flex flex-col">
            <header
              className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60"
              role="banner"
            >
              <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2"
                  aria-label="Go to home"
                >
                  <div className="w-10 h-10">
                    <img width="100%" src={Logo} alt="logo image" />
                  </div>
                  <span className="font-semibold text-lg">Support Portal</span>
                </Link>
                <nav
                  className="hidden md:flex items-center gap-4 text-sm"
                  aria-label="Primary"
                >
                  <Dropdown
                    trigger={["click"]}
                    placement="bottom"
                    menu={{
                      selectedKeys: [locale.tag],
                      onClick: ({ key }) => changeLocale(key),
                      items: Object.values(locales).map(
                        ({ tag, countryCode, nativeName }) => ({
                          key: tag,
                          label: (
                            <span data-axis-test-id={`language-${tag}-label`}>
                              {countryCode} {nativeName}
                            </span>
                          ),
                        })
                      ),
                    }}
                  >
                    <Button
                      className={`${styles["i18n"]}`}
                      type="text"
                      data-axis-test-id="language-button"
                    >
                      {locale.countryCode} {locale.nativeName}
                    </Button>
                  </Dropdown>
                  <Link to="/" className="hover:text-blue-600">
                    {t("HOME")}
                  </Link>
                  <Link
                    to="/get-started"
                    className="px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {t("APPLY")}
                  </Link>
                </nav>

                <BurgerMenu />
              </div>
            </header>
            <main id="main-content" className="flex-1" role="main">
              <div className="container mx-auto px-4 py-8">
                <Outlet />
              </div>
            </main>
            <footer
              className="border-t py-6 text-center text-sm text-gray-600"
              role="contentinfo"
            >
              <div className="container mx-auto px-4">
                © {new Date().getFullYear()} XDigit.ai. All rights reserved.
              </div>
            </footer>
          </div>
        </AntdApp>
      </I18nProvider>
    </ConfigProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
