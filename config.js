(function(){
  // إعدادات العملة — عدل symbol أو rate هنا وفق رغبتك
  const CURRENCY = {
    code: 'LYD',
    symbol: 'د.ل',        // يمكن تغييره إلى 'ل.د' أو 'LYD'
    rate: 4.8,            // سعر التحويل: 1 USD = rate LYD — عدّله حسب السعر الفعلي
    decimals: 2,          // عدد الأرقام العشرية للعرض
    symbolPosition: 'after' // 'before' أو 'after' — في العربية نستخدم عادة العدد ثم رمز العملة
  };

  window.CONFIG = { CURRENCY };

  // دالة تنسيق السعر لكل السكريبتات (تأخذ قيمة السعر الأساسية بالـ USD)
  window.formatPrice = function(usdValue){
    const c = window.CONFIG.CURRENCY;
    const v = (Number(usdValue) || 0) * Number(c.rate);
    const s = Number(v).toFixed(Number(c.decimals));
    return (c.symbolPosition === 'before') ? `${c.symbol} ${s}` : `${s} ${c.symbol}`;
  };
})();