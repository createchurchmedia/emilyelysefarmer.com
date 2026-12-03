import { createFileRoute } from "@tanstack/react-router";
import { SignupForm } from "@/components/signup-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — Emily Elyse Farmer" }] }),
  component: SignupPage,
});

function SignupPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-signup">
        <h1 className="script-title rise">
          <img className="title-signup" src="/images/titles/signup.png?v=black" alt="Sign up" />
        </h1>
        <p className="center-note">
          Leave your name and email, and optionally a phone number, for an alert when
          new music drops.
        </p>
        <SignupForm />
      </main>
      <SiteFooter />
    </>
  );
}
