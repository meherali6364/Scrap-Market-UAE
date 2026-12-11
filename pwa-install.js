(() => {
  let deferredPrompt = null;
  const labels = {
    en: ["⬇ Install App", "App Installed", "To install: open your browser menu and choose Install app or Add to Home screen.", "On iPhone/iPad: tap Share, then Add to Home Screen."],
    ar: ["⬇ تثبيت التطبيق", "تم تثبيت التطبيق", "للتثبيت: افتح قائمة المتصفح واختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية.", "على iPhone أو iPad: اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية."],
    ur: ["⬇ ایپ انسٹال کریں", "ایپ انسٹال ہو گئی", "انسٹال کرنے کے لیے براؤزر کا مینو کھولیں اور Install app یا Add to Home screen منتخب کریں۔", "iPhone یا iPad پر Share دبائیں، پھر Add to Home Screen منتخب کریں۔"],
    hi: ["⬇ ऐप इंस्टॉल करें", "ऐप इंस्टॉल हो गया", "इंस्टॉल करने के लिए ब्राउज़र मेन्यू खोलें और Install app या Add to Home screen चुनें।", "iPhone या iPad पर Share दबाएँ, फिर Add to Home Screen चुनें।"],
    bn: ["⬇ অ্যাপ ইনস্টল করুন", "অ্যাপ ইনস্টল হয়েছে", "ইনস্টল করতে ব্রাউজার মেনু খুলে Install app অথবা Add to Home screen নির্বাচন করুন।", "iPhone বা iPad-এ Share চাপুন, তারপর Add to Home Screen নির্বাচন করুন।"],
    fil: ["⬇ I-install ang App", "Na-install na ang app", "Para mag-install: buksan ang menu ng browser at piliin ang Install app o Add to Home screen.", "Sa iPhone/iPad: i-tap ang Share, pagkatapos Add to Home Screen."],
    ne: ["⬇ एप इन्स्टल गर्नुहोस्", "एप इन्स्टल भयो", "इन्स्टल गर्न ब्राउजर मेनु खोल्नुहोस् र Install app वा Add to Home screen छान्नुहोस्।", "iPhone/iPad मा Share थिच्नुहोस्, त्यसपछि Add to Home Screen छान्नुहोस्।"],
    ml: ["⬇ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക", "ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്തു", "ഇൻസ്റ്റാൾ ചെയ്യാൻ ബ്രൗസർ മെനു തുറന്ന് Install app അല്ലെങ്കിൽ Add to Home screen തിരഞ്ഞെടുക്കുക.", "iPhone/iPad-ൽ Share അമർത്തി Add to Home Screen തിരഞ്ഞെടുക്കുക."],
    ta: ["⬇ செயலியை நிறுவவும்", "செயலி நிறுவப்பட்டது", "நிறுவ, உலாவி மெனுவைத் திறந்து Install app அல்லது Add to Home screen என்பதைத் தேர்ந்தெடுக்கவும்.", "iPhone/iPad-ல் Share அழுத்தி, Add to Home Screen தேர்ந்தெடுக்கவும்."],
    te: ["⬇ యాప్‌ను ఇన్‌స్టాల్ చేయండి", "యాప్ ఇన్‌స్టాల్ అయింది", "ఇన్‌స్టాల్ చేయడానికి బ్రౌజర్ మెనూను తెరిచి Install app లేదా Add to Home screen ఎంచుకోండి.", "iPhone/iPadలో Share నొక్కి, Add to Home Screen ఎంచుకోండి."]
  };
  const button = () => document.getElementById("installAppBtn");
  const current = () => labels[document.documentElement.lang] || labels.en;
  function refreshLabel() {
    const b = button();
    if (b && !b.disabled) b.textContent = current()[0];
  }
  window.installApp = async function () {
    const b = button();
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === "accepted" && b) {
        b.textContent = current()[1];
        b.disabled = true;
      }
      deferredPrompt = null;
      return;
    }
    const apple = /iphone|ipad|ipod/i.test(navigator.userAgent);
    alert(apple ? current()[3] : current()[2]);
  };
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredPrompt = event;
  });
  window.addEventListener("appinstalled", () => {
    const b = button();
    if (b) { b.textContent = current()[1]; b.disabled = true; }
    deferredPrompt = null;
  });
  document.addEventListener("DOMContentLoaded", () => {
    refreshLabel();
    const picker = document.getElementById("languageSelect");
    if (picker) picker.addEventListener("change", () => setTimeout(refreshLabel, 0));
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
      const b = button();
      if (b) { b.textContent = current()[1]; b.disabled = true; }
    }
  });
})();