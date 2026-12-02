import { toast } from "sonner";

// Clipboard access requires both permission and a secure context, so callers receive a clear
// fallback instead of an unhandled promise rejection.
export async function copyTextToClipboard(text: string, successMessage: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMessage);
  } catch {
    toast.error("Impossible de copier le texte");
  }
}
