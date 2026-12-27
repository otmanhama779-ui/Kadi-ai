# Kadi AI

واجهة عربية خفيفة للمساعد الذكي، مبنية لتعمل كصفحة ويب وكمشغل Android.

## تشغيل الويب

```bash
npm install
npm run build
npx serve dist
```

## بناء APK

شغّل GitHub Actions workflow باسم **Build Android APK** من تبويب Actions، ثم حمّل المرفق `Kadi-AI-debug`.

للبناء محليًا على جهاز فيه Android SDK:

```bash
npm install
npm run android:apk
```
