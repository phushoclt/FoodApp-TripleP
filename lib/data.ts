export interface FoodItem {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
}

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: "1",
    name: "Cơm Tấm Sườn Bì Chả",
    price: 65000,
    category: "Cơm",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
  },
  {
    id: "2",
    name: "Trà Sữa Trân Châu Đen",
    price: 35000,
    category: "Đồ uống",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&h=600&fit=crop",
  },
  {
    id: "3",
    name: "Bún Bò Huế",
    price: 55000,
    category: "Bún",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
  },
  {
    id: "4",
    name: "Bánh Mì Thịt Nướng",
    price: 30000,
    category: "Ăn vặt",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop",
  },
  {
    id: "5",
    name: "Cơm Gà Nướng",
    price: 60000,
    category: "Cơm",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop",
  },
  {
    id: "6",
    name: "Bún Chả Hà Nội",
    price: 50000,
    category: "Bún",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&h=600&fit=crop",
  },
  {
    id: "7",
    name: "Cà Phê Sữa Đá",
    price: 25000,
    category: "Đồ uống",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=600&fit=crop",
  },
  {
    id: "8",
    name: "Nem Nướng Nha Trang",
    price: 45000,
    category: "Ăn vặt",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1606756790138-261d2b21c645?w=800&h=600&fit=crop",
  },
  {
    id: "9",
    name: "Cơm Tấm Sườn Nướng",
    price: 60000,
    category: "Cơm",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
  },
  {
    id: "10",
    name: "Bún Riêu Cua",
    price: 55000,
    category: "Bún",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
  },
  {
    id: "11",
    name: "Sinh Tố Bơ",
    price: 40000,
    category: "Đồ uống",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800&h=600&fit=crop",
  },
  {
    id: "12",
    name: "Bánh Xèo",
    price: 50000,
    category: "Ăn vặt",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop",
  },
];

export const CATEGORIES = ["Tất cả", "Cơm", "Bún", "Đồ uống", "Ăn vặt"];


