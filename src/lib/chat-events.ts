/**
 * Tiny event bridge so any component (hero ask bar, buttons) can open the
 * site-wide AI chat, optionally sending a first question.
 */
export const OPEN_CHAT_EVENT = "maxnet:open-chat";

export type OpenChatDetail = { message?: string };

export function openChat(message?: string) {
  window.dispatchEvent(
    new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, { detail: { message } })
  );
}
