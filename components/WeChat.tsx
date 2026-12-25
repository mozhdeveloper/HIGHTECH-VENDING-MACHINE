"use client";

import { useRef, useState } from "react";
import { SITE } from "@/data/site";

/** WeChat has no public chat link, so visitors copy the ID or scan the QR code. */
export default function WeChat() {
  const { id, qr } = SITE.wechat;
  const idText = useRef<HTMLSpanElement>(null);
  const [note, setNote] = useState("");

  if (!id && !qr) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      setNote("Copied. Paste it into Add Contacts in WeChat.");
    } catch {
      if (idText.current) window.getSelection()?.selectAllChildren(idText.current);
      setNote("Your browser blocked copying. The ID is selected, so you can copy it yourself.");
    }
  }

  return (
    <div className="mt-8 border-t border-line pt-8">
      <h3>Contact us on WeChat</h3>
      {id && (
        <>
          <p className="mt-3">
            WeChat ID: <span ref={idText} className="break-all font-medium">{id}</span>
          </p>
          <button type="button" className="plain-link mt-3" onClick={copy}>Copy WeChat ID</button>
          <p role="status" className="mt-2 text-slate">{note}</p>
        </>
      )}
      {qr && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qr} alt="WeChat QR code to add HIGHTECH" className="mt-5 w-48" />
          <p className="mt-3 text-slate">Scan this code in WeChat to add us.</p>
        </>
      )}
    </div>
  );
}
