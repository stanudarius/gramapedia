import type { Metadata } from "next";
import { AccountPanel } from "@/components/account/account-panel";
import { LearningHeader } from "@/components/learning/learning-header";

export const metadata: Metadata = {
  title: "Contul meu",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <>
      <LearningHeader />
      <main className="knowledge-page">
        <div className="knowledge-shell knowledge-shell--detail">
          <header className="knowledge-hero knowledge-hero--compact">
            <h1>Contul meu</h1>
          </header>
          <AccountPanel />
        </div>
      </main>
    </>
  );
}
