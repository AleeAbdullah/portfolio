---
title: Push was on for a phone that never registered
date: 2026-11-30
tags: [Tally Stick, Expo]
draft: false
---

**Problem:** in Tally Stick, a new account's push switch showed on, even on a phone that had never registered for push and couldn't receive any.

**Cause:** the switch read `pushEnabled`, which is saved on the account and defaults to true. Receiving a push also needs a device token, and the app only registered one when you turned the switch on. It already looked on, so you'd have to turn it off and on again.

**Fix:** the switch is on only when the account allows push and this phone is registered. Settings says "Off on this device" when the two disagree. A one-time prompt in the app offers to register, so the system permission request still follows a tap.

```tsx
value={
  option.key === 'pushEnabled'
    ? canRegisterPushNotifications() &&
      preferences.data.pushEnabled &&
      deviceRegistered
    : preferences.data[option.key]
}
```
