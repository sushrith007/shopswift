// client/src/utils/notify.js
export async function requestNotifPermission() {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') return false;
    try {
      const perm = await Notification.requestPermission();
      return perm === 'granted';
    } catch {
      return false;
    }
  }
  
  export function showLocalNotification(title, options = {}) {
    if (!('Notification' in window)) return false;
    try {
      new Notification(title, {
        // You can customize these:
        body: options.body || '',
        icon: options.icon || '/pwa-192.png',
        badge: options.badge || '/pwa-192.png',
        ...options,
      });
      return true;
    } catch {
      return false;
    }
  }
  