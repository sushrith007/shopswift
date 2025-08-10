import { useEffect, useState } from 'react';
import { Snackbar, Button } from '@mui/material';

function isiOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}
function isStandalone() {
  // Chrome/Android: display-mode; iOS Safari: navigator.standalone
  return window.matchMedia?.('(display-mode: standalone)')?.matches || ('standalone' in navigator && navigator.standalone);
}

export default function InstallPrompt({ buttonId = 'install-app-btn' }) {
  const [deferred, setDeferred] = useState(null);
  const [open, setOpen] = useState(false);
  const [installed, setInstalled] = useState(isStandalone());

  // Show prompt only once per session
  const markSeen = () => sessionStorage.setItem('shopswift_install_seen', '1');
  const hasSeen = () => !!sessionStorage.getItem('shopswift_install_seen');

  useEffect(() => {
    if (installed) return; // already installed, skip everything

    const onBIP = (e) => {
      e.preventDefault();
      setDeferred(e);
      if (!hasSeen()) setOpen(true);
    };

    const onInstalled = () => {
      setInstalled(true);
      setOpen(false);
      setDeferred(null);
      markSeen();
    };

    window.addEventListener('beforeinstallprompt', onBIP);
    window.addEventListener('appinstalled', onInstalled);

    // In case display-mode changes after install
    const mq = window.matchMedia?.('(display-mode: standalone)');
    const onDMChange = (ev) => { if (ev.matches) onInstalled(); };
    mq?.addEventListener?.('change', onDMChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBIP);
      window.removeEventListener('appinstalled', onInstalled);
      mq?.removeEventListener?.('change', onDMChange);
    };
  }, [installed]);

  // Hook up a persistent navbar button (if present) when install is available
  useEffect(() => {
    if (!deferred || installed) return;
    const btn = document.getElementById(buttonId);
    if (!btn) return;

    const onClick = async () => {
      deferred.prompt();
      await deferred.userChoice; // { outcome: 'accepted' | 'dismissed' }
      setOpen(false);
      setDeferred(null);
      markSeen();
    };

    btn.style.display = ''; // show it
    btn.addEventListener('click', onClick);
    return () => {
      btn.removeEventListener('click', onClick);
      // hide again if we lose deferred (no install available)
      btn.style.display = 'none';
    };
  }, [deferred, installed, buttonId]);

  // iOS tip (no beforeinstallprompt)
  if (!installed && isiOS() && !hasSeen()) {
    return (
      <Snackbar
        open
        onClose={() => markSeen()}
        message="Install this app: tap Share → ‘Add to Home Screen’"
        action={<Button color="secondary" onClick={() => markSeen()}>OK</Button>}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    );
  }

  if (installed || !deferred) return null;

  const handleInstall = async () => {
    deferred.prompt();
    await deferred.userChoice;
    setOpen(false);
    setDeferred(null);
    markSeen();
  };

  return (
    <Snackbar
      open={open}
      onClose={() => { setOpen(false); markSeen(); }}
      message="Install ShopSwift for a faster, app-like experience."
      action={<Button color="secondary" onClick={handleInstall}>Install</Button>}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    />
  );
}
