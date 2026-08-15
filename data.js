const DEFAULT_CATEGORIES=[
{name:'اللحوم',icon:'🥩',image:'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=900&q=85'},
{name:'الدواجن',icon:'🍗',image:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85'},
{name:'البقالة',icon:'🛒',image:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85'},
{name:'الخبز',icon:'🥖',image:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85'},
{name:'الخضار والفاكهة',icon:'🥬',image:'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=85'},
{name:'الأدوات المنزلية',icon:'🧽',image:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=900&q=85'},
{name:'السناكس والحلويات',icon:'🍫',image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476a?auto=format&fit=crop&w=900&q=85'},
{name:'المجمدات',icon:'❄️',image:'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=900&q=85'}];
const DEFAULT_PRODUCTS=[
{id:1,name:'لحمة بلدي طازة',cat:'اللحوم',price:185,unit:'كيلو',image:'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=700&q=85',popular:true},
{id:2,name:'فراخ كاملة',cat:'الدواجن',price:125,unit:'كيلو',image:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=85',popular:true},
{id:3,name:'أرز مصري 1 كيلو',cat:'البقالة',price:38,unit:'عبوة',image:'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=85',popular:true},
{id:4,name:'عيش بلدي',cat:'الخبز',price:3.5,unit:'رغيف',image:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85',popular:true},
{id:5,name:'طماطم طازة',cat:'الخضار والفاكهة',price:18,unit:'كيلو',image:'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=85',popular:false},
{id:6,name:'موز',cat:'الخضار والفاكهة',price:35,unit:'كيلو',image:'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=85',popular:true},
{id:7,name:'منظف أطباق',cat:'الأدوات المنزلية',price:42,unit:'عبوة',image:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=85',popular:false},
{id:8,name:'شوكولاتة مشكلة',cat:'السناكس والحلويات',price:55,unit:'قطعة',image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476a?auto=format&fit=crop&w=700&q=85',popular:true},
{id:9,name:'بطاطس مجمدة',cat:'المجمدات',price:72,unit:'كيس',image:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85',popular:true},
{id:10,name:'برجر مجمد',cat:'المجمدات',price:95,unit:'علبة',image:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=85',popular:false},
{id:11,name:'جبنة مثلثات',cat:'البقالة',price:68,unit:'علبة',image:'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=85',popular:true},
{id:12,name:'عصير مانجو',cat:'البقالة',price:29,unit:'عبوة',image:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85',popular:false},
{id:13,name:'كبدة بلدي',cat:'اللحوم',price:220,unit:'كيلو',image:'https://images.unsplash.com/photo-1615937657715-bc7b7b5b7d7d?auto=format&fit=crop&w=700&q=85',popular:true},
{id:14,name:'ناجتس',cat:'الدواجن',price:105,unit:'كيس',image:'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85',popular:false},
{id:15,name:'كرواسون طازة',cat:'الخبز',price:18,unit:'قطعة',image:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85',popular:true},
{id:16,name:'تفاح أحمر',cat:'الخضار والفاكهة',price:55,unit:'كيلو',image:'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=85',popular:true}];
const DEFAULT_OFFERS=[
{id:101,productId:2,discount:15,title:'فراخ كاملة بسعر مميز'},
{id:102,productId:8,discount:20,title:'خصم على الشوكولاتة'},
{id:103,productId:9,discount:12,title:'عرض المجمدات اليوم'}];
function getData(key, fallback){const raw=localStorage.getItem(key);if(raw)return JSON.parse(raw);localStorage.setItem(key,JSON.stringify(fallback));return JSON.parse(JSON.stringify(fallback))}
function getCategories(){return getData('arafa_categories',DEFAULT_CATEGORIES)}
function getProducts(){return getData('arafa_products',DEFAULT_PRODUCTS)}
function getOffers(){return getData('arafa_offers',DEFAULT_OFFERS)}
function saveData(key,data){localStorage.setItem(key,JSON.stringify(data))}
