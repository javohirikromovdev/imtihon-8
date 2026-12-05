export interface Expense {
    id: number;
    description: string;
    amount: number;
    category: string;
    date: string;
}

export const expenses: Expense[] = [
{ id: 1, 
description: "Non va sut mahsulotlari", 
amount: 55000, 
category: "Oziq-ovqat", 
date: "2026-11-20" 
},
{ id: 2, 
description: "Yandex Go", 
amount: 38000, category: "Transport", 
date: "2026-11-21" 
},
{ id: 3,
description: "Tabiiy gaz to'lovi", 
amount: 110000, 
category: "Kommunal", 
date: "2026-11-22" 
},
{ id: 4, 
description: "Elektr energiyasi", 
amount: 95000, 
category: "Kommunal", 
date: "2026-11-23" 
},
{ id: 5, 
description: "IT kursi", 
amount: 1600000, 
category: "Ta'lim", 
date: "2026-11-24" 
},
{ id: 6, 
description: "Tushlik", 
amount: 50000, 
category: "Oziq-ovqat", 
date: "2026-11-25" 
},
{ id: 7, 
description: "Avtobus kartasi", 
amount: 50000, 
category: "Transport", 
date: "2026-11-26" 
},
{ id: 8, 
description: "Qishki kurtka", 
amount: 450000, 
category: "Kiyim-kechak", 
date: "2026-11-27" 
},
{ id: 9, 
description: "Dorixona",
amount: 65000, 
category: "Salomatlik", 
date: "2026-11-28" 
},
{ id: 10,
description: "Kofe", 
amount: 25000, 
category: "Oziq-ovqat", 
date: "2026-11-29"
},
{ id: 11, 
description: "Mobil aloqa", 
amount: 30000, category: "Aloqa", 
date: "2026-11-30" 
},
{ id: 12, 
description: "Kino chiptasi", 
amount: 60000, 
category: "Ko'ngilochar", 
date: "2026-12-01" 
},
{ id: 13, 
description: "Uy uchun tozalash vositalari", 
amount: 85000, 
category: "Uy-ro'zg'or", 
date: "2026-12-01" 
},
{ id: 14, 
description: "Benzin", 
amount: 200000, 
category: "Transport", 
date: "2026-12-02" 
},
{ id: 15, 
description: "Kitob xaridi", 
amount: 75000, 
category: "Ta'lim", 
date: "2026-12-02" 
},
{ id: 16,
description: "Restoranda ovqatlanish", 
amount: 180000, category: "Oziq-ovqat", 
date: "2026-12-03" 
},
{ id: 17, 
description: "Suv to'lovi", 
amount: 40000, 
category: "Kommunal", 
date: "2026-12-03" 
},
{ id: 18, 
description: "Sport zal abonementi", 
amount: 150000, 
category: "Sport", 
date: "2026-12-04" 
},
{ id: 19, 
description: "Sartaroshxona", 
amount: 50000, 
category: "Shaxsiy parvarish", 
date: "2026-12-04" 
},
{ id: 20, 
description: "Kundalik xarajatlar", 
amount: 100000, 
category: "Boshqa", 
date: "2026-12-05" 
},
];