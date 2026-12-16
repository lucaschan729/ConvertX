type HeaderProps = {
  webroot?: string;
  branding?: string;
  loggedIn?: boolean;
  allowUnauthenticated?: boolean;
  accountRegistration?: boolean;
  hideHistory?: boolean;
};

const getNavItems = ({
  loggedIn = false,
  allowUnauthenticated = false,
  accountRegistration = false,
  hideHistory = false,
}: {
  loggedIn?: boolean;
  allowUnauthenticated?: boolean;
  accountRegistration?: boolean;
  hideHistory?: boolean;
}): { label: string; href: string }[] => {
  const items: { label: string; href: string }[] = [{ label: "Convert", href: "/" }];

  if (loggedIn) {
    if (!hideHistory) {
      items.push({ label: "History", href: "/history" });
    }
    if (!allowUnauthenticated) {
      items.push({ label: "Account", href: "/account" });
      items.push({ label: "Logout", href: "/logoff" });
    }
  } else {
    items.push({ label: "Login", href: "/login" });
    if (accountRegistration) {
      items.push({ label: "Register", href: "/register" });
    }
  }

  return items;
};

const NavList = ({
  items,
  mobile = false,
}: {
  items: { label: string; href: string }[];
  mobile?: boolean;
}) => (
  <ul class={mobile ? "flex flex-col gap-1" : "flex flex-row gap-4"}>
    {items.map((item) => (
      <li>
        <a
          href={item.href}
          class={
            mobile
              ? "block rounded-sm px-3 py-2 hover:bg-neutral-700"
              : "rounded-sm px-2 py-1 hover:bg-neutral-700"
          }
        >
          {item.label}
        </a>
      </li>
    ))}
  </ul>
);

export const Header = ({
  webroot = "",
  branding = "ConvertX",
  loggedIn = false,
  allowUnauthenticated = false,
  accountRegistration = false,
  hideHistory = false,
}: HeaderProps) => {
  const items = getNavItems({
    loggedIn,
    allowUnauthenticated,
    accountRegistration,
    hideHistory,
  });
  const brandLabel = branding.length > 30 ? `${branding.slice(0, 30)}...` : branding;

  return (
    <header class="sticky top-0 z-40 w-full border-b border-neutral-700/60 bg-neutral-900/95 backdrop-blur">
      <nav
        aria-label="Main"
        class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3"
      >
        <a
          href={`${webroot}/`}
          class="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-none"
          aria-label={`${branding} home`}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M12 3v18M3 12h18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <path
              d="M7 8l5-5 5 5M7 16l5 5 5-5"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p class="truncate text-lg font-bold" title={branding}>
            {brandLabel}
          </p>
        </a>

        <div class="flex items-center gap-2">
          <NavList items={items} />

          <details class="relative md:hidden">
            <summary
              class="flex cursor-pointer list-none items-center gap-2 rounded-sm bg-neutral-700 px-3 py-2 text-sm font-medium hover:bg-neutral-600"
              aria-label="Open menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
              Menu
            </summary>
            <div class="absolute right-0 top-full z-50 w-56 rounded-sm border border-neutral-700 bg-neutral-900 p-2 shadow-lg">
              <NavList items={items} mobile />
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
};
