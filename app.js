/* MedTarget Web — Zero-Dependency Offline-First Pharma Quota Tracker */
(function () {
  'use strict';

  const STORAGE_KEY = 'medtarget_web_state_v1';
  const COLOR_SCHEME_KEY = 'medtarget_color_scheme';
  const MS_PER_DAY = 86400000;

  /* ------------------------------------------------------------------ */
  /*  Enums & Constants                                                  */
  /* ------------------------------------------------------------------ */

  const LANGUAGES = [
    { code: 'en', nativeLabel: 'English', shortLabel: 'EN', isRtl: false },
    { code: 'ar', nativeLabel: 'العربية', shortLabel: 'عربي', isRtl: true },
    { code: 'ckb', nativeLabel: 'کوردی سۆرانی', shortLabel: 'کوردی', isRtl: true }
  ];

  const CURRENCY_MODES = [
    { code: 'USD', pillLabel: '$' },
    { code: 'IQD', pillLabel: 'د.ع' },
    { code: 'BOTH', pillLabel: '$ | د.ع' }
  ];

  const GOVERNORATES = [
    { code: 'BAGHDAD', en: 'Baghdad', ar: 'بغداد', ckb: 'بەغدا' },
    { code: 'ERBIL', en: 'Erbil', ar: 'أربيل', ckb: 'هەولێر' },
    { code: 'SULAYMANIYAH', en: 'Sulaymaniyah', ar: 'السليمانية', ckb: 'سلێمانی' },
    { code: 'DUHOK', en: 'Duhok', ar: 'دهوك', ckb: 'دهۆک' },
    { code: 'BASRA', en: 'Basra', ar: 'البصرة', ckb: 'بەسرە' },
    { code: 'NINEVEH', en: 'Nineveh (Mosul)', ar: 'نينوى (الموصل)', ckb: 'نەینەوا (موسڵ)' },
    { code: 'KIRKUK', en: 'Kirkuk', ar: 'كركوك', ckb: 'کەرکووک' },
    { code: 'NAJAF', en: 'Najaf', ar: 'النجف', ckb: 'نەجەف' },
    { code: 'KARBALA', en: 'Karbala', ar: 'كربلاء', ckb: 'کەربەلا' },
    { code: 'BABYLON', en: 'Babylon', ar: 'بابل', ckb: 'بابل' },
    { code: 'ANBAR', en: 'Anbar', ar: 'الأنبار', ckb: 'ئەنبار' },
    { code: 'DIYALA', en: 'Diyala', ar: 'ديالى', ckb: 'دیالە' },
    { code: 'SALADIN', en: 'Saladin', ar: 'صلاح الدين', ckb: 'سەلاحەدین' },
    { code: 'WASIT', en: 'Wasit', ar: 'واسط', ckb: 'واست' },
    { code: 'MAYSAN', en: 'Maysan', ar: 'ميسان', ckb: 'میسان' },
    { code: 'DHI_QAR', en: 'Dhi Qar', ar: 'ذي قار', ckb: 'زیقار' },
    { code: 'MUTHANNA', en: 'Muthanna', ar: 'المثنى', ckb: 'موسەننا' },
    { code: 'DIWANIYAH', en: 'Diwaniyah', ar: 'الديوانية', ckb: 'دیوانیە' }
  ];

  const STRINGS = {
    en: {
      appName: 'MedTarget',
      navDashboard: 'Target',
      navQuotas: 'Quotas',
      navCatalog: 'Catalog',
      navDeliveries: 'Deliveries',
      add: 'Add',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      reset: 'Reset',
      confirm: 'Confirm',
      search: 'Search...',
      all: 'All',
      active: 'Active',
      setActive: 'Set Active',
      notesOptional: 'Notes (optional)',
      medicine: 'Medicine',
      medicines: 'Medicines',
      medicalDevice: 'Medical App / Device',
      medicalDevices: 'Devices',
      unitBox: 'Box',
      unitPack: 'Pack',
      unitBottle: 'Bottle',
      unitTube: 'Tube',
      unitDevice: 'Device',
      unitKit: 'Kit',
      unitVial: 'Vial',
      unitUnit: 'Unit',
      statusCompleted: 'Completed',
      statusAhead: 'Ahead of Pace',
      statusOnTrack: 'On Track',
      statusBehind: 'Behind Pace',
      statusExpired: 'Period Ended',
      statusUpcoming: 'Upcoming',
      remainingToSell: 'Remaining to Sell',
      unitsLeft: 'units left',
      targetUnits: 'Target',
      soldUnits: 'Sold',
      itemsCompleted: 'items completed',
      quotaTimeline: 'Quota Timeline & Pace',
      quotaLength: 'Quota Length',
      salesProgress: 'Sales Progress',
      timeElapsed: 'Time Elapsed',
      itemTargets: 'Item Targets',
      filterRemaining: 'Remaining',
      filterCompleted: 'Completed',
      addTarget: 'Add Target',
      logSale: 'Log Sale',
      leftLabel: 'left',
      soldOfLabel: 'sold of',
      perDayNeeded: '/day needed',
      overTargetBy: 'extra sold',
      completedBadge: 'Target Met',
      remainingValue: 'Remaining value',
      noQuotaTitle: 'No Active Quota Yet',
      noQuotaBody: 'Create a 3-month quarterly quota or restore sample Iraqi pharma data to start tracking targets.',
      createQuotaCta: 'Create Quota',
      noTargetsInQuotaTitle: 'No Item Targets Added',
      noTargetsInQuotaBody: 'Add medicines or medical devices with target quantities to track how much is left to sell.',
      switchQuota: 'Switch Quota',
      daysLeftShort: 'days left',
      quotasTitle: 'Sales Quotas',
      newQuota: 'New Quota',
      editQuota: 'Edit Quota',
      quotaTitleLabel: 'Quota Name',
      quotaTitleHint: 'e.g., Q1 2027 Quarter',
      durationPresetLabel: 'Quota Duration',
      preset1Month: '1 Month',
      preset2Months: '2 Months',
      preset3Months: '3 Mo (Quarter)',
      preset6Months: '6 Months',
      presetCustom: 'Custom',
      startDate: 'Start Date',
      endDate: 'End Date',
      totalDuration: 'Total duration',
      makeActiveQuota: 'Set as Active Quota',
      manageTargets: 'Manage Targets',
      addItemToQuota: 'Add Item Target',
      editItemTarget: 'Edit Item Target',
      pickFromCatalog: 'From Catalog',
      createNewItemInline: 'New Item',
      targetQuantityLabel: 'Target Quantity to Sell',
      unitPriceLabel: 'Unit Cost',
      totalTargetValue: 'Target Value',
      noQuotasYetTitle: 'No Quotas Created',
      noQuotasYetBody: 'Tap New Quota to define a quarter (3 months) or any custom sales period.',
      deleteQuotaConfirmTitle: 'Delete Quota?',
      deleteQuotaConfirmBody: 'This removes the quota, all item targets inside it, and its logged deliveries.',
      itemsCountLabel: 'items',
      backToQuotas: 'Back',
      allItemsAddedHint: 'All catalog items are already in this quota. Switch to New Item to create another.',
      catalogTitle: 'Products Catalog',
      addItem: 'Add Item',
      editItem: 'Edit Item',
      itemNameLabel: 'Product Name',
      itemNameHint: 'e.g., Amoxil-IR 500mg',
      categoryLabel: 'Category',
      unitTypeLabel: 'Unit Type',
      unitTypeHint: 'Box, Pack, Device...',
      unitCostLabel: 'Unit Cost',
      originalPriceLabel: 'Listed at',
      noCatalogItemsTitle: 'Catalog is Empty',
      noCatalogItemsBody: 'Add medicines and medical applications with their unit cost and currency.',
      deleteItemConfirmTitle: 'Delete Product?',
      deleteItemConfirmBody: 'Deleting this item will also remove it from any quotas where it is assigned.',
      deliveriesTitle: 'Doctor Deliveries',
      logDelivery: 'Log Delivery',
      editDelivery: 'Edit Delivery',
      selectQuotaItem: 'Item from Active Quota',
      quantityLabel: 'Quantity Sold',
      saleValuePreview: 'Delivery Value',
      afterSaleLeft: 'Remaining after this sale',
      doctorOrClinicLabel: 'Doctor / Clinic Name',
      doctorOrClinicHint: 'e.g., Dr. Layla Hassan — Baghdad Medical City',
      governorateLabel: 'Iraqi Governorate',
      deliveryDateLabel: 'Delivery Date',
      totalDeliveriesLabel: 'Deliveries',
      totalUnitsDelivered: 'Units Delivered',
      noDeliveriesTitle: 'No Deliveries Logged',
      noDeliveriesBody: 'Log medicine or device deliveries to doctors across Iraq to automatically reduce your remaining quota.',
      deleteDeliveryConfirmTitle: 'Delete Delivery?',
      deleteDeliveryConfirmBody: 'This will add those units back to the remaining quota target.',
      addQuotaItemFirstHint: 'Add at least one item target to the active quota before logging deliveries.',
      targetReachedNote: 'Target reached for this item!',
      settingsTitle: 'Settings & Demo Tools',
      appearanceSection: 'Appearance',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      languagesSection: 'Languages (Optional & Togglable)',
      activeLanguageLabel: 'Active Language',
      visibleLanguagesHint: 'Choose which languages appear in the top-bar quick switch.',
      atLeastOneLanguage: 'Keep at least one language enabled.',
      currencySection: 'Currencies (USD & IQD)',
      enableUsdLabel: 'Enable US Dollar (USD $)',
      enableIqdLabel: 'Enable Iraqi Dinar (IQD د.ع)',
      displayModeLabel: 'Display Mode',
      modeUsdOnly: 'USD ($)',
      modeIqdOnly: 'IQD (د.ع)',
      modeBoth: 'Both',
      exchangeRateLabel: 'Exchange Rate (1 USD = ? IQD)',
      exchangeRateHint: 'Used when converting mixed-currency items into totals.',
      atLeastOneCurrency: 'Keep at least one currency enabled.',
      employeeSection: 'Employee Profile',
      employeeNameLabel: 'Employee Name',
      employeeRoleLabel: 'Role / Title',
      employeeRegionLabel: 'Assigned Territory',
      backupSection: 'Backup & Portability',
      exportBackup: 'Export JSON Backup',
      importBackup: 'Import JSON Backup',
      backupExported: 'Backup downloaded',
      backupImported: 'Backup imported successfully',
      backupInvalid: 'Invalid backup file.',
      demoControlsSection: 'Pitch & Sample Data',
      resetDemoData: 'Reset Sample Demo Data',
      resetDemoDataSubtitle: 'Restore pre-loaded Iraqi pharma catalog, Q-targets, and doctor deliveries.',
      resetDemoConfirmTitle: 'Reset Demo Data?',
      resetDemoConfirmBody: 'This replaces current items, quotas, and deliveries with the fresh Iraqi pharma presentation dataset.',
      clearAllData: 'Clear All Data (Start Fresh)',
      clearAllDataSubtitle: 'Empty all items, quotas, and deliveries to test adding everything manually.',
      clearAllConfirmTitle: 'Clear All Data?',
      clearAllConfirmBody: 'All catalog items, quotas, and doctor deliveries will be deleted. Your language and currency preferences stay saved.',
      clearButton: 'Clear All',
      validationRequired: 'This field is required.',
      validationPositiveNumber: 'Enter a valid positive number.',
      validationEndAfterStart: 'End date must be after start date.',
      savedToast: 'Saved successfully',
      demoRestoredToast: 'Sample demo data restored',
      dataClearedToast: 'All data cleared',
      worksOfflineHint: 'Works offline in any browser · Data stored locally on this device.'
    },
    ar: {
      appName: 'MedTarget',
      navDashboard: 'الهدف',
      navQuotas: 'الحصص',
      navCatalog: 'المنتجات',
      navDeliveries: 'التوصيلات',
      add: 'إضافة',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      close: 'إغلاق',
      reset: 'استعادة',
      confirm: 'تأكيد',
      search: 'بحث...',
      all: 'الكل',
      active: 'نشط',
      setActive: 'تفعيل',
      notesOptional: 'ملاحظات (اختياري)',
      medicine: 'دواء',
      medicines: 'الأدوية',
      medicalDevice: 'تطبيق / جهاز طبي',
      medicalDevices: 'الأجهزة الطبية',
      unitBox: 'علبة',
      unitPack: 'عبوة',
      unitBottle: 'زجاجة',
      unitTube: 'أنبوب',
      unitDevice: 'جهاز',
      unitKit: 'طقم',
      unitVial: 'فيال',
      unitUnit: 'وحدة',
      statusCompleted: 'مكتمل',
      statusAhead: 'متقدم عن الخطة',
      statusOnTrack: 'على المسار',
      statusBehind: 'متأخر عن الخطة',
      statusExpired: 'انتهت المدة',
      statusUpcoming: 'قادمة',
      remainingToSell: 'المتبقي للبيع',
      unitsLeft: 'وحدة متبقية',
      targetUnits: 'الهدف',
      soldUnits: 'المباع',
      itemsCompleted: 'أصناف مكتملة',
      quotaTimeline: 'مدة الحصة ومعدل الإنجاز',
      quotaLength: 'مدة الحصة',
      salesProgress: 'تقدم المبيعات',
      timeElapsed: 'الوقت المنقضي',
      itemTargets: 'أهداف الأصناف',
      filterRemaining: 'المتبقية',
      filterCompleted: 'المكتملة',
      addTarget: 'إضافة هدف',
      logSale: 'تسجيل بيع',
      leftLabel: 'متبقي',
      soldOfLabel: 'مباع من',
      perDayNeeded: 'يومياً مطلوب',
      overTargetBy: 'زيادة عن الهدف',
      completedBadge: 'اكتمل الهدف',
      remainingValue: 'القيمة المتبقية',
      noQuotaTitle: 'لا توجد حصة نشطة حالياً',
      noQuotaBody: 'أنشئ حصة ربع سنوية (٣ أشهر) أو استعد البيانات التجريبية لشركة الأدوية العراقية.',
      createQuotaCta: 'إنشاء حصة',
      noTargetsInQuotaTitle: 'لا توجد أصناف مضافة للحصة',
      noTargetsInQuotaBody: 'أضف الأدوية أو الأجهزة الطبية مع الكمية المطلوب بيعها لمتابعة المتبقي.',
      switchQuota: 'تبديل الحصة',
      daysLeftShort: 'يوم متبقي',
      quotasTitle: 'حصص المبيعات',
      newQuota: 'حصة جديدة',
      editQuota: 'تعديل الحصة',
      quotaTitleLabel: 'اسم الحصة',
      quotaTitleHint: 'مثال: الربع الأول ٢٠٢٧',
      durationPresetLabel: 'مدة الحصة',
      preset1Month: 'شهر',
      preset2Months: 'شهران',
      preset3Months: '٣ أشهر (ربع)',
      preset6Months: '٦ أشهر',
      presetCustom: 'مخصص',
      startDate: 'تاريخ البداية',
      endDate: 'تاريخ النهاية',
      totalDuration: 'المدة الإجمالية',
      makeActiveQuota: 'تعيين كحصة نشطة',
      manageTargets: 'إدارة الأهداف',
      addItemToQuota: 'إضافة صنف للحصة',
      editItemTarget: 'تعديل هدف الصنف',
      pickFromCatalog: 'من القائمة',
      createNewItemInline: 'صنف جديد',
      targetQuantityLabel: 'الكمية المطلوب بيعها',
      unitPriceLabel: 'سعر الوحدة',
      totalTargetValue: 'قيمة الهدف',
      noQuotasYetTitle: 'لا توجد حصص بعد',
      noQuotasYetBody: 'اضغط على حصة جديدة لإضافة ربع سنة (٣ أشهر) أو أي مدة مخصصة.',
      deleteQuotaConfirmTitle: 'حذف الحصة؟',
      deleteQuotaConfirmBody: 'سيؤدي هذا إلى حذف الحصة وجميع أهداف الأصناف والتوصيلات المرتبطة بها.',
      itemsCountLabel: 'أصناف',
      backToQuotas: 'رجوع',
      allItemsAddedHint: 'جميع المنتجات مضافة لهذه الحصة. اختر صنف جديد لإضافة منتج آخر.',
      catalogTitle: 'قائمة المنتجات',
      addItem: 'إضافة منتج',
      editItem: 'تعديل المنتج',
      itemNameLabel: 'اسم المنتج',
      itemNameHint: 'مثال: أموكسيل ٥٠٠ ملغ',
      categoryLabel: 'التصنيف',
      unitTypeLabel: 'نوع الوحدة',
      unitTypeHint: 'علبة، عبوة، جهاز...',
      unitCostLabel: 'تكلفة الوحدة',
      originalPriceLabel: 'السعر المسجل',
      noCatalogItemsTitle: 'قائمة المنتجات فارغة',
      noCatalogItemsBody: 'أضف الأدوية والأجهزة الطبية مع سعر الوحدة والعملة.',
      deleteItemConfirmTitle: 'حذف المنتج؟',
      deleteItemConfirmBody: 'حذف هذا المنتج سيزيله أيضاً من الحصص المرتبط بها.',
      deliveriesTitle: 'توصيلات الأطباء',
      logDelivery: 'تسجيل توصيل',
      editDelivery: 'تعديل التوصيل',
      selectQuotaItem: 'الصنف من الحصة النشطة',
      quantityLabel: 'الكمية المباعة',
      saleValuePreview: 'قيمة التوصيل',
      afterSaleLeft: 'المتبقي بعد هذا البيع',
      doctorOrClinicLabel: 'اسم الطبيب / العيادة',
      doctorOrClinicHint: 'مثال: د. ليلى حسن — مدينة الطب بغداد',
      governorateLabel: 'المحافظة العراقية',
      deliveryDateLabel: 'تاريخ التوصيل',
      totalDeliveriesLabel: 'التوصيلات',
      totalUnitsDelivered: 'الوحدات المسلّمة',
      noDeliveriesTitle: 'لا توجد توصيلات مسجلة',
      noDeliveriesBody: 'سجّل توصيلات الأدوية والأجهزة للأطباء في العراق لتحديث المتبقي من الحصة تلقائياً.',
      deleteDeliveryConfirmTitle: 'حذف التوصيل؟',
      deleteDeliveryConfirmBody: 'سيتم إعادة هذه الكمية إلى المتبقي من هدف الحصة.',
      addQuotaItemFirstHint: 'أضف صنفاً واحداً على الأقل إلى الحصة النشطة قبل تسجيل التوصيل.',
      targetReachedNote: 'تم تحقيق الهدف لهذا الصنف!',
      settingsTitle: 'الإعدادات وأدوات العرض',
      appearanceSection: 'المظهر',
      themeSystem: 'النظام',
      themeLight: 'فاتح',
      themeDark: 'داكن',
      languagesSection: 'اللغات (اختيارية وقابلة للتبديل)',
      activeLanguageLabel: 'اللغة الحالية',
      visibleLanguagesHint: 'اختر اللغات التي تظهر في زر التبديل السريع أعلى الشاشة.',
      atLeastOneLanguage: 'يجب إبقاء لغة واحدة مفعّلة على الأقل.',
      currencySection: 'العملات (دولار ودينار عراقي)',
      enableUsdLabel: 'تفعيل الدولار الأمريكي (USD $)',
      enableIqdLabel: 'تفعيل الدينار العراقي (IQD د.ع)',
      displayModeLabel: 'طريقة العرض',
      modeUsdOnly: 'دولار ($)',
      modeIqdOnly: 'دينار (د.ع)',
      modeBoth: 'كلاهما',
      exchangeRateLabel: 'سعر الصرف (١ دولار = ؟ دينار)',
      exchangeRateHint: 'يُستخدم لتحويل الأصناف ذات العملات المختلطة عند حساب الإجمالي.',
      atLeastOneCurrency: 'يجب إبقاء عملة واحدة مفعّلة على الأقل.',
      employeeSection: 'بيانات المندوب',
      employeeNameLabel: 'اسم الموظف',
      employeeRoleLabel: 'المسمى الوظيفي',
      employeeRegionLabel: 'المنطقة المخصصة',
      backupSection: 'النسخ الاحتياطي',
      exportBackup: 'تصدير نسخة JSON',
      importBackup: 'استيراد نسخة JSON',
      backupExported: 'تم تنزيل النسخة الاحتياطية',
      backupImported: 'تم استيراد البيانات بنجاح',
      backupInvalid: 'ملف النسخة الاحتياطية غير صالح.',
      demoControlsSection: 'بيانات العرض التجريبي',
      resetDemoData: 'استعادة البيانات التجريبية',
      resetDemoDataSubtitle: 'إعادة تحميل الأدوية والحصص والتوصيلات النموذجية للعراق.',
      resetDemoConfirmTitle: 'استعادة البيانات التجريبية؟',
      resetDemoConfirmBody: 'سيتم استبدال البيانات الحالية بمجموعة البيانات النموذجية للعرض أمام الشركة.',
      clearAllData: 'مسح جميع البيانات (البدء من الصفر)',
      clearAllDataSubtitle: 'إفراغ جميع المنتجات والحصص والتوصيلات لتجربة الإدخال اليدوي.',
      clearAllConfirmTitle: 'مسح جميع البيانات؟',
      clearAllConfirmBody: 'سيتم حذف جميع المنتجات والحصص والتوصيلات. تبقى إعدادات اللغة والعملة محفوظة.',
      clearButton: 'مسح الكل',
      validationRequired: 'هذا الحقل مطلوب.',
      validationPositiveNumber: 'أدخل رقماً صحيحاً موجباً.',
      validationEndAfterStart: 'تاريخ النهاية يجب أن يكون بعد البداية.',
      savedToast: 'تم الحفظ بنجاح',
      demoRestoredToast: 'تمت استعادة البيانات التجريبية',
      dataClearedToast: 'تم مسح جميع البيانات',
      worksOfflineHint: 'يعمل بدون إنترنت على أي جهاز · تُحفظ البيانات محلياً.'
    },
    ckb: {
      appName: 'MedTarget',
      navDashboard: 'ئامانج',
      navQuotas: 'بەشەکان',
      navCatalog: 'کاڵاکان',
      navDeliveries: 'گەیاندنەکان',
      add: 'زیادکردن',
      save: 'پاشەکەوت',
      cancel: 'پاشگەزبوونەوە',
      delete: 'سڕینەوە',
      edit: 'دەستکاری',
      close: 'داخستن',
      reset: 'گەڕاندنەوە',
      confirm: 'دڵنیاکردنەوە',
      search: 'گەڕان...',
      all: 'هەموو',
      active: 'چالاک',
      setActive: 'چالاککردن',
      notesOptional: 'تێبینی (ئارەزوومەندانە)',
      medicine: 'دەرمان',
      medicines: 'دەرمانەکان',
      medicalDevice: 'ئامێری پزیشکی',
      medicalDevices: 'ئامێرەکان',
      unitBox: 'پاکەت',
      unitPack: 'بەستە',
      unitBottle: 'شووشە',
      unitTube: 'تیوب',
      unitDevice: 'ئامێر',
      unitKit: 'کیت',
      unitVial: 'ڤیاڵ',
      unitUnit: 'دانە',
      statusCompleted: 'تەواوبوو',
      statusAhead: 'لەپێش پلان',
      statusOnTrack: 'لەسەر ڕێڕەو',
      statusBehind: 'دواکەوتوو',
      statusExpired: 'ماوە تەواوبوو',
      statusUpcoming: 'داهاتوو',
      remainingToSell: 'ماوە بۆ فرۆشتن',
      unitsLeft: 'دانە ماوە',
      targetUnits: 'ئامانج',
      soldUnits: 'فرۆشراو',
      itemsCompleted: 'کاڵا تەواوبوون',
      quotaTimeline: 'ماوەی ئامانج و خێرایی',
      quotaLength: 'ماوەی ئامانج',
      salesProgress: 'پێشکەوتنی فرۆشتن',
      timeElapsed: 'کاتی تێپەڕبوو',
      itemTargets: 'ئامانجی کاڵاکان',
      filterRemaining: 'ماوەکان',
      filterCompleted: 'تەواوبووەکان',
      addTarget: 'زیادکردنی ئامانج',
      logSale: 'تۆمارکردنی فرۆش',
      leftLabel: 'ماوە',
      soldOfLabel: 'فرۆشراو لە',
      perDayNeeded: 'ڕۆژانە پێویستە',
      overTargetBy: 'زیادە فرۆشراو',
      completedBadge: 'ئامانج گەیشت',
      remainingValue: 'بەهای ماوە',
      noQuotaTitle: 'هیچ ئامانجێکی چالاک نییە',
      noQuotaBody: 'ئامانجێکی سێ مانگی دروست بکە یان داتای نموونەیی بهێنەوە بۆ دەستپێکردن.',
      createQuotaCta: 'دروستکردنی بەش',
      noTargetsInQuotaTitle: 'هیچ کاڵایەک لەم بەشەدا نییە',
      noTargetsInQuotaBody: 'دەرمان یان ئامێری پزیشکی زیاد بکە لەگەڵ بڕی پێویست بۆ فرۆشتن.',
      switchQuota: 'گۆڕینی بەش',
      daysLeftShort: 'ڕۆژ ماوە',
      quotasTitle: 'بەشەکانی فرۆشتن',
      newQuota: 'بەشی نوێ',
      editQuota: 'دەستکاری بەش',
      quotaTitleLabel: 'ناوی بەش',
      quotaTitleHint: 'نموونە: چارەکی یەکەمی ٢٠٢٧',
      durationPresetLabel: 'ماوەی بەش',
      preset1Month: '١ مانگ',
      preset2Months: '٢ مانگ',
      preset3Months: '٣ مانگ (چارەک)',
      preset6Months: '٦ مانگ',
      presetCustom: 'دیاریکراو',
      startDate: 'بەرواری دەستپێک',
      endDate: 'بەرواری کۆتایی',
      totalDuration: 'کۆی ماوە',
      makeActiveQuota: 'دانان وەک بەشی چالاک',
      manageTargets: 'بەڕێوەبردنی ئامانج',
      addItemToQuota: 'زیادکردنی کاڵا بۆ بەش',
      editItemTarget: 'دەستکاری ئامانجی کاڵا',
      pickFromCatalog: 'لە کاڵاکان',
      createNewItemInline: 'کاڵای نوێ',
      targetQuantityLabel: 'بڕی پێویست بۆ فرۆشتن',
      unitPriceLabel: 'نرخی دانە',
      totalTargetValue: 'بەهای ئامانج',
      noQuotasYetTitle: 'هیچ بەشێک دروست نەکراوە',
      noQuotasYetBody: 'بەشی نوێ دابگرە بۆ دانانی چارەکە ساڵ (٣ مانگ) یان هەر ماوەیەکی تر.',
      deleteQuotaConfirmTitle: 'بەشەکە بسڕدرێتەوە؟',
      deleteQuotaConfirmBody: 'هەموو ئامانجەکانی ناو ئەم بەشە و گەیاندنەکانی دەسڕێنەوە.',
      itemsCountLabel: 'کاڵا',
      backToQuotas: 'گەڕانەوە',
      allItemsAddedHint: 'هەموو کاڵاکان لەم بەشەدان. بچۆ سەر کاڵای نوێ بۆ زیادکردنی کاڵای تر.',
      catalogTitle: 'لیستی کاڵاکان',
      addItem: 'زیادکردنی کاڵا',
      editItem: 'دەستکاری کاڵا',
      itemNameLabel: 'ناوی کاڵا',
      itemNameHint: 'نموونە: Amoxil-IR 500mg',
      categoryLabel: 'جۆر',
      unitTypeLabel: 'جۆری یەکە',
      unitTypeHint: 'پاکەت، بەستە، ئامێر...',
      unitCostLabel: 'نرخی یەکە',
      originalPriceLabel: 'نرخی تۆمارکراو',
      noCatalogItemsTitle: 'لیستی کاڵاکان بەتاڵە',
      noCatalogItemsBody: 'دەرمان و ئامێری پزیشکی زیاد بکە لەگەڵ نرخ و دراوەکەیان.',
      deleteItemConfirmTitle: 'کاڵاکە بسڕدرێتەوە؟',
      deleteItemConfirmBody: 'ئەم کاڵایە لە هەموو بەشەکانیش لادەبرێت.',
      deliveriesTitle: 'گەیاندن بۆ پزیشکان',
      logDelivery: 'تۆمارکردنی گەیاندن',
      editDelivery: 'دەستکاری گەیاندن',
      selectQuotaItem: 'کاڵا لە بەشی چالاک',
      quantityLabel: 'بڕی فرۆشراو',
      saleValuePreview: 'بەهای گەیاندن',
      afterSaleLeft: 'ماوە دوای ئەم فرۆشتنە',
      doctorOrClinicLabel: 'ناوی پزیشک / کلینیک',
      doctorOrClinicHint: 'نموونە: د. لەیلە حەسەن — هەولێر',
      governorateLabel: 'پارێزگای عێراق',
      deliveryDateLabel: 'بەرواری گەیاندن',
      totalDeliveriesLabel: 'گەیاندنەکان',
      totalUnitsDelivered: 'دانەی گەیەندراو',
      noDeliveriesTitle: 'هیچ گەیاندنێک نییە',
      noDeliveriesBody: 'گەیاندنی دەرمان بۆ پزیشکان تۆمار بکە تاوەکو ئامانجە ماوەکەت خۆکارانە کەم ببێتەوە.',
      deleteDeliveryConfirmTitle: 'گەیاندنەکە بسڕدرێتەوە؟',
      deleteDeliveryConfirmBody: 'ئەم بڕە دەگەڕێندرێتەوە سەر ماوەی ئامانجەکە.',
      addQuotaItemFirstHint: 'سەرەتا لانیکەم کاڵایەک زیاد بکە بۆ بەشی چالاک پێش تۆمارکردنی گەیاندن.',
      targetReachedNote: 'ئامانجی ئەم کاڵایە تەواو بوو!',
      settingsTitle: 'ڕێکخستنەکان و ئامرازی نمایش',
      appearanceSection: 'ڕووکار',
      themeSystem: 'سیستەم',
      themeLight: 'ڕووناک',
      themeDark: 'تاریک',
      languagesSection: 'زمانەکان (ئارەزوومەندانە)',
      activeLanguageLabel: 'زمانی چالاک',
      visibleLanguagesHint: 'ئەو زمانانە هەڵبژێرە کە لە گۆڕەری خێرای سەرەوە دەردەکەون.',
      atLeastOneLanguage: 'لانیکەم دەبێت زمانێک چالاک بمێنێتەوە.',
      currencySection: 'دراوەکان (دۆلار و دیناری عێراقی)',
      enableUsdLabel: 'چالاککردنی دۆلاری ئەمریکی (USD $)',
      enableIqdLabel: 'چالاککردنی دیناری عێراقی (IQD د.ع)',
      displayModeLabel: 'شێوازی نیشاندان',
      modeUsdOnly: 'دۆلار ($)',
      modeIqdOnly: 'دینار (د.ع)',
      modeBoth: 'هەردووک',
      exchangeRateLabel: 'نرخی گۆڕینەوە (١ دۆلار = ؟ دینار)',
      exchangeRateHint: 'بەکاردێت بۆ گۆڕینی دراوە تێکەڵاوەکان لە کۆی گشتیدا.',
      atLeastOneCurrency: 'لانیکەم دەبێت دراوێک چالاک بمێنێتەوە.',
      employeeSection: 'زانیاری کارمەند',
      employeeNameLabel: 'ناوی کارمەند',
      employeeRoleLabel: 'پۆست / پلە',
      employeeRegionLabel: 'ناوچەی کارکردن',
      backupSection: 'پاشەکەوت و گواستنەوە',
      exportBackup: 'داگرتنی فایل JSON',
      importBackup: 'هێنانەوەی فایل JSON',
      backupExported: 'فایلی پاشەکەوت داگیرا',
      backupImported: 'داتاکان بە سەرکەوتوویی هێنرانەوە',
      backupInvalid: 'فایلی پاشەکەوت دروست نییە.',
      demoControlsSection: 'داتای نموونەیی و نمایش',
      resetDemoData: 'گەڕاندنەوەی داتای نموونەیی',
      resetDemoDataSubtitle: 'گەڕاندنەوەی کاڵا و ئامانج و گەیاندنە نموونەییەکان.',
      resetDemoConfirmTitle: 'داتای نموونەیی بگەڕێتەوە؟',
      resetDemoConfirmBody: 'داتاکانی ئێستا بە داتای نموونەیی کۆمپانیای دەرمان دەگۆڕدرێن.',
      clearAllData: 'سڕینەوەی هەموو داتاکان (دەستپێکی نوێ)',
      clearAllDataSubtitle: 'بەتاڵکردنی هەموو کاڵا و بەش و گەیاندنەکان بۆ تاقیکردنەوەی دەستی.',
      clearAllConfirmTitle: 'هەموو داتاکان بسڕدرێنەوە؟',
      clearAllConfirmBody: 'هەموو کاڵا و بەش و گەیاندنەکان دەسڕێنەوە. ڕێکخستنی زمان و دراو دەمێننەوە.',
      clearButton: 'سڕینەوەی هەموو',
      validationRequired: 'ئەم خانەیە پێویستە.',
      validationPositiveNumber: 'ژمارەیەکی دروست بنووسە.',
      validationEndAfterStart: 'بەرواری کۆتایی دەبێت دوای دەستپێک بێت.',
      savedToast: 'بە سەرکەوتوویی پاشەکەوت کرا',
      demoRestoredToast: 'داتای نموونەیی گەڕێندرایەوە',
      dataClearedToast: 'هەموو داتاکان سڕانەوە',
      worksOfflineHint: 'بەبێ ئینتەرنێت کاردەکات · داتا لەم ئامێرەدا پاشەکەوت دەبێت.'
    }
  };

  /* ------------------------------------------------------------------ */
  /*  Pure Calculation Engine (Parity with Android QuotaCalculations.kt) */
  /* ------------------------------------------------------------------ */

  const QuotaCalc = {
    todayEpochDay() {
      const now = new Date();
      return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / MS_PER_DAY);
    },

    epochDayToIso(epochDay) {
      const d = new Date(epochDay * MS_PER_DAY);
      const y = d.getUTCFullYear();
      const m = String(d.getUTCMonth() + 1).padStart(2, '0');
      const day = String(d.getUTCDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    },

    isoToEpochDay(iso) {
      if (!iso || typeof iso !== 'string') return this.todayEpochDay();
      const parts = iso.split('-').map(Number);
      if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return this.todayEpochDay();
      return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / MS_PER_DAY);
    },

    formatEpochDayShort(epochDay, lang) {
      const d = new Date(epochDay * MS_PER_DAY);
      const day = d.getUTCDate();
      const month = d.getUTCMonth();
      const year = d.getUTCFullYear();
      const months = {
        en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
        ckb: ['کانوونی دووەم', 'شوبات', 'ئازار', 'نیسان', 'ئایار', 'حوزەیران', 'تەممووز', 'ئاب', 'ئەیلوول', 'تشرینی یەکەم', 'تشرینی دووەم', 'کانوونی یەکەم']
      };
      const mName = (months[lang] || months.en)[month];
      return `${day} ${mName} ${year}`;
    },

    normalizeNumericInput(raw) {
      if (raw == null) return '';
      let out = '';
      for (const ch of String(raw)) {
        const code = ch.charCodeAt(0);
        if (code >= 0x0660 && code <= 0x0669) {
          out += String(code - 0x0660);
        } else if (code >= 0x06F0 && code <= 0x06F9) {
          out += String(code - 0x06F0);
        } else if (ch === '٫') {
          out += '.';
        } else if (ch === '٬' || ch === ',' || ch === ' ') {
          // skip separators
        } else {
          out += ch;
        }
      }
      return out;
    },

    parsePositiveDouble(raw) {
      const norm = this.normalizeNumericInput(raw).trim();
      if (!norm) return null;
      const val = Number(norm);
      return Number.isFinite(val) && val >= 0 ? val : null;
    },

    parsePositiveInt(raw) {
      const norm = this.normalizeNumericInput(raw).trim();
      if (!/^\d+$/.test(norm)) return null;
      const val = Number.parseInt(norm, 10);
      return Number.isFinite(val) && val >= 0 ? val : null;
    },

    safeRate(rate) {
      return Number.isFinite(rate) && rate > 0 ? rate : 1500;
    },

    convertAmount(amount, from, to, rate) {
      if (from === to) return amount;
      const r = this.safeRate(rate);
      if (from === 'USD' && to === 'IQD') return amount * r;
      if (from === 'IQD' && to === 'USD') return amount / r;
      return amount;
    },

    resolveEffectiveCurrencyMode(settings) {
      if (settings.usdEnabled && !settings.iqdEnabled) return 'USD';
      if (!settings.usdEnabled && settings.iqdEnabled) return 'IQD';
      return settings.currencyDisplayMode || 'BOTH';
    },

    allowedCurrencyModes(settings) {
      if (settings.usdEnabled && settings.iqdEnabled) return ['USD', 'IQD', 'BOTH'];
      if (settings.usdEnabled) return ['USD'];
      if (settings.iqdEnabled) return ['IQD'];
      return ['USD'];
    },

    formatNumber(val) {
      return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(val));
    },

    formatRate(val) {
      return val >= 10
        ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val)
        : val.toFixed(1);
    },

    formatSingleCurrency(amount, currency, lang) {
      if (currency === 'USD') {
        const hasDecimals = Math.abs(amount - Math.round(amount)) >= 0.005;
        const formatted = new Intl.NumberFormat('en-US', {
          minimumFractionDigits: hasDecimals ? 2 : 0,
          maximumFractionDigits: hasDecimals ? 2 : 0
        }).format(amount);
        return `\u2066$${formatted}\u2069`;
      }
      const rounded = Math.round(amount);
      const formatted = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(rounded);
      return lang === 'en' ? `\u2066${formatted} IQD\u2069` : `\u2067\u2066${formatted}\u2069 د.ع\u2069`;
    },

    formatAmountInMode(amount, sourceCurrency, settings) {
      const mode = this.resolveEffectiveCurrencyMode(settings);
      const r = this.safeRate(settings.usdToIqdRate);
      if (mode === 'USD') {
        return this.formatSingleCurrency(this.convertAmount(amount, sourceCurrency, 'USD', r), 'USD', settings.language);
      }
      if (mode === 'IQD') {
        return this.formatSingleCurrency(this.convertAmount(amount, sourceCurrency, 'IQD', r), 'IQD', settings.language);
      }
      const usd = this.convertAmount(amount, sourceCurrency, 'USD', r);
      const iqd = this.convertAmount(amount, sourceCurrency, 'IQD', r);
      return `${this.formatSingleCurrency(usd, 'USD', settings.language)} · ${this.formatSingleCurrency(iqd, 'IQD', settings.language)}`;
    },

    formatUsdInMode(usdAmount, settings) {
      return this.formatAmountInMode(usdAmount, 'USD', settings);
    },

    classifyPace(isCompleted, hasItems, todayEpochDay, startEpochDay, endEpochDay, progressFraction, timeElapsedFraction) {
      if (hasItems && isCompleted) return 'COMPLETED';
      if (todayEpochDay > endEpochDay && hasItems && !isCompleted) return 'EXPIRED';
      if (todayEpochDay < startEpochDay) return 'UPCOMING';
      if (!hasItems) return 'ON_TRACK';
      if (progressFraction >= timeElapsedFraction + 0.08) return 'AHEAD';
      if (progressFraction >= timeElapsedFraction - 0.10) return 'ON_TRACK';
      return 'BEHIND';
    },

    computeQuotaSummary(quota, quotaItems, catalogById, deliveries, usdToIqdRate, todayEpochDay) {
      const rate = this.safeRate(usdToIqdRate);
      const totalDays = Math.max(1, quota.endEpochDay - quota.startEpochDay);
      const elapsedDays = Math.max(0, Math.min(totalDays, todayEpochDay - quota.startEpochDay));
      const daysRemaining = Math.max(0, quota.endEpochDay - todayEpochDay);
      const timeElapsedFraction = elapsedDays / totalDays;

      const quotaDeliveries = deliveries.filter((d) => d.quotaId === quota.id);
      const soldMap = new Map();
      for (const d of quotaDeliveries) {
        soldMap.set(d.quotaItemId, (soldMap.get(d.quotaItemId) || 0) + d.quantity);
      }

      const relevant = quotaItems.filter((qi) => qi.quotaId === quota.id);
      const items = [];
      for (const qi of relevant) {
        const cat = catalogById.get(qi.itemId);
        if (!cat) continue;
        const sold = soldMap.get(qi.id) || 0;
        const target = Math.max(0, qi.targetQuantity);
        const remaining = Math.max(0, target - sold);
        const over = Math.max(0, sold - target);
        const frac = target > 0 ? Math.max(0, Math.min(1, sold / target)) : 0;
        const isDone = target > 0 && remaining === 0;
        const unitUsd = this.convertAmount(qi.unitPrice, qi.currency, 'USD', rate);
        const reqDaily = (daysRemaining > 0 && remaining > 0) ? (remaining / daysRemaining) : 0;
        const pace = this.classifyPace(isDone, target > 0, todayEpochDay, quota.startEpochDay, quota.endEpochDay, frac, timeElapsedFraction);

        items.push({
          quotaItem: qi,
          catalogItem: cat,
          soldQuantity: sold,
          remainingQuantity: remaining,
          overTargetQuantity: over,
          progressFraction: frac,
          isCompleted: isDone,
          targetValueUsd: unitUsd * target,
          soldValueUsd: unitUsd * sold,
          remainingValueUsd: unitUsd * remaining,
          requiredDailyUnits: reqDaily,
          paceStatus: pace
        });
      }

      const totalTargetUnits = items.reduce((s, i) => s + i.quotaItem.targetQuantity, 0);
      const totalUnitsSold = items.reduce((s, i) => s + i.soldQuantity, 0);
      const totalUnitsRemaining = items.reduce((s, i) => s + i.remainingQuantity, 0);
      const cappedSoldSum = items.reduce((s, i) => s + Math.min(i.soldQuantity, i.quotaItem.targetQuantity), 0);
      const overallProgressFraction = totalTargetUnits > 0 ? Math.max(0, Math.min(1, cappedSoldSum / totalTargetUnits)) : 0;
      const totalTargetValueUsd = items.reduce((s, i) => s + i.targetValueUsd, 0);
      const totalSoldValueUsd = items.reduce((s, i) => s + i.soldValueUsd, 0);
      const totalRemainingValueUsd = items.reduce((s, i) => s + i.remainingValueUsd, 0);
      const completedItemCount = items.filter((i) => i.isCompleted).length;
      const paceStatus = this.classifyPace(
        items.length > 0 && totalUnitsRemaining === 0,
        items.length > 0,
        todayEpochDay,
        quota.startEpochDay,
        quota.endEpochDay,
        overallProgressFraction,
        timeElapsedFraction
      );

      return {
        quota,
        totalDays,
        elapsedDays,
        daysRemaining,
        timeElapsedFraction,
        items,
        totalTargetUnits,
        totalUnitsSold,
        totalUnitsRemaining,
        completedItemCount,
        overallProgressFraction,
        totalTargetValueUsd,
        totalSoldValueUsd,
        totalRemainingValueUsd,
        paceStatus,
        deliveryCount: quotaDeliveries.length
      };
    },

    formatDurationHuman(totalDays, lang) {
      const months = Math.floor(totalDays / 30);
      const rem = totalDays % 30;
      if (lang === 'en') {
        if (months >= 1 && rem <= 3) return months === 1 ? `1 month (${totalDays} days)` : `${months} months (${totalDays} days)`;
        if (months >= 1 && rem >= 27) return `${months + 1} months (${totalDays} days)`;
        if (months >= 1) return `${months} mo, ${rem} d (${totalDays} days)`;
        return totalDays === 1 ? '1 day' : `${totalDays} days`;
      }
      if (lang === 'ar') {
        if (months >= 1 && rem <= 3) {
          return months === 1 ? `شهر واحد (${totalDays} يوم)` : months === 2 ? `شهران (${totalDays} يوم)` : `${months} أشهر (${totalDays} يوم)`;
        }
        if (months >= 1 && rem >= 27) {
          const m = months + 1;
          return m === 2 ? `شهران (${totalDays} يوم)` : `${m} أشهر (${totalDays} يوم)`;
        }
        if (months >= 1) return `${months} شهر و ${rem} يوم (${totalDays} يوم)`;
        return `${totalDays} يوم`;
      }
      if (months >= 1 && rem <= 3) return `${months} مانگ (${totalDays} ڕۆژ)`;
      if (months >= 1 && rem >= 27) return `${months + 1} مانگ (${totalDays} ڕۆژ)`;
      if (months >= 1) return `${months} مانگ و ${rem} ڕۆژ`;
      return `${totalDays} ڕۆژ`;
    },

    formatTimeLeftHuman(daysRemaining, todayEpochDay, endEpochDay, lang) {
      if (todayEpochDay > endEpochDay) {
        const ago = todayEpochDay - endEpochDay;
        if (lang === 'en') return `Ended ${ago} days ago`;
        if (lang === 'ar') return `انتهت قبل ${ago} يوم`;
        return `پێش ${ago} ڕۆژ کۆتایی هات`;
      }
      if (daysRemaining === 0) {
        if (lang === 'en') return 'Last day today';
        if (lang === 'ar') return 'آخر يوم اليوم';
        return 'دوایین ڕۆژ ئەمڕۆیە';
      }
      const months = Math.floor(daysRemaining / 30);
      const rem = daysRemaining % 30;
      if (lang === 'en') {
        if (months >= 1 && rem === 0) return `${months} mo left (${daysRemaining} d)`;
        if (months >= 1) return `${months} mo, ${rem} d left`;
        return daysRemaining === 1 ? '1 day left' : `${daysRemaining} days left`;
      }
      if (lang === 'ar') {
        if (months >= 1 && rem === 0) return `متبقي ${months} شهر (${daysRemaining} يوم)`;
        if (months >= 1) return `متبقي ${months} شهر و ${rem} يوم`;
        return daysRemaining === 1 ? 'متبقي يوم واحد' : `متبقي ${daysRemaining} يوم`;
      }
      if (months >= 1 && rem === 0) return `${months} مانگ ماوە (${daysRemaining} ڕۆژ)`;
      if (months >= 1) return `${months} مانگ و ${rem} ڕۆژ ماوە`;
      return `${daysRemaining} ڕۆژ ماوە`;
    }
  };

  /* Export pure helpers for Node automated testing */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuotaCalc, STRINGS, GOVERNORATES, LANGUAGES, CURRENCY_MODES };
    if (typeof window === 'undefined') return;
  }

  /* ------------------------------------------------------------------ */
  /*  Sample Iraqi Pharma Data Seeder                                    */
  /* ------------------------------------------------------------------ */

  function defaultSettings() {
    return {
      language: 'en',
      enabledLanguages: ['en', 'ar', 'ckb'],
      usdEnabled: true,
      iqdEnabled: true,
      currencyDisplayMode: 'BOTH',
      usdToIqdRate: 1500,
      employeeName: 'Dr. Zaid Al-Khatib',
      employeeRole: 'Senior Medical Rep',
      employeeRegion: 'Baghdad & Central Iraq'
    };
  }

  function buildSampleData(existingSettings) {
    const today = QuotaCalc.todayEpochDay();
    const d = new Date(today * MS_PER_DAY);
    const year = d.getUTCFullYear();
    const quarter = Math.floor(d.getUTCMonth() / 3) + 1;
    const prevQ = quarter === 1 ? 4 : quarter - 1;
    const prevY = quarter === 1 ? year - 1 : year;

    const catalogItems = [
      { id: 1, name: 'Amoxil-IR 500mg', category: 'MEDICINE', unitLabel: 'Box', unitPrice: 14, currency: 'USD', notes: '20 capsules · Broad-spectrum antibiotic' },
      { id: 2, name: 'CardioStat 20mg', category: 'MEDICINE', unitLabel: 'Box', unitPrice: 22.5, currency: 'USD', notes: '30 tablets · Hypertension & lipid therapy' },
      { id: 3, name: 'GlucoGuard Insulin Pen', category: 'MEDICINE', unitLabel: 'Pack', unitPrice: 38, currency: 'USD', notes: '5 pre-filled pens · Cold-chain delivery' },
      { id: 4, name: 'VitaShield D3 Drops', category: 'MEDICINE', unitLabel: 'Bottle', unitPrice: 12000, currency: 'IQD', notes: '30 ml pediatric oral drops' },
      { id: 5, name: 'DermaHeal Sterile Gel', category: 'MEDICINE', unitLabel: 'Tube', unitPrice: 16500, currency: 'IQD', notes: '50g post-procedure wound care gel' },
      { id: 6, name: 'AccuPulse Digital Glucometer', category: 'MEDICAL_DEVICE', unitLabel: 'Device', unitPrice: 45, currency: 'USD', notes: 'Includes 25 test strips & carrying case' },
      { id: 7, name: 'AeroNeb Portable Nebulizer', category: 'MEDICAL_DEVICE', unitLabel: 'Unit', unitPrice: 65, currency: 'USD', notes: 'Silent mesh inhalation system' },
      { id: 8, name: 'SurgiSafe IV Cannula Set', category: 'MEDICAL_DEVICE', unitLabel: 'Kit', unitPrice: 24000, currency: 'IQD', notes: 'Box of 50 sterile hospital sets' }
    ];

    const activeStart = today - 38;
    const prevStart = today - 130;
    const quotas = [
      {
        id: 1,
        title: `Q${quarter} ${year} · Quarterly Target`,
        startEpochDay: activeStart,
        endEpochDay: activeStart + 90,
        notes: 'Standard 3-month distribution quota for hospitals & private clinics across Iraq.',
        isActive: true
      },
      {
        id: 2,
        title: `Q${prevQ} ${prevY} · Previous Quarter`,
        startEpochDay: prevStart,
        endEpochDay: today - 40,
        notes: 'Completed 90-day cycle — 100% of targets achieved.',
        isActive: false
      }
    ];

    const quotaItems = [
      { id: 1, quotaId: 1, itemId: 1, targetQuantity: 120, unitPrice: 14, currency: 'USD' },
      { id: 2, quotaId: 1, itemId: 2, targetQuantity: 80, unitPrice: 22.5, currency: 'USD' },
      { id: 3, quotaId: 1, itemId: 3, targetQuantity: 60, unitPrice: 38, currency: 'USD' },
      { id: 4, quotaId: 1, itemId: 6, targetQuantity: 40, unitPrice: 45, currency: 'USD' },
      { id: 5, quotaId: 1, itemId: 7, targetQuantity: 25, unitPrice: 65, currency: 'USD' },
      { id: 6, quotaId: 1, itemId: 8, targetQuantity: 90, unitPrice: 24000, currency: 'IQD' },
      { id: 7, quotaId: 2, itemId: 1, targetQuantity: 100, unitPrice: 14, currency: 'USD' },
      { id: 8, quotaId: 2, itemId: 4, targetQuantity: 75, unitPrice: 12000, currency: 'IQD' },
      { id: 9, quotaId: 2, itemId: 5, targetQuantity: 50, unitPrice: 16500, currency: 'IQD' }
    ];

    const deliveries = [
      { id: 1, quotaId: 1, quotaItemId: 1, quantity: 70, doctorName: 'Dr. Layla Hassan — Baghdad Medical City', governorate: 'BAGHDAD', deliveryEpochDay: today - 26, notes: 'Monthly ward supply' },
      { id: 2, quotaId: 1, quotaItemId: 1, quantity: 50, doctorName: 'Dr. Omar Kareem — Al-Salam Clinic', governorate: 'NINEVEH', deliveryEpochDay: today - 11, notes: 'Completed clinic batch' },
      { id: 3, quotaId: 1, quotaItemId: 2, quantity: 32, doctorName: 'Dr. Harem Salih — Rizgary Teaching Hospital', governorate: 'ERBIL', deliveryEpochDay: today - 20, notes: 'Cardiology unit' },
      { id: 4, quotaId: 1, quotaItemId: 2, quantity: 20, doctorName: 'Dr. Mustafa Jawad — Al-Sadr General Hospital', governorate: 'NAJAF', deliveryEpochDay: today - 7, notes: 'Repeat order' },
      { id: 5, quotaId: 1, quotaItemId: 3, quantity: 20, doctorName: 'Dr. Shilan Aziz — Shar Hospital', governorate: 'SULAYMANIYAH', deliveryEpochDay: today - 18, notes: 'Cold-chain verified' },
      { id: 6, quotaId: 1, quotaItemId: 3, quantity: 14, doctorName: 'Dr. Ali Al-Mansoor — Al-Mawani Hospital', governorate: 'BASRA', deliveryEpochDay: today - 5, notes: 'Insulin clinic' },
      { id: 7, quotaId: 1, quotaItemId: 4, quantity: 12, doctorName: 'Dr. Dler Mohammed — Azadi Teaching Hospital', governorate: 'DUHOK', deliveryEpochDay: today - 14, notes: 'Outpatient diabetes center' },
      { id: 8, quotaId: 1, quotaItemId: 4, quantity: 10, doctorName: 'Dr. Zainab Tariq — Al-Yarmouk Clinic', governorate: 'BAGHDAD', deliveryEpochDay: today - 3, notes: 'Starter kits included' },
      { id: 9, quotaId: 1, quotaItemId: 5, quantity: 6, doctorName: 'Dr. Rawan Al-Kubaisi — Pediatric Center', governorate: 'BAGHDAD', deliveryEpochDay: today - 9, notes: 'Initial demo order' },
      { id: 10, quotaId: 1, quotaItemId: 6, quantity: 24, doctorName: 'Dr. Haider Al-Rubaye — Basra Teaching Hospital', governorate: 'BASRA', deliveryEpochDay: today - 4, notes: 'ER surgical supply' },
      { id: 11, quotaId: 2, quotaItemId: 7, quantity: 100, doctorName: 'Dr. Tariq Al-Azzawi — Ibn Sina Hospital', governorate: 'BAGHDAD', deliveryEpochDay: prevStart + 65, notes: 'Full quarter delivery' },
      { id: 12, quotaId: 2, quotaItemId: 8, quantity: 75, doctorName: 'Dr. Karzan Barzani — Raparin Pediatric', governorate: 'ERBIL', deliveryEpochDay: prevStart + 58, notes: 'Seasonal pediatric run' },
      { id: 13, quotaId: 2, quotaItemId: 9, quantity: 50, doctorName: 'Dr. Noor Al-Huda — Al-Kafeel Clinic', governorate: 'KARBALA', deliveryEpochDay: prevStart + 72, notes: 'Dermatology department' }
    ];

    return {
      settings: existingSettings ? { ...defaultSettings(), ...existingSettings } : defaultSettings(),
      catalogItems,
      quotas,
      quotaItems,
      deliveries,
      nextId: { catalog: 9, quota: 3, quotaItem: 10, delivery: 14 }
    };
  }

  /* ------------------------------------------------------------------ */
  /*  Storage & Helpers                                                  */
  /* ------------------------------------------------------------------ */

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.settings && Array.isArray(parsed.catalogItems) && Array.isArray(parsed.quotas)) {
          return parsed;
        }
      }
    } catch (e) {}
    const fresh = buildSampleData();
    saveState(fresh);
    return fresh;
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function govName(code, lang) {
    const g = GOVERNORATES.find((item) => item.code === code) || GOVERNORATES[0];
    return g[lang] || g.en;
  }

  function paceColorCss(status) {
    return `var(--status-${status.toLowerCase().replace('_', '-')})`;
  }

  function paceLabel(status, s) {
    switch (status) {
      case 'COMPLETED': return s.statusCompleted;
      case 'AHEAD': return s.statusAhead;
      case 'ON_TRACK': return s.statusOnTrack;
      case 'BEHIND': return s.statusBehind;
      case 'EXPIRED': return s.statusExpired;
      default: return s.statusUpcoming;
    }
  }

  function getColorSchemePref() {
    try {
      const v = localStorage.getItem(COLOR_SCHEME_KEY);
      if (v === 'light' || v === 'dark') return v;
    } catch (e) {}
    return 'light dark';
  }

  function applyColorScheme(value) {
    const normalized = (value === 'light' || value === 'dark') ? value : 'light dark';
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = normalized;
    try {
      if (normalized === 'light dark') {
        localStorage.removeItem(COLOR_SCHEME_KEY);
      } else {
        localStorage.setItem(COLOR_SCHEME_KEY, normalized);
      }
    } catch (e) {}
  }

  window.addEventListener('storage', (e) => {
    if (e.key === COLOR_SCHEME_KEY) {
      applyColorScheme(e.newValue);
    } else if (e.key === STORAGE_KEY && e.newValue) {
      try {
        state = JSON.parse(e.newValue);
        render();
      } catch (err) {}
    }
  });

  /* ------------------------------------------------------------------ */
  /*  SVG Icons (Clean crisp stroke/fill icons)                          */
  /* ------------------------------------------------------------------ */

  const ICONS = {
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
    med: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="12" height="16" rx="2.5"/><path d="M9 4V2h6v2M12 10v6M9 13h6"/></svg>',
    device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M12 11v5M9.5 13.5h5"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="5" width="14" height="11" rx="2"/><path d="M15 9h4l3 4v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0A1.65 1.65 0 0 0 9 3.09V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0A1.65 1.65 0 0 0 20.91 11H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.2"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'
  };

  /* ------------------------------------------------------------------ */
  /*  App State                                                          */
  /* ------------------------------------------------------------------ */

  let state = loadState();
  let view = {
    tab: 'dashboard',
    managingQuotaId: null,
    dashboardFilter: 'ALL',
    catalogFilter: 'ALL',
    catalogQuery: '',
    deliveryGovFilter: 'ALL',
    deliveryQuery: ''
  };
  let toastTimer = null;

  const S = () => STRINGS[state.settings.language] || STRINGS.en;

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function getDerived() {
    const today = QuotaCalc.todayEpochDay();
    const catalogById = new Map(state.catalogItems.map((i) => [i.id, i]));
    const quotaItemById = new Map(state.quotaItems.map((i) => [i.id, i]));
    const sortedQuotas = [...state.quotas].sort((a, b) => (b.isActive - a.isActive) || (b.startEpochDay - a.startEpochDay));
    const summaries = sortedQuotas.map((q) =>
      QuotaCalc.computeQuotaSummary(q, state.quotaItems, catalogById, state.deliveries, state.settings.usdToIqdRate, today)
    );
    const activeSummary = summaries.find((s) => s.quota.isActive) || summaries[0] || null;
    return { today, catalogById, quotaItemById, summaries, activeSummary };
  }

  function persistAndRender() {
    saveState(state);
    render();
  }

  /* ------------------------------------------------------------------ */
  /*  Native Dialog Helpers + Safari closedby fallback                   */
  /* ------------------------------------------------------------------ */

  function setupDialogFallbacks() {
    const dialogs = document.querySelectorAll('dialog');
    dialogs.forEach((dialog) => {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      }
    }
  }

  function openConfirmDialog({ title, body, confirmText, destructive = true, onConfirm }) {
    const dialog = document.getElementById('dialog-confirm');
    const s = S();
    dialog.innerHTML = `
      <div class="dialog-inner">
        <div class="dialog-header">
          <h1 id="dialog-confirm-title" class="dialog-title">${escapeHtml(title)}</h1>
          <button type="button" class="icon-btn" data-close-dialog aria-label="${escapeHtml(s.close)}">${ICONS.close}</button>
        </div>
        <p>${escapeHtml(body)}</p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-secondary" data-close-dialog autofocus>${escapeHtml(s.cancel)}</button>
          <button type="button" class="btn ${destructive ? 'btn-danger' : 'btn-primary'}" id="confirm-yes-btn">${escapeHtml(confirmText)}</button>
        </div>
      </div>`;
    dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    dialog.querySelector('#confirm-yes-btn').addEventListener('click', () => {
      dialog.close();
      onConfirm();
    });
    dialog.showModal();
  }

  /* ------------------------------------------------------------------ */
  /*  Shell Rendering (Top bar, Sidebar, Bottom bar)                     */
  /* ------------------------------------------------------------------ */

  function renderTopBar() {
    const s = S();
    const st = state.settings;
    const allowedModes = QuotaCalc.allowedCurrencyModes(st);
    const activeMode = QuotaCalc.resolveEffectiveCurrencyMode(st);
    const modeObj = CURRENCY_MODES.find((m) => m.code === activeMode) || CURRENCY_MODES[2];
    const langObj = LANGUAGES.find((l) => l.code === st.language) || LANGUAGES[0];

    document.getElementById('top-bar').innerHTML = `
      <div class="top-bar-inner">
        <div class="brand-group">
          <img src="./icon.svg" alt="" class="brand-mark">
          <span class="brand-title">${escapeHtml(s.appName)}</span>
        </div>
        <div class="top-actions">
          <button type="button" class="pill-btn pill-currency" id="btn-cycle-currency"
            aria-label="${escapeHtml(s.displayModeLabel)}" ${allowedModes.length <= 1 ? 'disabled' : ''}>
            ${activeMode === 'BOTH'
              ? '<span class="currency-pill-inner"><span>$</span><span class="pill-sep" aria-hidden="true">|</span><span>د.ع</span></span>'
              : `<span class="ltr-isolate">${escapeHtml(modeObj.pillLabel)}</span>`}
          </button>
          <button type="button" class="pill-btn pill-language" id="btn-cycle-lang"
            aria-label="${escapeHtml(s.activeLanguageLabel)}" ${st.enabledLanguages.length <= 1 ? 'disabled' : ''}>
            ${escapeHtml(langObj.shortLabel)}
          </button>
          <button type="button" class="icon-btn" id="btn-open-settings" aria-label="${escapeHtml(s.settingsTitle)}">
            ${ICONS.settings}
          </button>
        </div>
      </div>`;

    document.getElementById('btn-cycle-currency').addEventListener('click', () => {
      const modes = QuotaCalc.allowedCurrencyModes(state.settings);
      if (modes.length <= 1) return;
      const cur = QuotaCalc.resolveEffectiveCurrencyMode(state.settings);
      state.settings.currencyDisplayMode = modes[(modes.indexOf(cur) + 1) % modes.length];
      persistAndRender();
    });

    document.getElementById('btn-cycle-lang').addEventListener('click', () => {
      const enabled = LANGUAGES.map((l) => l.code).filter((c) => state.settings.enabledLanguages.includes(c));
      if (enabled.length <= 1) return;
      const idx = enabled.indexOf(state.settings.language);
      state.settings.language = enabled[(idx + 1) % enabled.length];
      persistAndRender();
    });

    document.getElementById('btn-open-settings').addEventListener('click', openSettingsDialog);
  }

  function renderNavs() {
    const s = S();
    const tabs = [
      { id: 'dashboard', label: s.navDashboard, icon: ICONS.target },
      { id: 'quotas', label: s.navQuotas, icon: ICONS.calendar },
      { id: 'catalog', label: s.navCatalog, icon: ICONS.med },
      { id: 'deliveries', label: s.navDeliveries, icon: ICONS.truck }
    ];

    document.getElementById('side-nav').innerHTML = `
      ${tabs.map((t) => `
        <button type="button" class="side-nav-btn" data-tab="${t.id}" ${view.tab === t.id ? 'aria-current="page"' : ''}>
          ${t.icon}<span>${escapeHtml(t.label)}</span>
        </button>`).join('')}
      <div class="side-nav-footer">
        <button type="button" class="side-nav-btn" id="side-settings-btn">
          ${ICONS.settings}<span>${escapeHtml(s.settingsTitle)}</span>
        </button>
        <p class="side-meta">${escapeHtml(s.worksOfflineHint)}</p>
      </div>`;

    document.getElementById('bottom-nav').innerHTML = tabs.map((t) => `
      <button type="button" class="bottom-nav-btn" data-tab="${t.id}" ${view.tab === t.id ? 'aria-current="page"' : ''}>
        <span class="nav-pill">${t.icon}</span>
        <span>${escapeHtml(t.label)}</span>
      </button>`).join('');

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.tab = btn.dataset.tab;
        if (view.tab !== 'quotas') view.managingQuotaId = null;
        render();
        document.getElementById('app-main').scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    });
    const sideSettings = document.getElementById('side-settings-btn');
    if (sideSettings) sideSettings.addEventListener('click', openSettingsDialog);
  }

  /* ------------------------------------------------------------------ */
  /*  Shared HTML Snippets                                               */
  /* ------------------------------------------------------------------ */

  function paceBadgeHtml(status, s) {
    return `<span class="pace-badge pace-${status}"><span class="pace-dot" aria-hidden="true"></span>${escapeHtml(paceLabel(status, s))}</span>`;
  }

  function categoryBadgeHtml(category) {
    const isMed = category === 'MEDICINE';
    return `<span class="cat-badge ${isMed ? 'medicine' : 'device'}">${isMed ? ICONS.med : ICONS.device}</span>`;
  }

  function progressRingHtml(fraction, status) {
    const clamped = Math.max(0, Math.min(1, fraction));
    const r = 48;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - clamped);
    const pct = Math.round(clamped * 100);
    return `
      <div class="ring-wrap" role="img" aria-label="${pct}%">
        <svg class="ring-svg" viewBox="0 0 112 112" aria-hidden="true">
          <circle cx="56" cy="56" r="${r}" fill="none" stroke="var(--surface-variant)" stroke-width="11"/>
          <circle cx="56" cy="56" r="${r}" fill="none" stroke="${paceColorCss(status)}" stroke-width="11"
            stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>
        </svg>
        <div class="ring-center">
          <span class="ring-percent">${pct}%</span>
        </div>
      </div>`;
  }

  function emptyStateHtml(title, body, ctaLabel, ctaId) {
    return `
      <div class="empty-card">
        <div class="empty-icon">${ICONS.target}</div>
        <h2>${escapeHtml(title)}</h2>
        <p class="item-subtitle">${escapeHtml(body)}</p>
        ${ctaLabel ? `<button type="button" class="btn btn-primary" id="${escapeHtml(ctaId)}">${ICONS.plus}<span>${escapeHtml(ctaLabel)}</span></button>` : ''}
      </div>`;
  }

  /* ------------------------------------------------------------------ */
  /*  Screen 1: Dashboard (Target Overview)                              */
  /* ------------------------------------------------------------------ */

  function renderDashboard(main, derived) {
    const s = S();
    const st = state.settings;
    const { activeSummary, summaries, today } = derived;
    const empSub = [st.employeeRole, st.employeeRegion].filter(Boolean).join(' · ');

    let html = `<div class="screen-stack">
      <div class="employee-bar">
        <div class="employee-info">
          <div class="employee-name">${escapeHtml(st.employeeName)}</div>
          ${empSub ? `<div class="employee-sub">${escapeHtml(empSub)}</div>` : ''}
        </div>
        ${summaries.length && activeSummary ? `
          <label class="visually-hidden" for="active-quota-select">${escapeHtml(s.switchQuota)}</label>
          <select id="active-quota-select" class="quota-select">
            ${summaries.map((qs) => `<option value="${qs.quota.id}" ${qs.quota.id === activeSummary.quota.id ? 'selected' : ''}>${escapeHtml(qs.quota.title)} (${QuotaCalc.formatNumber(qs.totalUnitsRemaining)} ${escapeHtml(s.leftLabel)})</option>`).join('')}
          </select>` : ''}
      </div>`;

    if (!activeSummary) {
      html += emptyStateHtml(s.noQuotaTitle, s.noQuotaBody, s.createQuotaCta, 'dash-create-quota');
      html += `</div>`;
      main.innerHTML = html;
      const btn = document.getElementById('dash-create-quota');
      if (btn) btn.addEventListener('click', () => openQuotaDialog(null));
      return;
    }

    const q = activeSummary.quota;
    const startText = QuotaCalc.formatEpochDayShort(q.startEpochDay, st.language);
    const endText = QuotaCalc.formatEpochDayShort(q.endEpochDay, st.language);
    const durationText = QuotaCalc.formatDurationHuman(activeSummary.totalDays, st.language);
    const timeLeftText = QuotaCalc.formatTimeLeftHuman(activeSummary.daysRemaining, today, q.endEpochDay, st.language);
    const salesPct = Math.round(activeSummary.overallProgressFraction * 100);
    const timePct = Math.round(activeSummary.timeElapsedFraction * 100);

    const remCount = activeSummary.items.filter((i) => !i.isCompleted).length;
    const doneCount = activeSummary.items.filter((i) => i.isCompleted).length;
    const filteredItems = activeSummary.items
      .filter((i) => view.dashboardFilter === 'ALL' ? true : view.dashboardFilter === 'REMAINING' ? !i.isCompleted : i.isCompleted)
      .sort((a, b) => (a.isCompleted - b.isCompleted) || (b.remainingQuantity - a.remainingQuantity));

    html += `
      <div class="dashboard-top-grid">
        <!-- Hero Card -->
        <section class="card hero-card" aria-label="${escapeHtml(s.remainingToSell)}">
          <div class="hero-accent"></div>
          <div class="hero-inner">
            <div class="hero-main-row">
              ${progressRingHtml(activeSummary.overallProgressFraction, activeSummary.paceStatus)}
              <div class="hero-details">
                ${paceBadgeHtml(activeSummary.paceStatus, s)}
                <span class="hero-label">${escapeHtml(s.remainingToSell)}</span>
                <div class="hero-units-row">
                  <span class="hero-units-num" style="color:${activeSummary.totalUnitsRemaining === 0 && activeSummary.items.length ? paceColorCss(activeSummary.paceStatus) : 'var(--text)'}">${QuotaCalc.formatNumber(activeSummary.totalUnitsRemaining)}</span>
                  <span class="hero-units-unit">${escapeHtml(s.unitsLeft)}</span>
                </div>
                <div class="hero-value">${escapeHtml(s.remainingValue)}: ${escapeHtml(QuotaCalc.formatUsdInMode(activeSummary.totalRemainingValueUsd, st))}</div>
              </div>
            </div>
            <div class="hero-stats-strip">
              <div>
                <div class="stat-value">${QuotaCalc.formatNumber(activeSummary.totalTargetUnits)}</div>
                <div class="stat-label">${escapeHtml(s.targetUnits)}</div>
              </div>
              <div>
                <div class="stat-value primary">${QuotaCalc.formatNumber(activeSummary.totalUnitsSold)}</div>
                <div class="stat-label">${escapeHtml(s.soldUnits)}</div>
              </div>
              <div>
                <div class="stat-value secondary">${activeSummary.completedItemCount}/${activeSummary.items.length}</div>
                <div class="stat-label">${escapeHtml(s.itemsCompleted)}</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Timeline & Pace Card -->
        <section class="card" aria-label="${escapeHtml(s.quotaTimeline)}">
          <div class="card-body">
            <div class="timeline-head">
              <span class="timeline-title-wrap">${ICONS.clock}<span>${escapeHtml(s.quotaTimeline)}</span></span>
              <span class="chip-info">${escapeHtml(timeLeftText)}</span>
            </div>
            <div class="timeline-dates">
              <div>
                <div class="muted-kicker">${escapeHtml(s.quotaLength)}</div>
                <div class="strong-value">${escapeHtml(durationText)}</div>
              </div>
              <div class="date-range">${ICONS.calendar}<span>${escapeHtml(startText)} → ${escapeHtml(endText)}</span></div>
            </div>
            <div class="progress-row">
              <div class="progress-label-row">
                <span>${escapeHtml(s.salesProgress)}</span>
                <strong style="color:${paceColorCss(activeSummary.paceStatus)}">${salesPct}%</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="inline-size:${salesPct}%; background:${paceColorCss(activeSummary.paceStatus)}"></div>
              </div>
            </div>
            <div class="progress-row">
              <div class="progress-label-row">
                <span>${escapeHtml(s.timeElapsed)}</span>
                <strong style="color:var(--secondary)">${timePct}%</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="inline-size:${timePct}%; background:var(--secondary)"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="section-header">
        <h2 class="section-title">${escapeHtml(s.itemTargets)} (${activeSummary.items.length})</h2>
        <button type="button" class="btn btn-ghost" id="dash-add-target">${ICONS.plus}<span>${escapeHtml(s.addTarget)}</span></button>
      </div>`;

    if (activeSummary.items.length > 0) {
      html += `
        <div class="chip-row" role="group" aria-label="${escapeHtml(s.itemTargets)}">
          <button type="button" class="chip" data-dash-filter="ALL" aria-pressed="${view.dashboardFilter === 'ALL'}">${escapeHtml(s.all)} (${activeSummary.items.length})</button>
          <button type="button" class="chip" data-dash-filter="REMAINING" aria-pressed="${view.dashboardFilter === 'REMAINING'}">${escapeHtml(s.filterRemaining)} (${remCount})</button>
          <button type="button" class="chip" data-dash-filter="COMPLETED" aria-pressed="${view.dashboardFilter === 'COMPLETED'}">${escapeHtml(s.filterCompleted)} (${doneCount})</button>
        </div>
        <div class="card-grid">
          ${filteredItems.map((ip) => {
            const c = paceColorCss(ip.paceStatus);
            const pct = Math.round(ip.progressFraction * 100);
            const unitStr = QuotaCalc.formatAmountInMode(ip.quotaItem.unitPrice, ip.quotaItem.currency, st);
            const daily = ip.requiredDailyUnits > 0 ? `~${QuotaCalc.formatRate(ip.requiredDailyUnits)} ${s.perDayNeeded} · ` : '';
            const remPillBg = `color-mix(in srgb, ${c} 15%, transparent)`;
            return `
              <article class="card ${ip.isCompleted ? 'completed-outline' : ''}">
                <div class="card-body">
                  <div class="card-row-top">
                    ${categoryBadgeHtml(ip.catalogItem.category)}
                    <div class="card-row-title">
                      <div class="item-title">${escapeHtml(ip.catalogItem.name)}</div>
                      <div class="item-subtitle">${escapeHtml(unitStr)} / ${escapeHtml(ip.catalogItem.unitLabel)}</div>
                    </div>
                    <span class="rem-pill" style="color:${c}; background:${remPillBg}">
                      ${ip.isCompleted ? `${escapeHtml(s.completedBadge)}` : `${QuotaCalc.formatNumber(ip.remainingQuantity)} ${escapeHtml(s.leftLabel)}`}
                    </span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="inline-size:${pct}%; background:${c}"></div>
                  </div>
                  <div class="card-row-bottom">
                    <div class="card-meta-col">
                      <strong style="font-size:0.86rem">${QuotaCalc.formatNumber(ip.soldQuantity)} ${escapeHtml(s.soldOfLabel)} ${QuotaCalc.formatNumber(ip.quotaItem.targetQuantity)} ${escapeHtml(ip.catalogItem.unitLabel)} · ${pct}%</strong>
                      <span class="item-subtitle">${ip.isCompleted
                        ? (ip.overTargetQuantity > 0 ? `+${ip.overTargetQuantity} ${escapeHtml(s.overTargetBy)}` : escapeHtml(s.statusCompleted))
                        : escapeHtml(`${daily}${QuotaCalc.formatUsdInMode(ip.remainingValueUsd, st)}`)}</span>
                    </div>
                    <button type="button" class="btn ${ip.isCompleted ? 'btn-secondary' : 'btn-primary'}" data-quick-sale="${ip.quotaItem.id}">
                      ${ICONS.plus}<span>${escapeHtml(s.logSale)}</span>
                    </button>
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>`;
    } else {
      html += emptyStateHtml(s.noTargetsInQuotaTitle, s.noTargetsInQuotaBody, s.addTarget, 'dash-empty-add-target');
    }

    html += `</div>`;
    main.innerHTML = html;

    const sel = document.getElementById('active-quota-select');
    if (sel) {
      sel.addEventListener('change', () => {
        const id = Number(sel.value);
        state.quotas.forEach((q) => { q.isActive = q.id === id; });
        persistAndRender();
      });
    }
    const addTarget = document.getElementById('dash-add-target');
    if (addTarget) addTarget.addEventListener('click', () => openQuotaItemDialog(activeSummary.quota.id, null));
    const emptyAdd = document.getElementById('dash-empty-add-target');
    if (emptyAdd) emptyAdd.addEventListener('click', () => openQuotaItemDialog(activeSummary.quota.id, null));
    main.querySelectorAll('[data-dash-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        view.dashboardFilter = b.dataset.dashFilter;
        render();
      });
    });
    main.querySelectorAll('[data-quick-sale]').forEach((b) => {
      b.addEventListener('click', () => openDeliveryDialog(activeSummary, null, Number(b.dataset.quickSale)));
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Screen 2: Quotas & Manage Targets                                  */
  /* ------------------------------------------------------------------ */

  function renderQuotas(main, derived) {
    const s = S();
    const st = state.settings;
    const { summaries, today } = derived;

    if (view.managingQuotaId != null) {
      const qs = summaries.find((item) => item.quota.id === view.managingQuotaId);
      if (qs) {
        renderManageQuotaTargets(main, qs, today);
        return;
      }
      view.managingQuotaId = null;
    }

    let html = `<div class="screen-stack">
      <div class="screen-header">
        <h1 class="screen-title">${escapeHtml(s.quotasTitle)} (${summaries.length})</h1>
        <button type="button" class="btn btn-primary" id="btn-new-quota">${ICONS.plus}<span>${escapeHtml(s.newQuota)}</span></button>
      </div>`;

    if (!summaries.length) {
      html += emptyStateHtml(s.noQuotasYetTitle, s.noQuotasYetBody, s.newQuota, 'empty-new-quota');
    } else {
      html += `<div class="card-grid">` + summaries.map((qs) => {
        const q = qs.quota;
        const c = paceColorCss(qs.paceStatus);
        const pct = Math.round(qs.overallProgressFraction * 100);
        const startStr = QuotaCalc.formatEpochDayShort(q.startEpochDay, st.language);
        const endStr = QuotaCalc.formatEpochDayShort(q.endEpochDay, st.language);
        const durStr = QuotaCalc.formatDurationHuman(qs.totalDays, st.language);
        const leftStr = QuotaCalc.formatTimeLeftHuman(qs.daysRemaining, today, q.endEpochDay, st.language);
        return `
          <article class="card ${q.isActive ? 'active-outline' : ''}">
            <div class="card-body">
              <div class="card-row-top">
                <div class="card-row-title">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap">
                    <span class="item-title" style="font-size:1.06rem">${escapeHtml(q.title)}</span>
                    ${q.isActive ? `<span class="active-tag">${escapeHtml(s.active)}</span>` : ''}
                  </div>
                  <div class="item-subtitle">${escapeHtml(`${startStr} → ${endStr} · ${durStr}`)}</div>
                </div>
                <button type="button" class="icon-btn primary" data-edit-quota="${q.id}" aria-label="${escapeHtml(s.edit)}">${ICONS.edit}</button>
                <button type="button" class="icon-btn danger" data-del-quota="${q.id}" aria-label="${escapeHtml(s.delete)}">${ICONS.trash}</button>
              </div>
              <div class="card-row-bottom">
                ${paceBadgeHtml(qs.paceStatus, s)}
                <strong style="font-size:0.84rem;color:var(--secondary)">${escapeHtml(leftStr)}</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="inline-size:${pct}%; background:${c}"></div>
              </div>
              <div class="card-row-bottom">
                <strong style="font-size:0.85rem">${QuotaCalc.formatNumber(qs.totalUnitsRemaining)} ${escapeHtml(s.unitsLeft)} · ${pct}% · ${qs.items.length} ${escapeHtml(s.itemsCountLabel)}</strong>
                <span class="item-price">${escapeHtml(QuotaCalc.formatUsdInMode(qs.totalRemainingValueUsd, st))}</span>
              </div>
              <div class="card-actions">
                ${!q.isActive ? `<button type="button" class="btn btn-secondary" style="flex:1" data-activate-quota="${q.id}">${ICONS.check}<span>${escapeHtml(s.setActive)}</span></button>` : ''}
                <button type="button" class="btn btn-primary" style="flex:1" data-manage-quota="${q.id}">${ICONS.plus}<span>${escapeHtml(s.manageTargets)}</span></button>
              </div>
            </div>
          </article>`;
      }).join('') + `</div>`;
    }
    html += `</div>`;
    main.innerHTML = html;

    document.getElementById('btn-new-quota').addEventListener('click', () => openQuotaDialog(null));
    const emptyBtn = document.getElementById('empty-new-quota');
    if (emptyBtn) emptyBtn.addEventListener('click', () => openQuotaDialog(null));
    main.querySelectorAll('[data-edit-quota]').forEach((b) => {
      b.addEventListener('click', () => openQuotaDialog(state.quotas.find((q) => q.id === Number(b.dataset.editQuota))));
    });
    main.querySelectorAll('[data-del-quota]').forEach((b) => {
      b.addEventListener('click', () => {
        const q = state.quotas.find((item) => item.id === Number(b.dataset.delQuota));
        if (!q) return;
        openConfirmDialog({
          title: s.deleteQuotaConfirmTitle,
          body: `${q.title}\n\n${s.deleteQuotaConfirmBody}`,
          confirmText: s.delete,
          onConfirm: () => {
            state.quotas = state.quotas.filter((item) => item.id !== q.id);
            state.quotaItems = state.quotaItems.filter((qi) => qi.quotaId !== q.id);
            state.deliveries = state.deliveries.filter((d) => d.quotaId !== q.id);
            if (state.quotas.length && !state.quotas.some((item) => item.isActive)) {
              state.quotas[0].isActive = true;
            }
            persistAndRender();
          }
        });
      });
    });
    main.querySelectorAll('[data-activate-quota]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = Number(b.dataset.activateQuota);
        state.quotas.forEach((q) => { q.isActive = q.id === id; });
        persistAndRender();
      });
    });
    main.querySelectorAll('[data-manage-quota]').forEach((b) => {
      b.addEventListener('click', () => {
        view.managingQuotaId = Number(b.dataset.manageQuota);
        render();
      });
    });
  }

  function renderManageQuotaTargets(main, qs, today) {
    const s = S();
    const st = state.settings;
    const q = qs.quota;
    main.innerHTML = `
      <div class="screen-stack">
        <div class="screen-header">
          <button type="button" class="btn btn-ghost" id="btn-back-quotas">${ICONS.back}<span>${escapeHtml(s.backToQuotas)}</span></button>
          <button type="button" class="btn btn-secondary" id="btn-edit-cur-quota">${ICONS.edit}<span>${escapeHtml(s.editQuota)}</span></button>
        </div>
        <div class="card">
          <div class="card-body">
            <h1 class="screen-title">${escapeHtml(q.title)}</h1>
            <div class="item-subtitle" style="color:var(--secondary);font-weight:600">
              ${escapeHtml(QuotaCalc.formatDurationHuman(qs.totalDays, st.language))} · ${escapeHtml(QuotaCalc.formatTimeLeftHuman(qs.daysRemaining, today, q.endEpochDay, st.language))}
            </div>
            <div class="item-price">${escapeHtml(s.totalTargetValue)}: ${escapeHtml(QuotaCalc.formatUsdInMode(qs.totalTargetValueUsd, st))}</div>
            <div class="item-subtitle">${QuotaCalc.formatNumber(qs.totalUnitsSold)} ${escapeHtml(s.soldOfLabel)} ${QuotaCalc.formatNumber(qs.totalTargetUnits)} · ${QuotaCalc.formatNumber(qs.totalUnitsRemaining)} ${escapeHtml(s.unitsLeft)}</div>
          </div>
        </div>
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(s.itemTargets)} (${qs.items.length})</h2>
          <button type="button" class="btn btn-primary" id="btn-add-qi">${ICONS.plus}<span>${escapeHtml(s.addTarget)}</span></button>
        </div>
        ${qs.items.length === 0 ? emptyStateHtml(s.noTargetsInQuotaTitle, s.noTargetsInQuotaBody, s.addTarget, 'empty-add-qi') : `
          <div class="card-grid">
            ${qs.items.map((ip) => `
              <article class="card">
                <div class="card-body">
                  <div class="card-row-top">
                    ${categoryBadgeHtml(ip.catalogItem.category)}
                    <div class="card-row-title">
                      <div class="item-title">${escapeHtml(ip.catalogItem.name)}</div>
                      <div class="item-subtitle">${escapeHtml(s.targetUnits)}: ${QuotaCalc.formatNumber(ip.quotaItem.targetQuantity)} ${escapeHtml(ip.catalogItem.unitLabel)} · ${escapeHtml(QuotaCalc.formatAmountInMode(ip.quotaItem.unitPrice, ip.quotaItem.currency, st))}</div>
                      <div style="font-size:0.84rem;font-weight:700;color:${paceColorCss(ip.paceStatus)}">
                        ${QuotaCalc.formatNumber(ip.soldQuantity)} ${escapeHtml(s.soldUnits)} · ${QuotaCalc.formatNumber(ip.remainingQuantity)} ${escapeHtml(s.leftLabel)}
                      </div>
                    </div>
                    <button type="button" class="icon-btn primary" data-edit-qi="${ip.quotaItem.id}" aria-label="${escapeHtml(s.edit)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn danger" data-del-qi="${ip.quotaItem.id}" aria-label="${escapeHtml(s.delete)}">${ICONS.trash}</button>
                  </div>
                </div>
              </article>`).join('')}
          </div>`}
      </div>`;

    document.getElementById('btn-back-quotas').addEventListener('click', () => { view.managingQuotaId = null; render(); });
    document.getElementById('btn-edit-cur-quota').addEventListener('click', () => openQuotaDialog(q));
    document.getElementById('btn-add-qi').addEventListener('click', () => openQuotaItemDialog(q.id, null));
    const emptyQi = document.getElementById('empty-add-qi');
    if (emptyQi) emptyQi.addEventListener('click', () => openQuotaItemDialog(q.id, null));
    main.querySelectorAll('[data-edit-qi]').forEach((b) => {
      b.addEventListener('click', () => openQuotaItemDialog(q.id, state.quotaItems.find((x) => x.id === Number(b.dataset.editQi))));
    });
    main.querySelectorAll('[data-del-qi]').forEach((b) => {
      b.addEventListener('click', () => {
        const qi = state.quotaItems.find((x) => x.id === Number(b.dataset.delQi));
        const cat = qi ? state.catalogItems.find((c) => c.id === qi.itemId) : null;
        if (!qi) return;
        openConfirmDialog({
          title: s.deleteItemConfirmTitle,
          body: cat ? cat.name : '',
          confirmText: s.delete,
          onConfirm: () => {
            state.quotaItems = state.quotaItems.filter((x) => x.id !== qi.id);
            state.deliveries = state.deliveries.filter((d) => d.quotaItemId !== qi.id);
            persistAndRender();
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Screen 3: Products Catalog                                         */
  /* ------------------------------------------------------------------ */

  function renderCatalog(main) {
    const s = S();
    const st = state.settings;
    const q = view.catalogQuery.trim().toLowerCase();
    const filtered = [...state.catalogItems]
      .sort((a, b) => a.name.localeCompare(b.name))
      .filter((item) => {
        const catOk = view.catalogFilter === 'ALL' || item.category === view.catalogFilter;
        const textOk = !q || item.name.toLowerCase().includes(q) || (item.notes || '').toLowerCase().includes(q) || item.unitLabel.toLowerCase().includes(q);
        return catOk && textOk;
      });

    main.innerHTML = `
      <div class="screen-stack">
        <div class="screen-header">
          <h1 class="screen-title">${escapeHtml(s.catalogTitle)} (${state.catalogItems.length})</h1>
          <button type="button" class="btn btn-primary" id="btn-add-catalog">${ICONS.plus}<span>${escapeHtml(s.addItem)}</span></button>
        </div>
        <search>
          <div class="search-bar">
            ${ICONS.search}
            <label for="catalog-search" class="visually-hidden">${escapeHtml(s.search)}</label>
            <input type="search" id="catalog-search" placeholder="${escapeHtml(s.search)}" value="${escapeHtml(view.catalogQuery)}" autocorrect="off" autocapitalize="none" spellcheck="false">
          </div>
        </search>
        <div class="chip-row">
          <button type="button" class="chip" data-cat-filter="ALL" aria-pressed="${view.catalogFilter === 'ALL'}">${escapeHtml(s.all)} (${state.catalogItems.length})</button>
          <button type="button" class="chip" data-cat-filter="MEDICINE" aria-pressed="${view.catalogFilter === 'MEDICINE'}">${escapeHtml(s.medicines)}</button>
          <button type="button" class="chip" data-cat-filter="MEDICAL_DEVICE" aria-pressed="${view.catalogFilter === 'MEDICAL_DEVICE'}">${escapeHtml(s.medicalDevices)}</button>
        </div>
        ${filtered.length === 0 ? emptyStateHtml(s.noCatalogItemsTitle, s.noCatalogItemsBody, s.addItem, 'empty-add-cat') : `
          <div class="card-grid cols-3">
            ${filtered.map((item) => {
              const displayPrice = QuotaCalc.formatAmountInMode(item.unitPrice, item.currency, st);
              const nativePrice = QuotaCalc.formatSingleCurrency(item.unitPrice, item.currency, st.language);
              return `
                <article class="card">
                  <div class="card-body">
                    <div class="card-row-top">
                      ${categoryBadgeHtml(item.category)}
                      <div class="card-row-title">
                        <div class="item-title">${escapeHtml(item.name)}</div>
                        <div class="item-subtitle" style="color:var(--secondary);font-weight:600">
                          ${escapeHtml(item.category === 'MEDICINE' ? s.medicine : s.medicalDevice)} · ${escapeHtml(item.unitLabel)}
                        </div>
                      </div>
                      <button type="button" class="icon-btn primary" data-edit-cat="${item.id}" aria-label="${escapeHtml(s.edit)}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn danger" data-del-cat="${item.id}" aria-label="${escapeHtml(s.delete)}">${ICONS.trash}</button>
                    </div>
                    <div class="item-price">${escapeHtml(displayPrice)} / ${escapeHtml(item.unitLabel)}</div>
                    ${displayPrice !== nativePrice ? `<div class="muted-kicker">${escapeHtml(s.originalPriceLabel)}: ${escapeHtml(nativePrice)}</div>` : ''}
                    ${item.notes ? `<p class="item-subtitle">${escapeHtml(item.notes)}</p>` : ''}
                  </div>
                </article>`;
            }).join('')}
          </div>`}
      </div>`;

    document.getElementById('btn-add-catalog').addEventListener('click', () => openCatalogDialog(null));
    const emptyCat = document.getElementById('empty-add-cat');
    if (emptyCat) emptyCat.addEventListener('click', () => openCatalogDialog(null));
    const searchEl = document.getElementById('catalog-search');
    searchEl.addEventListener('input', () => {
      const pos = searchEl.selectionStart;
      view.catalogQuery = searchEl.value;
      render();
      const ref = document.getElementById('catalog-search');
      if (ref) { ref.focus(); ref.setSelectionRange(pos, pos); }
    });
    main.querySelectorAll('[data-cat-filter]').forEach((b) => {
      b.addEventListener('click', () => { view.catalogFilter = b.dataset.catFilter; render(); });
    });
    main.querySelectorAll('[data-edit-cat]').forEach((b) => {
      b.addEventListener('click', () => openCatalogDialog(state.catalogItems.find((i) => i.id === Number(b.dataset.editCat))));
    });
    main.querySelectorAll('[data-del-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = state.catalogItems.find((i) => i.id === Number(b.dataset.delCat));
        if (!item) return;
        openConfirmDialog({
          title: s.deleteItemConfirmTitle,
          body: `${item.name}\n\n${s.deleteItemConfirmBody}`,
          confirmText: s.delete,
          onConfirm: () => {
            const removedQiIds = new Set(state.quotaItems.filter((qi) => qi.itemId === item.id).map((qi) => qi.id));
            state.catalogItems = state.catalogItems.filter((i) => i.id !== item.id);
            state.quotaItems = state.quotaItems.filter((qi) => qi.itemId !== item.id);
            state.deliveries = state.deliveries.filter((d) => !removedQiIds.has(d.quotaItemId));
            persistAndRender();
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Screen 4: Doctor Deliveries                                        */
  /* ------------------------------------------------------------------ */

  function renderDeliveries(main, derived) {
    const s = S();
    const st = state.settings;
    const { activeSummary, quotaItemById, catalogById } = derived;
    const quotaDeliveries = activeSummary
      ? state.deliveries.filter((d) => d.quotaId === activeSummary.quota.id).sort((a, b) => (b.deliveryEpochDay - a.deliveryEpochDay) || (b.id - a.id))
      : [];
    const usedGovs = [...new Set(quotaDeliveries.map((d) => d.governorate))];
    const q = view.deliveryQuery.trim().toLowerCase();
    const filtered = quotaDeliveries.filter((d) => {
      const govOk = view.deliveryGovFilter === 'ALL' || d.governorate === view.deliveryGovFilter;
      const qi = quotaItemById.get(d.quotaItemId);
      const cat = qi ? catalogById.get(qi.itemId) : null;
      const itemName = cat ? cat.name.toLowerCase() : '';
      const textOk = !q || d.doctorName.toLowerCase().includes(q) || itemName.includes(q) || (d.notes || '').toLowerCase().includes(q) || govName(d.governorate, st.language).toLowerCase().includes(q);
      return govOk && textOk;
    });
    const totalUnits = quotaDeliveries.reduce((sum, d) => sum + d.quantity, 0);
    const canLog = Boolean(activeSummary && activeSummary.items.length > 0);

    main.innerHTML = `
      <div class="screen-stack">
        <div class="screen-header">
          <h1 class="screen-title">${escapeHtml(s.deliveriesTitle)}</h1>
          ${canLog ? `<button type="button" class="btn btn-primary" id="btn-log-delivery">${ICONS.plus}<span>${escapeHtml(s.logDelivery)}</span></button>` : ''}
        </div>
        ${activeSummary ? `
          <div class="summary-strip">
            <div>
              <div class="muted-kicker">${escapeHtml(s.totalDeliveriesLabel)}</div>
              <div class="summary-strip-val">${quotaDeliveries.length}</div>
            </div>
            <div style="text-align:end">
              <div class="muted-kicker">${escapeHtml(s.totalUnitsDelivered)}</div>
              <div class="summary-strip-val" style="color:var(--primary)">${QuotaCalc.formatNumber(totalUnits)}</div>
            </div>
          </div>` : ''}
        <search>
          <div class="search-bar">
            ${ICONS.search}
            <label for="delivery-search" class="visually-hidden">${escapeHtml(s.search)}</label>
            <input type="search" id="delivery-search" placeholder="${escapeHtml(s.search)}" value="${escapeHtml(view.deliveryQuery)}" autocorrect="off" autocapitalize="none" spellcheck="false">
          </div>
        </search>
        ${usedGovs.length ? `
          <div class="chip-row scrollable">
            <button type="button" class="chip" data-gov-filter="ALL" aria-pressed="${view.deliveryGovFilter === 'ALL'}">${escapeHtml(s.all)}</button>
            ${usedGovs.map((g) => `<button type="button" class="chip" data-gov-filter="${g}" aria-pressed="${view.deliveryGovFilter === g}">${escapeHtml(govName(g, st.language))}</button>`).join('')}
          </div>` : ''}
        ${filtered.length === 0 ? emptyStateHtml(s.noDeliveriesTitle, canLog ? s.noDeliveriesBody : s.addQuotaItemFirstHint, canLog ? s.logDelivery : null, 'empty-log-del') : `
          <div class="card-grid">
            ${filtered.map((d) => {
              const qi = quotaItemById.get(d.quotaItemId);
              const cat = qi ? catalogById.get(qi.itemId) : null;
              if (!qi || !cat) return '';
              const valueStr = QuotaCalc.formatAmountInMode(qi.unitPrice * d.quantity, qi.currency, st);
              return `
                <article class="card">
                  <div class="card-body">
                    <div class="card-row-top">
                      ${categoryBadgeHtml(cat.category)}
                      <div class="card-row-title">
                        <div class="item-title">${escapeHtml(cat.name)}</div>
                        <div class="item-price">${escapeHtml(valueStr)}</div>
                      </div>
                      <span class="qty-badge">+${d.quantity} ${escapeHtml(cat.unitLabel)}</span>
                    </div>
                    <div class="inline-meta" style="color:var(--text)">${ICONS.person}<span>${escapeHtml(d.doctorName)}</span></div>
                    <div class="card-row-bottom">
                      <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
                        <span class="inline-meta secondary">${ICONS.pin}<span>${escapeHtml(govName(d.governorate, st.language))}</span></span>
                        <span class="inline-meta">${ICONS.calendar}<span>${escapeHtml(QuotaCalc.formatEpochDayShort(d.deliveryEpochDay, st.language))}</span></span>
                      </div>
                      <div style="display:flex;gap:0.15rem">
                        <button type="button" class="icon-btn primary" data-edit-del="${d.id}" aria-label="${escapeHtml(s.edit)}">${ICONS.edit}</button>
                        <button type="button" class="icon-btn danger" data-del-del="${d.id}" aria-label="${escapeHtml(s.delete)}">${ICONS.trash}</button>
                      </div>
                    </div>
                    ${d.notes ? `<div class="item-subtitle">${escapeHtml(d.notes)}</div>` : ''}
                  </div>
                </article>`;
            }).join('')}
          </div>`}
      </div>`;

    const logBtn = document.getElementById('btn-log-delivery');
    if (logBtn) logBtn.addEventListener('click', () => openDeliveryDialog(activeSummary, null, null));
    const emptyLog = document.getElementById('empty-log-del');
    if (emptyLog) emptyLog.addEventListener('click', () => openDeliveryDialog(activeSummary, null, null));
    const searchEl = document.getElementById('delivery-search');
    searchEl.addEventListener('input', () => {
      const pos = searchEl.selectionStart;
      view.deliveryQuery = searchEl.value;
      render();
      const ref = document.getElementById('delivery-search');
      if (ref) { ref.focus(); ref.setSelectionRange(pos, pos); }
    });
    main.querySelectorAll('[data-gov-filter]').forEach((b) => {
      b.addEventListener('click', () => { view.deliveryGovFilter = b.dataset.govFilter; render(); });
    });
    main.querySelectorAll('[data-edit-del]').forEach((b) => {
      b.addEventListener('click', () => openDeliveryDialog(activeSummary, state.deliveries.find((d) => d.id === Number(b.dataset.editDel)), null));
    });
    main.querySelectorAll('[data-del-del]').forEach((b) => {
      b.addEventListener('click', () => {
        const d = state.deliveries.find((x) => x.id === Number(b.dataset.delDel));
        if (!d) return;
        openConfirmDialog({
          title: s.deleteDeliveryConfirmTitle,
          body: `${d.doctorName}\n\n${s.deleteDeliveryConfirmBody}`,
          confirmText: s.delete,
          onConfirm: () => {
            state.deliveries = state.deliveries.filter((x) => x.id !== d.id);
            persistAndRender();
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Modal Dialogs                                                      */
  /* ------------------------------------------------------------------ */

  function openQuotaDialog(existing) {
    const dialog = document.getElementById('dialog-quota');
    const s = S();
    const st = state.settings;
    const today = QuotaCalc.todayEpochDay();
    let startEpoch = existing ? existing.startEpochDay : today;
    let endEpoch = existing ? existing.endEpochDay : (today + 90);
    let presetDays = existing ? ([30, 60, 90, 180].includes(endEpoch - startEpoch) ? (endEpoch - startEpoch) : -1) : 90;

    dialog.innerHTML = `
      <form class="dialog-inner form-stack" id="form-quota" novalidate>
        <div class="dialog-header">
          <h1 id="dialog-quota-title" class="dialog-title">${escapeHtml(existing ? s.editQuota : s.newQuota)}</h1>
          <button type="button" class="icon-btn" data-close-dialog aria-label="${escapeHtml(s.close)}">${ICONS.close}</button>
        </div>
        <div class="field">
          <label for="q-title">${escapeHtml(s.quotaTitleLabel)}</label>
          <input type="text" id="q-title" required autofocus value="${escapeHtml(existing ? existing.title : '')}" placeholder="${escapeHtml(s.quotaTitleHint)}">
        </div>
        <div class="field">
          <span style="font-size:0.84rem;font-weight:600">${escapeHtml(s.durationPresetLabel)}</span>
          <div class="chip-row">
            ${[[30, s.preset1Month], [60, s.preset2Months], [90, s.preset3Months], [180, s.preset6Months], [-1, s.presetCustom]].map(([days, label]) => `
              <button type="button" class="chip" data-preset="${days}" aria-pressed="${presetDays === days}">${escapeHtml(label)}</button>`).join('')}
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="q-start">${escapeHtml(s.startDate)}</label>
            <input type="date" id="q-start" value="${QuotaCalc.epochDayToIso(startEpoch)}">
          </div>
          <div class="field">
            <label for="q-end">${escapeHtml(s.endDate)}</label>
            <input type="date" id="q-end" value="${QuotaCalc.epochDayToIso(endEpoch)}">
          </div>
        </div>
        <div class="preview-box" id="q-duration-preview"></div>
        <label class="switch-row">
          <span>${escapeHtml(s.makeActiveQuota)}</span>
          <input type="checkbox" id="q-active" ${!existing || existing.isActive ? 'checked' : ''}>
        </label>
        <div class="field">
          <label for="q-notes">${escapeHtml(s.notesOptional)}</label>
          <textarea id="q-notes">${escapeHtml(existing ? existing.notes : '')}</textarea>
        </div>
        <div id="q-error" class="error-msg" hidden></div>
        <div class="dialog-actions">
          <button type="button" class="btn btn-secondary" data-close-dialog>${escapeHtml(s.cancel)}</button>
          <button type="submit" class="btn btn-primary">${escapeHtml(s.save)}</button>
        </div>
      </form>`;

    const startInput = dialog.querySelector('#q-start');
    const endInput = dialog.querySelector('#q-end');
    const preview = dialog.querySelector('#q-duration-preview');
    const errEl = dialog.querySelector('#q-error');

    const updatePreview = () => {
      const sDay = QuotaCalc.isoToEpochDay(startInput.value);
      const eDay = QuotaCalc.isoToEpochDay(endInput.value);
      const dur = Math.max(0, eDay - sDay);
      const left = Math.max(0, eDay - today);
      preview.textContent = `${s.totalDuration}: ${QuotaCalc.formatDurationHuman(dur, st.language)} · ${left} ${s.daysLeftShort}`;
    };
    updatePreview();

    dialog.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        presetDays = Number(btn.dataset.preset);
        dialog.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (presetDays > 0) {
          endInput.value = QuotaCalc.epochDayToIso(QuotaCalc.isoToEpochDay(startInput.value) + presetDays);
          errEl.hidden = true;
          updatePreview();
        }
      });
    });

    startInput.addEventListener('change', () => {
      if (presetDays > 0) {
        endInput.value = QuotaCalc.epochDayToIso(QuotaCalc.isoToEpochDay(startInput.value) + presetDays);
      }
      updatePreview();
    });
    endInput.addEventListener('change', () => {
      presetDays = -1;
      dialog.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === '-1')));
      updatePreview();
    });

    dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    dialog.querySelector('#form-quota').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = dialog.querySelector('#q-title').value.trim();
      const sDay = QuotaCalc.isoToEpochDay(startInput.value);
      const eDay = QuotaCalc.isoToEpochDay(endInput.value);
      const makeActive = dialog.querySelector('#q-active').checked || state.quotas.length === 0;
      const notes = dialog.querySelector('#q-notes').value.trim();
      if (!title) {
        errEl.textContent = s.validationRequired;
        errEl.hidden = false;
        dialog.querySelector('#q-title').focus();
        return;
      }
      if (eDay <= sDay) {
        errEl.textContent = s.validationEndAfterStart;
        errEl.hidden = false;
        endInput.focus();
        return;
      }
      if (makeActive) state.quotas.forEach((q) => { q.isActive = false; });
      if (existing) {
        Object.assign(existing, { title, startEpochDay: sDay, endEpochDay: eDay, isActive: makeActive, notes });
      } else {
        const id = state.nextId.quota++;
        state.quotas.push({ id, title, startEpochDay: sDay, endEpochDay: eDay, isActive: makeActive, notes });
      }
      dialog.close();
      persistAndRender();
      showToast(s.savedToast);
    });
    dialog.showModal();
  }

  function openCatalogDialog(existing) {
    const dialog = document.getElementById('dialog-catalog');
    const s = S();
    const st = state.settings;
    const availCurrencies = [];
    if (st.usdEnabled) availCurrencies.push('USD');
    if (st.iqdEnabled) availCurrencies.push('IQD');
    if (!availCurrencies.length) availCurrencies.push('USD');
    const initCur = existing && availCurrencies.includes(existing.currency) ? existing.currency : availCurrencies[0];
    const unitSuggestions = [s.unitBox, s.unitPack, s.unitBottle, s.unitTube, s.unitDevice, s.unitKit, s.unitVial, s.unitUnit];

    dialog.innerHTML = `
      <form class="dialog-inner form-stack" id="form-catalog" novalidate>
        <div class="dialog-header">
          <h1 id="dialog-catalog-title" class="dialog-title">${escapeHtml(existing ? s.editItem : s.addItem)}</h1>
          <button type="button" class="icon-btn" data-close-dialog aria-label="${escapeHtml(s.close)}">${ICONS.close}</button>
        </div>
        <div class="field">
          <label for="cat-name">${escapeHtml(s.itemNameLabel)}</label>
          <input type="text" id="cat-name" required autofocus value="${escapeHtml(existing ? existing.name : '')}" placeholder="${escapeHtml(s.itemNameHint)}">
        </div>
        <fieldset class="segmented-group">
          <legend class="visually-hidden">${escapeHtml(s.categoryLabel)}</legend>
          <label><input type="radio" name="cat-type" value="MEDICINE" class="visually-hidden" ${!existing || existing.category === 'MEDICINE' ? 'checked' : ''}>${escapeHtml(s.medicine)}</label>
          <label><input type="radio" name="cat-type" value="MEDICAL_DEVICE" class="visually-hidden" ${existing && existing.category === 'MEDICAL_DEVICE' ? 'checked' : ''}>${escapeHtml(s.medicalDevice)}</label>
        </fieldset>
        <div class="field">
          <label for="cat-unit">${escapeHtml(s.unitTypeLabel)}</label>
          <input type="text" id="cat-unit" value="${escapeHtml(existing ? existing.unitLabel : s.unitBox)}" placeholder="${escapeHtml(s.unitTypeHint)}">
          <div class="chip-row">
            ${unitSuggestions.map((u) => `<button type="button" class="chip" data-unit-pick="${escapeHtml(u)}">${escapeHtml(u)}</button>`).join('')}
          </div>
        </div>
        <div class="field-row price-cur">
          <div class="field">
            <label for="cat-price">${escapeHtml(s.unitCostLabel)}</label>
            <input type="text" inputmode="decimal" id="cat-price" required value="${existing ? escapeHtml(existing.unitPrice) : ''}">
          </div>
          ${availCurrencies.length > 1 ? `
            <fieldset class="segmented-group" style="min-inline-size:120px">
              <legend class="visually-hidden">${escapeHtml(s.currencyLabel || 'Currency')}</legend>
              ${availCurrencies.map((c) => `<label><input type="radio" name="cat-cur" value="${c}" class="visually-hidden" ${initCur === c ? 'checked' : ''}>${c === 'USD' ? '$' : 'د.ع'}</label>`).join('')}
            </fieldset>` : `<input type="hidden" name="cat-cur" value="${availCurrencies[0]}"><span class="chip-info" style="margin-block-end:0.65rem">${availCurrencies[0]}</span>`}
        </div>
        <div class="field">
          <label for="cat-notes">${escapeHtml(s.notesOptional)}</label>
          <textarea id="cat-notes">${escapeHtml(existing ? existing.notes : '')}</textarea>
        </div>
        <div id="cat-error" class="error-msg" hidden></div>
        <div class="dialog-actions">
          <button type="button" class="btn btn-secondary" data-close-dialog>${escapeHtml(s.cancel)}</button>
          <button type="submit" class="btn btn-primary">${escapeHtml(s.save)}</button>
        </div>
      </form>`;

    const errEl = dialog.querySelector('#cat-error');
    dialog.querySelectorAll('[data-unit-pick]').forEach((b) => {
      b.addEventListener('click', () => { dialog.querySelector('#cat-unit').value = b.dataset.unitPick; });
    });
    dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    dialog.querySelector('#form-catalog').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = dialog.querySelector('#cat-name').value.trim();
      const category = dialog.querySelector('input[name="cat-type"]:checked').value;
      const unitLabel = dialog.querySelector('#cat-unit').value.trim() || s.unitUnit;
      const price = QuotaCalc.parsePositiveDouble(dialog.querySelector('#cat-price').value);
      const curInput = dialog.querySelector('input[name="cat-cur"]:checked') || dialog.querySelector('input[name="cat-cur"]');
      const currency = curInput ? curInput.value : availCurrencies[0];
      const notes = dialog.querySelector('#cat-notes').value.trim();

      if (!name) {
        errEl.textContent = s.validationRequired;
        errEl.hidden = false;
        dialog.querySelector('#cat-name').focus();
        return;
      }
      if (price == null || price <= 0) {
        errEl.textContent = s.validationPositiveNumber;
        errEl.hidden = false;
        dialog.querySelector('#cat-price').focus();
        return;
      }
      if (existing) {
        Object.assign(existing, { name, category, unitLabel, unitPrice: price, currency, notes });
      } else {
        state.catalogItems.push({ id: state.nextId.catalog++, name, category, unitLabel, unitPrice: price, currency, notes });
      }
      dialog.close();
      persistAndRender();
      showToast(s.savedToast);
    });
    dialog.showModal();
  }

  function openQuotaItemDialog(quotaId, existing) {
    const dialog = document.getElementById('dialog-quota-item');
    const s = S();
    const st = state.settings;
    const usedIds = new Set(state.quotaItems.filter((qi) => qi.quotaId === quotaId).map((qi) => qi.itemId));
    const available = state.catalogItems.filter((c) => (existing && c.id === existing.itemId) || !usedIds.has(c.id));
    let createMode = !existing && available.length === 0;
    const availCurrencies = [];
    if (st.usdEnabled) availCurrencies.push('USD');
    if (st.iqdEnabled) availCurrencies.push('IQD');
    if (!availCurrencies.length) availCurrencies.push('USD');
    const defaultCat = existing ? state.catalogItems.find((c) => c.id === existing.itemId) : (available[0] || null);
    const initPrice = existing ? existing.unitPrice : (defaultCat ? defaultCat.unitPrice : '');
    const initCur = existing ? existing.currency : (defaultCat && availCurrencies.includes(defaultCat.currency) ? defaultCat.currency : availCurrencies[0]);

    dialog.innerHTML = `
      <form class="dialog-inner form-stack" id="form-qi" novalidate>
        <div class="dialog-header">
          <h1 id="dialog-quota-item-title" class="dialog-title">${escapeHtml(existing ? s.editItemTarget : s.addItemToQuota)}</h1>
          <button type="button" class="icon-btn" data-close-dialog aria-label="${escapeHtml(s.close)}">${ICONS.close}</button>
        </div>
        ${!existing ? `
          <fieldset class="segmented-group">
            <legend class="visually-hidden">Mode</legend>
            <label><input type="radio" name="qi-mode" value="catalog" class="visually-hidden" ${!createMode ? 'checked' : ''}>${escapeHtml(s.pickFromCatalog)}</label>
            <label><input type="radio" name="qi-mode" value="new" class="visually-hidden" ${createMode ? 'checked' : ''}>${escapeHtml(s.createNewItemInline)}</label>
          </fieldset>` : ''}

        <div id="qi-catalog-wrap" ${createMode ? 'hidden' : ''}>
          ${available.length ? `
            <div class="field">
              <label for="qi-catalog-select">${escapeHtml(s.itemNameLabel)}</label>
              <select id="qi-catalog-select" ${existing ? 'disabled' : ''}>
                ${available.map((c) => `<option value="${c.id}" ${defaultCat && c.id === defaultCat.id ? 'selected' : ''}>${escapeHtml(c.name)} (${escapeHtml(QuotaCalc.formatSingleCurrency(c.unitPrice, c.currency, st.language))} / ${escapeHtml(c.unitLabel)})</option>`).join('')}
              </select>
            </div>` : `<p class="item-subtitle">${escapeHtml(s.allItemsAddedHint)}</p>`}
        </div>

        <div id="qi-new-wrap" class="form-stack" ${!createMode ? 'hidden' : ''}>
          <div class="field">
            <label for="qi-new-name">${escapeHtml(s.itemNameLabel)}</label>
            <input type="text" id="qi-new-name" placeholder="${escapeHtml(s.itemNameHint)}">
          </div>
          <fieldset class="segmented-group">
            <legend class="visually-hidden">${escapeHtml(s.categoryLabel)}</legend>
            <label><input type="radio" name="qi-new-cat" value="MEDICINE" class="visually-hidden" checked>${escapeHtml(s.medicine)}</label>
            <label><input type="radio" name="qi-new-cat" value="MEDICAL_DEVICE" class="visually-hidden">${escapeHtml(s.medicalDevice)}</label>
          </fieldset>
          <div class="field">
            <label for="qi-new-unit">${escapeHtml(s.unitTypeLabel)}</label>
            <input type="text" id="qi-new-unit" value="${escapeHtml(s.unitBox)}">
          </div>
        </div>

        <div class="field">
          <label for="qi-qty">${escapeHtml(s.targetQuantityLabel)}</label>
          <input type="text" inputmode="numeric" id="qi-qty" value="${existing ? existing.targetQuantity : 50}" autofocus>
          <div class="chip-row">
            ${[25, 50, 100, 150].map((n) => `<button type="button" class="chip" data-qty-preset="${n}">${n}</button>`).join('')}
          </div>
        </div>

        <div class="field-row price-cur">
          <div class="field">
            <label for="qi-price">${escapeHtml(s.unitPriceLabel)}</label>
            <input type="text" inputmode="decimal" id="qi-price" value="${escapeHtml(initPrice)}">
          </div>
          ${availCurrencies.length > 1 ? `
            <fieldset class="segmented-group" style="min-inline-size:120px">
              <legend class="visually-hidden">Currency</legend>
              ${availCurrencies.map((c) => `<label><input type="radio" name="qi-cur" value="${c}" class="visually-hidden" ${initCur === c ? 'checked' : ''}>${c === 'USD' ? '$' : 'د.ع'}</label>`).join('')}
            </fieldset>` : `<input type="hidden" name="qi-cur" value="${availCurrencies[0]}"><span class="chip-info" style="margin-block-end:0.65rem">${availCurrencies[0]}</span>`}
        </div>

        <div id="qi-preview" class="preview-box" hidden></div>
        <div id="qi-error" class="error-msg" hidden></div>
        <div class="dialog-actions">
          <button type="button" class="btn btn-secondary" data-close-dialog>${escapeHtml(s.cancel)}</button>
          <button type="submit" class="btn btn-primary">${escapeHtml(s.save)}</button>
        </div>
      </form>`;

    const qtyInput = dialog.querySelector('#qi-qty');
    const priceInput = dialog.querySelector('#qi-price');
    const preview = dialog.querySelector('#qi-preview');
    const errEl = dialog.querySelector('#qi-error');

    const getCur = () => {
      const checked = dialog.querySelector('input[name="qi-cur"]:checked') || dialog.querySelector('input[name="qi-cur"]');
      return checked ? checked.value : availCurrencies[0];
    };

    const updatePreview = () => {
      const qty = QuotaCalc.parsePositiveInt(qtyInput.value) || 0;
      const price = QuotaCalc.parsePositiveDouble(priceInput.value) || 0;
      if (qty > 0 && price > 0) {
        preview.textContent = `${s.totalTargetValue}: ${QuotaCalc.formatAmountInMode(qty * price, getCur(), st)}`;
        preview.hidden = false;
      } else {
        preview.hidden = true;
      }
    };
    updatePreview();

    dialog.querySelectorAll('input[name="qi-mode"]').forEach((r) => {
      r.addEventListener('change', () => {
        createMode = r.value === 'new';
        dialog.querySelector('#qi-catalog-wrap').hidden = createMode;
        dialog.querySelector('#qi-new-wrap').hidden = !createMode;
        errEl.hidden = true;
      });
    });

    const catSel = dialog.querySelector('#qi-catalog-select');
    if (catSel && !existing) {
      catSel.addEventListener('change', () => {
        const picked = available.find((c) => c.id === Number(catSel.value));
        if (picked) {
          priceInput.value = picked.unitPrice;
          const radio = dialog.querySelector(`input[name="qi-cur"][value="${picked.currency}"]`);
          if (radio) radio.checked = true;
          updatePreview();
        }
      });
    }

    dialog.querySelectorAll('[data-qty-preset]').forEach((b) => {
      b.addEventListener('click', () => { qtyInput.value = b.dataset.qtyPreset; updatePreview(); });
    });
    qtyInput.addEventListener('input', updatePreview);
    priceInput.addEventListener('input', updatePreview);
    dialog.querySelectorAll('input[name="qi-cur"]').forEach((r) => r.addEventListener('change', updatePreview));
    dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));

    dialog.querySelector('#form-qi').addEventListener('submit', (e) => {
      e.preventDefault();
      const qty = QuotaCalc.parsePositiveInt(qtyInput.value);
      const price = QuotaCalc.parsePositiveDouble(priceInput.value);
      const currency = getCur();
      if (qty == null || qty <= 0 || price == null || price <= 0) {
        errEl.textContent = s.validationPositiveNumber;
        errEl.hidden = false;
        return;
      }
      if (createMode) {
        const newName = dialog.querySelector('#qi-new-name').value.trim();
        if (!newName) {
          errEl.textContent = s.validationRequired;
          errEl.hidden = false;
          dialog.querySelector('#qi-new-name').focus();
          return;
        }
        const category = dialog.querySelector('input[name="qi-new-cat"]:checked').value;
        const unitLabel = dialog.querySelector('#qi-new-unit').value.trim() || s.unitUnit;
        const newItemId = state.nextId.catalog++;
        state.catalogItems.push({ id: newItemId, name: newName, category, unitLabel, unitPrice: price, currency, notes: '' });
        state.quotaItems.push({ id: state.nextId.quotaItem++, quotaId, itemId: newItemId, targetQuantity: qty, unitPrice: price, currency });
      } else if (existing) {
        Object.assign(existing, { targetQuantity: qty, unitPrice: price, currency });
      } else {
        if (!catSel || !catSel.value) {
          errEl.textContent = s.validationRequired;
          errEl.hidden = false;
          return;
        }
        state.quotaItems.push({ id: state.nextId.quotaItem++, quotaId, itemId: Number(catSel.value), targetQuantity: qty, unitPrice: price, currency });
      }
      dialog.close();
      persistAndRender();
      showToast(s.savedToast);
    });
    dialog.showModal();
  }

  function openDeliveryDialog(summary, existing, preselectedQuotaItemId) {
    if (!summary || !summary.items.length) return;
    const dialog = document.getElementById('dialog-delivery');
    const s = S();
    const st = state.settings;
    const today = QuotaCalc.todayEpochDay();
    const defaultItem = existing
      ? summary.items.find((i) => i.quotaItem.id === existing.quotaItemId)
      : (preselectedQuotaItemId ? summary.items.find((i) => i.quotaItem.id === preselectedQuotaItemId) : null)
        || summary.items.find((i) => !i.isCompleted)
        || summary.items[0];

    dialog.innerHTML = `
      <form class="dialog-inner form-stack" id="form-delivery" novalidate>
        <div class="dialog-header">
          <h1 id="dialog-delivery-title" class="dialog-title">${escapeHtml(existing ? s.editDelivery : s.logDelivery)}</h1>
          <button type="button" class="icon-btn" data-close-dialog aria-label="${escapeHtml(s.close)}">${ICONS.close}</button>
        </div>
        <div class="field">
          <label for="del-item">${escapeHtml(s.selectQuotaItem)}</label>
          <select id="del-item">
            ${summary.items.map((ip) => `<option value="${ip.quotaItem.id}" ${defaultItem && ip.quotaItem.id === defaultItem.quotaItem.id ? 'selected' : ''}>${escapeHtml(ip.catalogItem.name)} (${ip.remainingQuantity} ${escapeHtml(s.leftLabel)})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="del-qty">${escapeHtml(s.quantityLabel)}</label>
          <input type="text" inputmode="numeric" id="del-qty" value="${existing ? existing.quantity : ''}" autofocus>
          <div class="chip-row">
            ${[1, 5, 10, 20].map((add) => `<button type="button" class="chip" data-add-qty="${add}">+${add}</button>`).join('')}
          </div>
        </div>
        <div id="del-preview" class="preview-box" hidden></div>
        <div class="field">
          <label for="del-doctor">${escapeHtml(s.doctorOrClinicLabel)}</label>
          <input type="text" id="del-doctor" required value="${escapeHtml(existing ? existing.doctorName : '')}" placeholder="${escapeHtml(s.doctorOrClinicHint)}">
        </div>
        <div class="field-row">
          <div class="field">
            <label for="del-gov">${escapeHtml(s.governorateLabel)}</label>
            <select id="del-gov">
              ${GOVERNORATES.map((g) => `<option value="${g.code}" ${(existing ? existing.governorate : 'BAGHDAD') === g.code ? 'selected' : ''}>${escapeHtml(g[st.language] || g.en)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="del-date">${escapeHtml(s.deliveryDateLabel)}</label>
            <input type="date" id="del-date" value="${QuotaCalc.epochDayToIso(existing ? existing.deliveryEpochDay : today)}">
          </div>
        </div>
        <div class="field">
          <label for="del-notes">${escapeHtml(s.notesOptional)}</label>
          <textarea id="del-notes">${escapeHtml(existing ? existing.notes : '')}</textarea>
        </div>
        <div id="del-error" class="error-msg" hidden></div>
        <div class="dialog-actions">
          <button type="button" class="btn btn-secondary" data-close-dialog>${escapeHtml(s.cancel)}</button>
          <button type="submit" class="btn btn-primary">${escapeHtml(s.save)}</button>
        </div>
      </form>`;

    const itemSel = dialog.querySelector('#del-item');
    const qtyInput = dialog.querySelector('#del-qty');
    const preview = dialog.querySelector('#del-preview');
    const errEl = dialog.querySelector('#del-error');

    const updatePreview = () => {
      const ip = summary.items.find((i) => i.quotaItem.id === Number(itemSel.value));
      const qty = QuotaCalc.parsePositiveInt(qtyInput.value) || 0;
      if (ip && qty > 0) {
        const val = QuotaCalc.formatAmountInMode(ip.quotaItem.unitPrice * qty, ip.quotaItem.currency, st);
        const baseRem = (existing && existing.quotaItemId === ip.quotaItem.id) ? ip.remainingQuantity + existing.quantity : ip.remainingQuantity;
        const after = Math.max(0, baseRem - qty);
        preview.innerHTML = `<span>${escapeHtml(s.saleValuePreview)}: ${escapeHtml(val)}</span><span style="color:var(--primary)">${escapeHtml(after === 0 ? s.targetReachedNote : `${s.afterSaleLeft}: ${after} ${ip.catalogItem.unitLabel}`)}</span>`;
        preview.hidden = false;
      } else {
        preview.hidden = true;
      }
    };
    updatePreview();

    itemSel.addEventListener('change', updatePreview);
    qtyInput.addEventListener('input', () => { errEl.hidden = true; updatePreview(); });
    dialog.querySelectorAll('[data-add-qty]').forEach((b) => {
      b.addEventListener('click', () => {
        const cur = QuotaCalc.parsePositiveInt(qtyInput.value) || 0;
        qtyInput.value = String(cur + Number(b.dataset.addQty));
        errEl.hidden = true;
        updatePreview();
      });
    });
    dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));

    dialog.querySelector('#form-delivery').addEventListener('submit', (e) => {
      e.preventDefault();
      const quotaItemId = Number(itemSel.value);
      const quantity = QuotaCalc.parsePositiveInt(qtyInput.value);
      const doctorName = dialog.querySelector('#del-doctor').value.trim();
      const governorate = dialog.querySelector('#del-gov').value;
      const deliveryEpochDay = QuotaCalc.isoToEpochDay(dialog.querySelector('#del-date').value);
      const notes = dialog.querySelector('#del-notes').value.trim();

      if (quantity == null || quantity <= 0) {
        errEl.textContent = s.validationPositiveNumber;
        errEl.hidden = false;
        qtyInput.focus();
        return;
      }
      if (!doctorName) {
        errEl.textContent = s.validationRequired;
        errEl.hidden = false;
        dialog.querySelector('#del-doctor').focus();
        return;
      }
      if (existing) {
        Object.assign(existing, { quotaItemId, quantity, doctorName, governorate, deliveryEpochDay, notes });
      } else {
        state.deliveries.push({
          id: state.nextId.delivery++,
          quotaId: summary.quota.id,
          quotaItemId,
          quantity,
          doctorName,
          governorate,
          deliveryEpochDay,
          notes
        });
      }
      dialog.close();
      persistAndRender();
      showToast(s.savedToast);
    });
    dialog.showModal();
  }

  function openSettingsDialog() {
    const dialog = document.getElementById('dialog-settings');
    const s = S();
    const st = state.settings;
    const allowedModes = QuotaCalc.allowedCurrencyModes(st);
    const activeMode = QuotaCalc.resolveEffectiveCurrencyMode(st);
    const scheme = getColorSchemePref();

    dialog.innerHTML = `
      <div class="dialog-inner">
        <div class="dialog-header">
          <h1 id="dialog-settings-title" class="dialog-title">${escapeHtml(s.settingsTitle)}</h1>
          <button type="button" class="icon-btn" data-close-dialog aria-label="${escapeHtml(s.close)}">${ICONS.close}</button>
        </div>

        <!-- Appearance -->
        <section class="settings-section">
          <h2 class="settings-section-title">${escapeHtml(s.appearanceSection)}</h2>
          <fieldset class="segmented-group">
            <legend class="visually-hidden">${escapeHtml(s.appearanceSection)}</legend>
            <label><input type="radio" name="set-theme" value="light dark" class="visually-hidden" ${scheme === 'light dark' ? 'checked' : ''}>${escapeHtml(s.themeSystem)}</label>
            <label><input type="radio" name="set-theme" value="light" class="visually-hidden" ${scheme === 'light' ? 'checked' : ''}>${escapeHtml(s.themeLight)}</label>
            <label><input type="radio" name="set-theme" value="dark" class="visually-hidden" ${scheme === 'dark' ? 'checked' : ''}>${escapeHtml(s.themeDark)}</label>
          </fieldset>
        </section>

        <!-- Languages -->
        <section class="settings-section">
          <h2 class="settings-section-title">${escapeHtml(s.languagesSection)}</h2>
          <fieldset class="segmented-group">
            <legend class="visually-hidden">${escapeHtml(s.activeLanguageLabel)}</legend>
            ${LANGUAGES.map((l) => `<label><input type="radio" name="set-lang" value="${l.code}" class="visually-hidden" ${st.language === l.code ? 'checked' : ''}>${escapeHtml(l.shortLabel)}</label>`).join('')}
          </fieldset>
          <p class="hint">${escapeHtml(s.visibleLanguagesHint)}</p>
          ${LANGUAGES.map((l) => `
            <label class="switch-row">
              <span>${escapeHtml(l.nativeLabel)}</span>
              <input type="checkbox" data-lang-toggle="${l.code}" ${st.enabledLanguages.includes(l.code) ? 'checked' : ''}>
            </label>`).join('')}
        </section>

        <!-- Currencies -->
        <section class="settings-section">
          <h2 class="settings-section-title">${escapeHtml(s.currencySection)}</h2>
          <label class="switch-row">
            <span>${escapeHtml(s.enableUsdLabel)}</span>
            <input type="checkbox" id="set-usd" ${st.usdEnabled ? 'checked' : ''}>
          </label>
          <label class="switch-row">
            <span>${escapeHtml(s.enableIqdLabel)}</span>
            <input type="checkbox" id="set-iqd" ${st.iqdEnabled ? 'checked' : ''}>
          </label>
          ${allowedModes.length > 1 ? `
            <div class="field">
              <span style="font-size:0.84rem;font-weight:600">${escapeHtml(s.displayModeLabel)}</span>
              <fieldset class="segmented-group">
                <legend class="visually-hidden">${escapeHtml(s.displayModeLabel)}</legend>
                ${allowedModes.map((m) => {
                  const lbl = m === 'USD' ? s.modeUsdOnly : m === 'IQD' ? s.modeIqdOnly : s.modeBoth;
                  return `<label><input type="radio" name="set-cur-mode" value="${m}" class="visually-hidden" ${activeMode === m ? 'checked' : ''}>${escapeHtml(lbl)}</label>`;
                }).join('')}
              </fieldset>
            </div>` : ''}
          <div class="field-row price-cur">
            <div class="field">
              <label for="set-rate">${escapeHtml(s.exchangeRateLabel)}</label>
              <input type="text" inputmode="numeric" id="set-rate" value="${escapeHtml(st.usdToIqdRate)}">
            </div>
            <button type="button" class="btn btn-primary" id="btn-save-rate">${escapeHtml(s.save)}</button>
          </div>
          <p class="hint">${escapeHtml(s.exchangeRateHint)}</p>
        </section>

        <!-- Employee Profile -->
        <section class="settings-section">
          <h2 class="settings-section-title">${escapeHtml(s.employeeSection)}</h2>
          <div class="field">
            <label for="set-emp-name">${escapeHtml(s.employeeNameLabel)}</label>
            <input type="text" id="set-emp-name" value="${escapeHtml(st.employeeName)}">
          </div>
          <div class="field">
            <label for="set-emp-role">${escapeHtml(s.employeeRoleLabel)}</label>
            <input type="text" id="set-emp-role" value="${escapeHtml(st.employeeRole)}">
          </div>
          <div class="field">
            <label for="set-emp-region">${escapeHtml(s.employeeRegionLabel)}</label>
            <input type="text" id="set-emp-region" value="${escapeHtml(st.employeeRegion)}">
          </div>
          <button type="button" class="btn btn-primary btn-full" id="btn-save-profile">${escapeHtml(s.save)}</button>
        </section>

        <!-- Backup & Portability -->
        <section class="settings-section">
          <h2 class="settings-section-title">${escapeHtml(s.backupSection)}</h2>
          <div class="card-actions">
            <button type="button" class="btn btn-secondary" style="flex:1" id="btn-export-json">${ICONS.download}<span>${escapeHtml(s.exportBackup)}</span></button>
            <button type="button" class="btn btn-secondary" style="flex:1" id="btn-import-json">${ICONS.upload}<span>${escapeHtml(s.importBackup)}</span></button>
          </div>
        </section>

        <!-- Demo & Pitch Controls -->
        <section class="settings-section">
          <h2 class="settings-section-title">${escapeHtml(s.demoControlsSection)}</h2>
          <button type="button" class="btn btn-secondary btn-full" id="btn-reset-demo">${ICONS.reset}<span>${escapeHtml(s.resetDemoData)}</span></button>
          <p class="hint">${escapeHtml(s.resetDemoDataSubtitle)}</p>
          <hr class="divider">
          <button type="button" class="btn btn-danger btn-full" id="btn-clear-all">${ICONS.trash}<span>${escapeHtml(s.clearAllData)}</span></button>
          <p class="hint">${escapeHtml(s.clearAllDataSubtitle)}</p>
        </section>
      </div>`;

    dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dialog.close()));

    dialog.querySelectorAll('input[name="set-theme"]').forEach((r) => {
      r.addEventListener('change', () => applyColorScheme(r.value));
    });

    dialog.querySelectorAll('input[name="set-lang"]').forEach((r) => {
      r.addEventListener('change', () => {
        state.settings.language = r.value;
        if (!state.settings.enabledLanguages.includes(r.value)) {
          state.settings.enabledLanguages.push(r.value);
        }
        persistAndRender();
        openSettingsDialog();
      });
    });

    dialog.querySelectorAll('[data-lang-toggle]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const code = chk.dataset.langToggle;
        if (chk.checked) {
          if (!state.settings.enabledLanguages.includes(code)) state.settings.enabledLanguages.push(code);
        } else {
          if (state.settings.enabledLanguages.length <= 1) {
            chk.checked = true;
            showToast(S().atLeastOneLanguage);
            return;
          }
          state.settings.enabledLanguages = state.settings.enabledLanguages.filter((c) => c !== code);
          if (!state.settings.enabledLanguages.includes(state.settings.language)) {
            state.settings.language = state.settings.enabledLanguages[0];
          }
        }
        persistAndRender();
        openSettingsDialog();
      });
    });

    const toggleCurrency = (key, el) => {
      const nextUsd = key === 'usd' ? el.checked : state.settings.usdEnabled;
      const nextIqd = key === 'iqd' ? el.checked : state.settings.iqdEnabled;
      if (!nextUsd && !nextIqd) {
        el.checked = true;
        showToast(S().atLeastOneCurrency);
        return;
      }
      state.settings.usdEnabled = nextUsd;
      state.settings.iqdEnabled = nextIqd;
      state.settings.currencyDisplayMode = QuotaCalc.resolveEffectiveCurrencyMode(state.settings);
      persistAndRender();
      openSettingsDialog();
    };
    dialog.querySelector('#set-usd').addEventListener('change', (e) => toggleCurrency('usd', e.target));
    dialog.querySelector('#set-iqd').addEventListener('change', (e) => toggleCurrency('iqd', e.target));

    dialog.querySelectorAll('input[name="set-cur-mode"]').forEach((r) => {
      r.addEventListener('change', () => {
        state.settings.currencyDisplayMode = r.value;
        persistAndRender();
      });
    });

    dialog.querySelector('#btn-save-rate').addEventListener('click', () => {
      const val = QuotaCalc.parsePositiveDouble(dialog.querySelector('#set-rate').value);
      if (val != null && val > 0) {
        state.settings.usdToIqdRate = val;
        persistAndRender();
        showToast(S().savedToast);
      } else {
        showToast(S().validationPositiveNumber);
      }
    });

    dialog.querySelector('#btn-save-profile').addEventListener('click', () => {
      const name = dialog.querySelector('#set-emp-name').value.trim();
      state.settings.employeeName = name || state.settings.employeeName;
      state.settings.employeeRole = dialog.querySelector('#set-emp-role').value.trim();
      state.settings.employeeRegion = dialog.querySelector('#set-emp-region').value.trim();
      persistAndRender();
      showToast(S().savedToast);
    });

    dialog.querySelector('#btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `medtarget-backup-${QuotaCalc.epochDayToIso(QuotaCalc.todayEpochDay())}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(S().backupExported);
    });

    dialog.querySelector('#btn-import-json').addEventListener('click', () => {
      const input = document.getElementById('import-file-input');
      input.value = '';
      input.click();
    });

    dialog.querySelector('#btn-reset-demo').addEventListener('click', () => {
      openConfirmDialog({
        title: s.resetDemoConfirmTitle,
        body: s.resetDemoConfirmBody,
        confirmText: s.reset,
        destructive: false,
        onConfirm: () => {
          state = buildSampleData(state.settings);
          view.managingQuotaId = null;
          dialog.close();
          persistAndRender();
          showToast(S().demoRestoredToast);
        }
      });
    });

    dialog.querySelector('#btn-clear-all').addEventListener('click', () => {
      openConfirmDialog({
        title: s.clearAllConfirmTitle,
        body: s.clearAllConfirmBody,
        confirmText: s.clearButton,
        destructive: true,
        onConfirm: () => {
          state.catalogItems = [];
          state.quotas = [];
          state.quotaItems = [];
          state.deliveries = [];
          view.managingQuotaId = null;
          dialog.close();
          persistAndRender();
          showToast(S().dataClearedToast);
        }
      });
    });

    if (!dialog.open) dialog.showModal();
  }

  /* ------------------------------------------------------------------ */
  /*  Main Render Loop                                                   */
  /* ------------------------------------------------------------------ */

  function render() {
    const langObj = LANGUAGES.find((l) => l.code === state.settings.language) || LANGUAGES[0];
    document.documentElement.lang = langObj.code === 'ckb' ? 'ckb' : langObj.code;
    document.documentElement.dir = langObj.isRtl ? 'rtl' : 'ltr';

    renderTopBar();
    renderNavs();

    const main = document.getElementById('app-main');
    const derived = getDerived();
    if (view.tab === 'dashboard') renderDashboard(main, derived);
    else if (view.tab === 'quotas') renderQuotas(main, derived);
    else if (view.tab === 'catalog') renderCatalog(main);
    else renderDeliveries(main, derived);
  }

  /* ------------------------------------------------------------------ */
  /*  Initialization                                                     */
  /* ------------------------------------------------------------------ */

  document.addEventListener('DOMContentLoaded', () => {
    setupDialogFallbacks();

    document.getElementById('import-file-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.catalogItems) || !Array.isArray(parsed.quotas) || !Array.isArray(parsed.quotaItems) || !Array.isArray(parsed.deliveries)) {
            showToast(S().backupInvalid);
            return;
          }
          state = {
            settings: { ...defaultSettings(), ...(parsed.settings || {}) },
            catalogItems: parsed.catalogItems,
            quotas: parsed.quotas,
            quotaItems: parsed.quotaItems,
            deliveries: parsed.deliveries,
            nextId: parsed.nextId || {
              catalog: Math.max(0, ...parsed.catalogItems.map((x) => x.id || 0)) + 1,
              quota: Math.max(0, ...parsed.quotas.map((x) => x.id || 0)) + 1,
              quotaItem: Math.max(0, ...parsed.quotaItems.map((x) => x.id || 0)) + 1,
              delivery: Math.max(0, ...parsed.deliveries.map((x) => x.id || 0)) + 1
            }
          };
          const settingsDlg = document.getElementById('dialog-settings');
          if (settingsDlg && settingsDlg.open) settingsDlg.close();
          view.managingQuotaId = null;
          persistAndRender();
          showToast(S().backupImported);
        } catch (err) {
          showToast(S().backupInvalid);
        }
      };
      reader.readAsText(file);
    });

    render();

    // Register Service Worker only on HTTP(S) origins (avoids file:// console errors)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
