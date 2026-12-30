import { notFound } from "next/navigation";

// Intentionally hidden — Admin backend lives privately at /embassi-hq
export default function AdminHiddenRedirect() {
  notFound();
}
