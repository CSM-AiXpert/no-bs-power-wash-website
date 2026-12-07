"use client";

import dynamic from "next/dynamic";

const GlobalShader = dynamic(() => import("@/components/webgl/GlobalShader"), {
  ssr: false,
  loading: () => (
    <div className="pw-stage" aria-hidden="true">
      <div className="pw-fallback absolute inset-0" />
    </div>
  ),
});

const AskNoBS = dynamic(() => import("@/components/chat/AskNoBS"), {
  ssr: false,
});

export default function DeferredChrome() {
  return (
    <>
      <GlobalShader />
      <AskNoBS />
    </>
  );
}
