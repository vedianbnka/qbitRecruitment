type IFruit = {
  fruitId: number;
  fruitName: string;
  fruitType: "IMPORT" | "LOCAL";
  stock: number;
};

const fruits: IFruit[] = [
  {
    fruitId: 1,
    fruitName: "Apel",
    fruitType: "IMPORT",
    stock: 10,
  },
  {
    fruitId: 2,
    fruitName: "Kurma",
    fruitType: "IMPORT",
    stock: 20,
  },
  {
    fruitId: 3,
    fruitName: "apel",
    fruitType: "IMPORT",
    stock: 50,
  },
  {
    fruitId: 4,
    fruitName: "Manggis",
    fruitType: "LOCAL",
    stock: 100,
  },
  {
    fruitId: 5,
    fruitName: "Jeruk Bali",
    fruitType: "LOCAL",
    stock: 10,
  },
  {
    fruitId: 5,
    fruitName: "KURMA",
    fruitType: "IMPORT",
    stock: 20,
  },
  {
    fruitId: 5,
    fruitName: "Salak",
    fruitType: "LOCAL",
    stock: 150,
  },
];

// Soal 1
const getAllFruitNames = (data: IFruit[]): string[] => {
  const set = new Set<string>(
    data.map((fruit) => fruit.fruitName.toLowerCase())
  );

  return Array.from(set);
};

// Soal 2
const categorizeByFruitType = (data: IFruit[]) => {
  const result: { [key: string]: string[] } = {};

  data.forEach((fruit) => {
    const type = fruit.fruitType;
    const name = fruit.fruitName.toLowerCase();

    if (!result[type]) {
      result[type] = [];
    }

    if (!result[type].includes(name)) {
      result[type].push(name);
    }
  });

  return result;
};

// Soal 3
const calculateTotalStockByType = (data: IFruit[]) => {
  const result: { [key: string]: number } = {};

  data.forEach((fruit) => {
    const type = fruit.fruitType;
    const stock = fruit.stock;

    if (!result[type]) {
      result[type] = 0;
    }

    result[type] += stock;
  });

  return result;
};

console.log("1. Buah apa saja yang dimiliki Andi?");
console.log(getAllFruitNames(fruits));

console.log(
  "2. Andi memisahkan buahnya menjadi beberapa wadah berdasarkan tipe buah (fruitType). Berapa jumlah wadah yang dibutuhkan?"
);
console.log(Object.keys(categorizeByFruitType(fruits)).length);
console.log("Dan ada buah apa saja di masing-masing wadah?");
console.log(categorizeByFruitType(fruits));

console.log("3. Berapa total stock buah yang ada di masing-masing wadah?");
console.log(calculateTotalStockByType(fruits));

console.log("4. Apakah ada komentar terkait kasus di atas?");
console.log(
  "- fruitId yang tidak unique (id 5) membuat data menjadi tidak konsisten."
);
console.log(
  "- Format penulisan fruitName yang tidak konsisten (ada yang kapital semua, huruf kecil semua ) sehingga menyulitkan dalam pengelolaan data."
);
console.log(
  "- Beberapa data duplikat, dimana buah memiliki nama dan tipe yang sama tetapi memiliki id yang berbeda. Seharusnya data dapat disimpan di id yang sama untuk menghindari redundansi data."
);
