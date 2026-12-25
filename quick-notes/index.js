/**
 * Host half of the `@local/quick-notes` bundle, shown in Plugin Manager as
 * 家园共育通知文案助手 / Home–school notice assistant.
 *
 * The bundle owns no Host service: the draft lives in the browser's local
 * storage, so there is nothing for this row to register. The row exists so the
 * package is an active Loader entry, which is what publishes its Client
 * artifact (`dsh.client`) to the Web page, where the left-sidebar entry and the
 * panel are registered.
 */
export function apply() {}
