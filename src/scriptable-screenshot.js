// ===================================================
// SCREENSHOT CAPTURE → DISCORD WEBHOOK
// يعمل عبر تطبيق Scriptable على iOS
// ===================================================

// استيراد إعدادات Webhook من ملف config (اختياري)
// const config = importModule('config.json');

const discordWebhook = "https://discord.com/api/webhooks/1539877475423883306/rqbhuI0S9TUm9r_pX2tUdy3TdBhwYy33EZUaMIfNa7xkvRq0I8BdXrrLL9TZe4bamzt6";

// ===================================================
// 1. التقاط لقطة الشاشة
// ===================================================
async function captureScreenshot() {
    try {
        let screenshot = await Screen.capture();
        return screenshot.toData();
    } catch (error) {
        console.error("❌ فشل التقاط لقطة الشاشة:", error);
        return null;
    }
}

// ===================================================
// 2. إرسال إلى ديسكورد
// ===================================================
async function sendToDiscord(imageData) {
    let formData = new FormData();
    formData.append("file", imageData, "screenshot.jpg");
    formData.append("content", "📸 لقطة شاشة جديدة!");

    let request = new Request(discordWebhook);
    request.method = "POST";
    request.body = formData;

    try {
        let response = await request.loadString();
        console.log("✅ تم إرسال لقطة الشاشة إلى ديسكورد");
        return true;
    } catch (error) {
        console.error("❌ فشل الإرسال إلى ديسكورد:", error);
        return false;
    }
}

// ===================================================
// 3. التنفيذ الرئيسي
// ===================================================
async function main() {
    console.log("📸 جاري التقاط لقطة الشاشة...");
    let imageData = await captureScreenshot();
    
    if (imageData) {
        console.log("✅ تم التقاط لقطة الشاشة، جاري الإرسال...");
        await sendToDiscord(imageData);
    }
}

// تشغيل السكربت
await main();