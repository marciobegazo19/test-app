// components/home/MenuItem.tsx

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
}

export default function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="flex flex-col gap-1 py-4 border-b border-gray-100 last:border-b-0">
      <h3 className="font-bold text-gray-900">{name}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
      <span className="text-sm font-semibold text-gray-700 mt-1">{price}</span>
    </div>
  );
}