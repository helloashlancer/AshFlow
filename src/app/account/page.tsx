import type { Metadata } from "next";
import { AccountView } from "@/components/account/AccountView";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function AccountPage() {
  return (
    <>
      <PageHeader eyebrow="Your account" title="Account" />
      <div className="wrap pb-24 md:pb-32"><AccountView /></div>
    </>
  );
}
