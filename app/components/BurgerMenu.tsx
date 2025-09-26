import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Button, Dropdown } from "antd";
import { useI18n } from "~/i18n";
import styles from "./BurgerMenu.module.css";

interface BurgerMenuProps {
  className?: string;
}

export function BurgerMenu({ className }: BurgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t, locale, locales, changeLocale } = useI18n();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        closeMenu();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <button
        className={`${styles.burgerButton} ${className || ""}`}
        onClick={toggleMenu}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
      >
        <span className={`${styles.burgerLine} ${isOpen ? styles.open : ""}`}></span>
        <span className={`${styles.burgerLine} ${isOpen ? styles.open : ""}`}></span>
        <span className={`${styles.burgerLine} ${isOpen ? styles.open : ""}`}></span>
      </button>

      {isOpen && (
        <div 
          className={styles.overlay} 
          onClick={closeMenu}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
        >
          <div 
            className={styles.menu} 
            onClick={(e) => e.stopPropagation()}
            id="mobile-navigation-menu"
          >
            <div className={styles.menuHeader}>
              <h3 id="mobile-menu-title" className={styles.menuTitle}>Menu</h3>
            </div>
            
            <nav className={styles.mobileNav} role="navigation" aria-label="Mobile navigation">
              <div className={styles.languageSection}>
                <h4 className={styles.sectionTitle}>Language</h4>
                <Dropdown
                  trigger={["click"]}
                  placement="bottom"
                  menu={{
                    selectedKeys: [locale.tag],
                    onClick: ({ key }) => {
                      changeLocale(key);
                      closeMenu();
                    },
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
                    className={styles.languageButton}
                    type="text"
                    data-axis-test-id="language-button"
                    aria-label={`Current language: ${locale.nativeName}. Click to change language.`}
                  >
                    {locale.countryCode} {locale.nativeName}
                  </Button>
                </Dropdown>
              </div>

              <div className={styles.navigationSection}>
                <h4 className={styles.sectionTitle}>Navigation</h4>
                <div className={styles.navLinks}>
                  <Link
                    to="/"
                    className={styles.navLink}
                    onClick={closeMenu}
                    aria-label="Go to home page"
                  >
                    {t("HOME")}
                  </Link>
                  <Link
                    to="/get-started"
                    className={`${styles.navLink} ${styles.applyLink}`}
                    onClick={closeMenu}
                    aria-label="Start financial assistance application"
                  >
                    {t("APPLY")}
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
