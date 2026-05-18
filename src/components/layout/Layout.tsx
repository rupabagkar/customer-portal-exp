// Auto-generated Layout — upgraded by NavigationPatcher to provide persistent header shell
import React from 'react';
import HeaderBar from '../HeaderBar';

export interface LayoutProps {
  readonly children: React.ReactNode;
}

/** Shared application shell — renders HeaderBar once for all pages. */
export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <HeaderBar />
      <main style={{ flex: 1, minHeight: 0 }}>{children}</main>
    </>
  );
}
