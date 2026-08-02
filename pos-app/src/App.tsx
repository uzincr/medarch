import { useState } from 'react';
import { 
  Input, 
  Button, 
  Card, 
  CardBody, 
  CardHeader, 
  Table, 
  TableHeader, 
  TableBody, 
  TableColumn, 
  TableRow, 
  TableCell,
  Divider,
  Chip
} from "@heroui/react";
import { Search, ShoppingCart, ScanLine, User, CreditCard, Banknote, Trash2 } from "lucide-react";

type Analog = {
  id: number;
  barcode: string;
  brand: string;
  inn: string;
  price: number;
  stock: number;
};

type CartItem = Analog & { quantity: number };

export default function App() {
  const [barcode, setBarcode] = useState('');
  const [analogs, setAnalogs] = useState<Analog[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleScan = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!barcode) return;
    
    try {
      const response = await fetch(`http://localhost:3005/api/v1/inn?query=${barcode}`);
      if (response.ok) {
        const data = await response.json();
        // Assuming API returns array or { data: [] }
        setAnalogs(Array.isArray(data) ? data : data.data || []);
      } else {
        console.error("Xatolik: API javob bermadi");
      }
    } catch (error) {
      console.error("Tarmoq xatosi:", error);
    }
    
    setBarcode('');
  };

  const handleDispense = async (paymentMethod: 'cash' | 'card') => {
    try {
      const promises = cart.map(item => 
        fetch('http://localhost:3005/api/v1/pharmacy/dispense', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            prescriptionItemId: item.id, // using item id as prescriptionItemId for now
            pharmacyId: 1, // hardcoded pharmacyId
            pharmacistId: 1, // hardcoded pharmacistId
            quantity: item.quantity,
            paymentMethod
          })
        })
      );
      
      const results = await Promise.all(promises);
      const allOk = results.every(res => res.ok);
      
      if (allOk) {
        alert(`Muvaffaqiyatli amalga oshirildi (${paymentMethod === 'cash' ? 'Naqd' : 'Karta'})!`);
        setCart([]);
      } else {
        alert("Ba'zi tovarlarni sotishda xatolik yuz berdi.");
      }
    } catch (error) {
      console.error("Dispense xatosi:", error);
      alert("Tarmoq xatosi yuz berdi.");
    }
  };

  const addToCart = (item: Analog) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="flex h-screen bg-slate-50 p-4 gap-4">
      {/* Left side: Scan & Search Results */}
      <div className="flex-1 flex flex-col gap-4">
        <Card className="w-full shadow-sm">
          <CardBody>
            <form onSubmit={handleScan} className="flex gap-4 items-end">
              <Input
                label="Shtrix-kod yoki Qidiruv"
                placeholder="Kod kiriting..."
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                startContent={<ScanLine className="text-default-400" size={20} />}
                className="flex-1"
                autoFocus
              />
              <Button type="submit" color="primary" size="lg" className="px-8">
                <Search size={20} />
                Qidirish
              </Button>
            </form>
          </CardBody>
        </Card>

        <Card className="flex-1 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-100/50 pb-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <ShoppingCart size={20} />
              Qidiruv Natijalari / Analoglar (INN)
            </h2>
          </CardHeader>
          <Divider />
          <CardBody className="p-0 overflow-y-auto">
            <Table aria-label="Analoglar ro'yxati" removeWrapper className="h-full">
              <TableHeader>
                <TableColumn>BREND</TableColumn>
                <TableColumn>INN</TableColumn>
                <TableColumn>NARX</TableColumn>
                <TableColumn>QOLDIQ</TableColumn>
                <TableColumn align="center">AMAL</TableColumn>
              </TableHeader>
              <TableBody emptyContent={"Ma'lumot topilmadi. Shtrix kod o'qiting."}>
                {analogs.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.brand}</TableCell>
                    <TableCell><Chip size="sm" variant="flat" color="secondary">{item.inn}</Chip></TableCell>
                    <TableCell>{item.price.toLocaleString()} UZS</TableCell>
                    <TableCell>
                      <Chip size="sm" color={item.stock > 20 ? "success" : "warning"} variant="dot">
                        {item.stock} ta
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" color="primary" variant="flat" onPress={() => addToCart(item)}>
                        Qo'shish
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardBody>
        </Card>
      </div>

      {/* Right side: Cart / POS */}
      <Card className="w-[400px] flex flex-col shadow-sm">
        <CardHeader className="bg-slate-100/50 justify-between">
          <h2 className="text-lg font-semibold">Joriy Xarid</h2>
          <Button isIconOnly variant="light" size="sm"><User size={20} /></Button>
        </CardHeader>
        <Divider />
        <CardBody className="flex-1 overflow-y-auto p-2">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-default-400">
              <ShoppingCart size={48} className="mb-4 opacity-20" />
              <p>Savatcha bo'sh</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center p-3 border rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{item.brand}</p>
                    <p className="text-xs text-default-500">{item.price.toLocaleString()} UZS x {item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-bold text-sm">{(item.price * item.quantity).toLocaleString()}</p>
                    <Button isIconOnly color="danger" variant="light" size="sm" onPress={() => removeFromCart(item.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
        <Divider />
        <div className="p-4 bg-slate-50 rounded-b-xl">
          <div className="flex justify-between items-center mb-4">
            <span className="text-default-500 font-medium">Jami summa:</span>
            <span className="text-2xl font-bold text-primary">{total.toLocaleString()} UZS</span>
          </div>
          <div className="flex gap-2">
            <Button color="success" className="flex-1 text-white font-medium shadow-sm" size="lg" isDisabled={cart.length === 0} onPress={() => handleDispense('cash')}>
              <Banknote size={20} />
              Naqd
            </Button>
            <Button color="secondary" className="flex-1 font-medium shadow-sm" size="lg" isDisabled={cart.length === 0} onPress={() => handleDispense('card')}>
              <CreditCard size={20} />
              Karta
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
