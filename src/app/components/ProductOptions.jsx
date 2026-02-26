import { useState } from 'react';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Minus, Plus } from 'lucide-react';

export function ProductOptions({ options, onQuantityChange }) {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantity, setQuantity] = useState(1);

  const handleOptionSelect = (optionName, value) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: value }));
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
      onQuantityChange?.(newQuantity);
    }
  };

  const colorMap = {
    Black: 'bg-black',
    White: 'bg-white border-gray-300',
    Red: 'bg-red-500',
    Blue: 'bg-blue-500',
    Green: 'bg-green-500',
    Gray: 'bg-gray-500',
    Navy: 'bg-blue-900',
    Beige: 'bg-amber-200',
    Pink: 'bg-pink-400',
    Brown: 'bg-amber-800',
  };

  return (
    <div className="space-y-6">
      {options.map((option) => (
        <div key={option.name} className="space-y-3">
          <Label className="text-base">
            {option.name}
            {selectedOptions[option.name] && (
              <span className="ml-2 text-gray-500">({selectedOptions[option.name]})</span>
            )}
          </Label>
          {option.type === 'color' ? (
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => (
                <button
                  key={value}
                  onClick={() => handleOptionSelect(option.name, value)}
                  className={`relative w-10 h-10 rounded-full border-2 transition-all ${
                    selectedOptions[option.name] === value ? 'border-black scale-110 ring-2 ring-offset-2 ring-black' : 'border-gray-300 hover:border-gray-400'
                  }`}
                  title={value}
                >
                  <span className={`absolute inset-1 rounded-full ${colorMap[value] || 'bg-gray-300'}`} />
                </button>
              ))}
            </div>
          ) : option.type === 'size' ? (
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => (
                <Button
                  key={value}
                  variant={selectedOptions[option.name] === value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleOptionSelect(option.name, value)}
                  className="min-w-[3rem]"
                >
                  {value}
                </Button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => (
                <Badge
                  key={value}
                  variant={selectedOptions[option.name] === value ? 'default' : 'outline'}
                  className="cursor-pointer px-4 py-2 text-sm hover:bg-gray-100"
                  onClick={() => handleOptionSelect(option.name, value)}
                >
                  {value}
                </Badge>
              ))}
            </div>
          )}
        </div>
      ))}
      <div className="space-y-3">
        <Label className="text-base">Quantity</Label>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded-lg">
            <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(quantity - 1)} disabled={quantity <= 1}>
              <Minus className="h-4 w-4" />
            </Button>
            <input
              type="number"
              min="1"
              max="99"
              value={quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
              className="w-16 text-center border-x py-2 focus:outline-none"
            />
            <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(quantity + 1)} disabled={quantity >= 99}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <span className="text-sm text-gray-500">{quantity > 10 && '(Bulk order available)'}</span>
        </div>
      </div>
    </div>
  );
}
