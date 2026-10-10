import type { Metadata } from "next";
import ContactPageContent from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us | Qorvexa Technologies",
  description:
    "Contact Qorvexa Technologies to discuss your website, software, AI, and business technology needs.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
