import { useCallback, useState } from 'react';
import { FloatingChrome } from './FloatingChrome';
import { DrawerMenu } from './DrawerMenu';
import { ContactModal } from './ContactModal';
import { useEscape, useScrolledPast } from '../../lib/liquid';

/** Top bar + drawer + contact modal, shared by every page. */
export function useSiteChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const scrolled = useScrolledPast(80);

  useEscape(
    useCallback(() => {
      setMenuOpen(false);
      setContactOpen(false);
    }, []),
  );

  const openContact = useCallback(() => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'click_contact');
    }
    setContactOpen(true);
  }, []);

  const chrome = (
    <>
      <FloatingChrome
        onOpenMenu={() => setMenuOpen(true)}
        onOpenContact={openContact}
        scrolled={scrolled}
      />
      <DrawerMenu open={menuOpen} onClose={() => setMenuOpen(false)} onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );

  return { chrome, openContact };
}
