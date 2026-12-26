import { HelpCards } from "@/components/help-cards";

/** Customer auth pages: content + help cards, inside the storefront shell (login.dc.html / register.dc.html). */
export default function CustomerAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <section className="mx-auto max-w-page px-cpad pt-14">
        <HelpCards />
      </section>
    </>
  );
}
