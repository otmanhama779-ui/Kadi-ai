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

## توصيل محادثة GitHub Models

1. افتح المشروع على Vercel واربطه بالمستودع.
2. أضف متغير البيئة `GITHUB_MODELS_TOKEN` بقيمة PAT صالح لـ GitHub Models.
3. انشر المشروع.
4. في التطبيق، افتح الإعدادات وأدخل رابط نشر Vercel، مثال:
   `https://kadi-ai.vercel.app`
